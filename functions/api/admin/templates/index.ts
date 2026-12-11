import {
  ALLOWED_CERTIFICATE_TYPES,
  CertEnv,
  CertificateType,
  D1Database,
  D1PreparedStatement,
  generateUuid,
  json,
  requireAdminAuth,
  requireDatabase,
  verifySameOriginCsrf
} from "../../../lib/certBackend";
import {
  buildWriteChunkedD1BinaryStatements,
  CertificateTemplateRow,
  createDefaultOverlayConfig,
  getTemplateContentType,
  normalizeAssignedTypes,
  normalizeOverlayConfig,
  TemplateOverlayConfig,
  toCertificateTemplateDTO,
  validateAndDecodeTemplateUpload
} from "../../../lib/templateHelpers";

async function buildActiveTypeDeconflictStatements(
  db: D1Database,
  targetId: string,
  targetIsActive: number,
  targetTypes: CertificateType[]
): Promise<D1PreparedStatement[]> {
  if (targetIsActive !== 1 || targetTypes.length === 0) return [];
  const otherActives = await db
    .prepare("SELECT * FROM certificate_templates WHERE is_active = 1 AND id != ?1")
    .bind(targetId)
    .all<CertificateTemplateRow>();

  const stmts: D1PreparedStatement[] = [];
  const targetSet = new Set(targetTypes);
  const now = new Date().toISOString();

  for (const row of otherActives.results) {
    let existingTypes: CertificateType[] = [];
    try {
      existingTypes = normalizeAssignedTypes(JSON.parse(row.assigned_types_json));
    } catch {
      existingTypes = [];
    }
    const overlap = existingTypes.some((t) => targetSet.has(t));
    if (!overlap) continue;

    const remaining = existingTypes.filter((t) => !targetSet.has(t));
    if (remaining.length === 0) {
      stmts.push(
        db
          .prepare(
            "UPDATE certificate_templates SET is_active = 0, updated_at = ?1 WHERE id = ?2"
          )
          .bind(now, row.id)
      );
    } else {
      stmts.push(
        db
          .prepare(
            "UPDATE certificate_templates SET assigned_types_json = ?1, updated_at = ?2 WHERE id = ?3"
          )
          .bind(JSON.stringify(remaining), now, row.id)
      );
    }
  }
  return stmts;
}

export async function onRequestGet(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const url = new URL(context.request.url);
    const filterType = String(url.searchParams.get("certificate_type") || "").trim() as CertificateType;
    const activeOnly = url.searchParams.get("active_only") === "1";

    const res = await db
      .prepare(
        `SELECT t.*,
           (SELECT COUNT(*) FROM certificates c WHERE c.template_id = t.id) AS usage_count
         FROM certificate_templates t
         ORDER BY t.is_active DESC, t.updated_at DESC`
      )
      .all<CertificateTemplateRow & { usage_count: number }>();

    let list = res.results.map((r) => toCertificateTemplateDTO(r, Number(r.usage_count || 0)));

    if (activeOnly) {
      list = list.filter((t) => t.is_active);
    }
    if (filterType && ALLOWED_CERTIFICATE_TYPES.includes(filterType)) {
      list = list.filter((t) => t.assigned_types.includes(filterType));
    }

    return json({ templates: list });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to load certificate templates." },
      500
    );
  }
}

export async function onRequestPost(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const body = (await context.request.json()) as {
      name?: string;
      file_base64?: string;
      file_name?: string;
      assigned_types?: CertificateType[];
      is_active?: boolean;
      overlay_config?: Partial<TemplateOverlayConfig>;
    };

    const name = String(body.name || "").trim();
    if (name.length < 2 || name.length > 120) {
      return json({ error: "Template name must be between 2 and 120 characters." }, 400);
    }

    const upload = await validateAndDecodeTemplateUpload({
      fileBase64: body.file_base64 || "",
      fileName: body.file_name || "template.pdf"
    });
    if (!upload.ok) {
      return json({ error: upload.error }, 400);
    }

    const assignedTypes = normalizeAssignedTypes(body.assigned_types);
    const isActive = body.is_active === false ? 0 : 1;
    const overlayConfig = normalizeOverlayConfig(
      body.overlay_config || createDefaultOverlayConfig(upload.format),
      upload.format
    );
    const overlayJson = JSON.stringify(overlayConfig);

    const tplId = `tpl-${generateUuid().slice(0, 12)}`;
    const assetKey = `tpl:${tplId}:v1`;
    const now = new Date().toISOString();

    const chunkStmts = await buildWriteChunkedD1BinaryStatements(
      db,
      assetKey,
      upload.bytes,
      getTemplateContentType(upload.format)
    );

    const stmts: D1PreparedStatement[] = [
      ...(await buildActiveTypeDeconflictStatements(db, tplId, isActive, assignedTypes)),
      ...chunkStmts,
      db
        .prepare(
          `INSERT INTO certificate_templates (
             id, name, file_format, file_name, size_bytes, assigned_types_json,
             is_active, overlay_config_json, storage_backend, r2_key, version,
             created_by, created_at, updated_at
           )
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 'd1', NULL, 1, ?9, ?10, ?10)`
        )
        .bind(
          tplId,
          name,
          upload.format,
          upload.cleanFileName,
          upload.bytes.byteLength,
          JSON.stringify(assignedTypes),
          isActive,
          overlayJson,
          auth.payload.sub,
          now
        ),
      db
        .prepare(
          `INSERT INTO certificate_template_versions (
             template_id, version, file_format, file_name, size_bytes, asset_key,
             overlay_config_json, created_by, created_at
           )
           VALUES (?1, 1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`
        )
        .bind(
          tplId,
          upload.format,
          upload.cleanFileName,
          upload.bytes.byteLength,
          assetKey,
          overlayJson,
          auth.payload.sub,
          now
        )
    ];

    await db.batch(stmts);

    const created = await db
      .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
      .bind(tplId)
      .first<CertificateTemplateRow>();

    return json(
      { template: created ? toCertificateTemplateDTO(created, 0) : null },
      201
    );
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to save certificate template." },
      500
    );
  }
}

export async function onRequestPut(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const body = (await context.request.json()) as {
      id?: string;
      name?: string;
      assigned_types?: CertificateType[];
      is_active?: boolean;
      overlay_config?: Partial<TemplateOverlayConfig>;
      file_base64?: string;
      file_name?: string;
    };

    const id = String(body.id || "").trim();
    if (!id) {
      return json({ error: "Template id is required." }, 400);
    }

    const existing = await db
      .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
      .bind(id)
      .first<CertificateTemplateRow>();

    if (!existing) {
      return json({ error: "Certificate template not found." }, 404);
    }

    const nextName =
      typeof body.name === "string" && body.name.trim()
        ? body.name.trim()
        : existing.name;
    if (nextName.length < 2 || nextName.length > 120) {
      return json({ error: "Template name must be between 2 and 120 characters." }, 400);
    }

    const existingTypes = normalizeAssignedTypes(JSON.parse(existing.assigned_types_json || "[]"));
    const nextAssignedTypes =
      body.assigned_types !== undefined
        ? normalizeAssignedTypes(body.assigned_types)
        : existingTypes;

    const nextIsActive =
      typeof body.is_active === "boolean"
        ? body.is_active
          ? 1
          : 0
        : Number(existing.is_active);

    let nextFormat = existing.file_format;
    let nextFileName = existing.file_name;
    let nextSizeBytes = existing.size_bytes;
    let nextVersion = Number(existing.version || 1);
    let replacementUpload: {
      format: "pdf" | "png" | "jpg";
      cleanFileName: string;
      bytes: Uint8Array;
    } | null = null;

    if (typeof body.file_base64 === "string" && body.file_base64.trim()) {
      const upload = await validateAndDecodeTemplateUpload({
        fileBase64: body.file_base64,
        fileName: body.file_name || existing.file_name
      });
      if (!upload.ok) {
        return json({ error: upload.error }, 400);
      }
      nextFormat = upload.format;
      nextFileName = upload.cleanFileName;
      nextSizeBytes = upload.bytes.byteLength;
      nextVersion += 1;
      replacementUpload = upload;
    }

    let currentOverlay: unknown = null;
    try {
      currentOverlay = JSON.parse(existing.overlay_config_json);
    } catch {
      currentOverlay = null;
    }

    const nextOverlayConfig = normalizeOverlayConfig(
      body.overlay_config !== undefined ? body.overlay_config : currentOverlay,
      nextFormat
    );
    const nextOverlayJson = JSON.stringify(nextOverlayConfig);
    const now = new Date().toISOString();

    const stmts: D1PreparedStatement[] = [
      ...(await buildActiveTypeDeconflictStatements(db, id, nextIsActive, nextAssignedTypes))
    ];

    if (replacementUpload) {
      // Immutable versioning: create new assetKey & version row without overwriting previous versions!
      const newAssetKey = `tpl:${id}:v${nextVersion}`;
      const chunkStmts = await buildWriteChunkedD1BinaryStatements(
        db,
        newAssetKey,
        replacementUpload.bytes,
        getTemplateContentType(replacementUpload.format)
      );
      stmts.push(...chunkStmts);
      stmts.push(
        db
          .prepare(
            `INSERT INTO certificate_template_versions (
               template_id, version, file_format, file_name, size_bytes, asset_key,
               overlay_config_json, created_by, created_at
             )
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`
          )
          .bind(
            id,
            nextVersion,
            nextFormat,
            nextFileName,
            nextSizeBytes,
            newAssetKey,
            nextOverlayJson,
            auth.payload.sub,
            now
          )
      );
    } else if (body.overlay_config !== undefined) {
      // Update overlay_config for the latest version row (existing certs keep their own frozen overlay_snapshot_json!)
      stmts.push(
        db
          .prepare(
            `UPDATE certificate_template_versions
             SET overlay_config_json = ?1
             WHERE template_id = ?2 AND version = ?3`
          )
          .bind(nextOverlayJson, id, nextVersion)
      );
    }

    stmts.push(
      db
        .prepare(
          `UPDATE certificate_templates
           SET name = ?1,
               file_format = ?2,
               file_name = ?3,
               size_bytes = ?4,
               assigned_types_json = ?5,
               is_active = ?6,
               overlay_config_json = ?7,
               storage_backend = 'd1',
               r2_key = NULL,
               version = ?8,
               updated_at = ?9
           WHERE id = ?10`
        )
        .bind(
          nextName,
          nextFormat,
          nextFileName,
          nextSizeBytes,
          JSON.stringify(nextAssignedTypes),
          nextIsActive,
          nextOverlayJson,
          nextVersion,
          now,
          id
        )
    );

    await db.batch(stmts);

    const updated = await db
      .prepare(
        `SELECT t.*,
           (SELECT COUNT(*) FROM certificates c WHERE c.template_id = t.id) AS usage_count
         FROM certificate_templates t
         WHERE t.id = ?1
         LIMIT 1`
      )
      .bind(id)
      .first<CertificateTemplateRow & { usage_count: number }>();

    return json({
      template: updated ? toCertificateTemplateDTO(updated, Number(updated.usage_count || 0)) : null
    });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to update certificate template." },
      500
    );
  }
}

export async function onRequestDelete(context: {
  request: Request;
  env: CertEnv;
}): Promise<Response> {
  const csrfErr = verifySameOriginCsrf(context.request);
  if (csrfErr) return csrfErr;

  const auth = await requireAdminAuth(context.request, context.env);
  if (!auth.ok) return auth.response;

  const dbRes = requireDatabase(context.env);
  if (!dbRes.ok) return dbRes.response;
  const db = dbRes.db;

  try {
    const url = new URL(context.request.url);
    const id = String(url.searchParams.get("id") || "").trim();
    if (!id) {
      return json({ error: "Template id query parameter is required." }, 400);
    }

    const existing = await db
      .prepare("SELECT * FROM certificate_templates WHERE id = ?1 LIMIT 1")
      .bind(id)
      .first<CertificateTemplateRow>();

    if (!existing) {
      return json({ error: "Certificate template not found." }, 404);
    }

    const usageRow = await db
      .prepare("SELECT COUNT(*) AS cnt FROM certificates WHERE template_id = ?1")
      .bind(id)
      .first<{ cnt: number }>();
    const usageCount = Number(usageRow?.cnt || 0);

    if (usageCount > 0) {
      return json(
        {
          error: `Cannot delete template "${existing.name}" because ${usageCount} issued certificate(s) reference it. Set it Inactive or Replace it instead.`
        },
        409
      );
    }

    const versionRows = await db
      .prepare("SELECT asset_key FROM certificate_template_versions WHERE template_id = ?1")
      .bind(id)
      .all<{ asset_key: string }>();

    // Delete certificate_templates FIRST (cascades certificate_template_versions), then d1_binary_objects (cascades d1_binary_chunks)
    const stmts: D1PreparedStatement[] = [
      db.prepare("DELETE FROM certificate_templates WHERE id = ?1").bind(id)
    ];
    for (const v of versionRows.results) {
      if (v.asset_key) {
        stmts.push(
          db.prepare("DELETE FROM d1_binary_objects WHERE asset_key = ?1").bind(v.asset_key)
        );
      }
    }

    await db.batch(stmts);

    return json({ ok: true, deleted_id: id });
  } catch (err) {
    return json(
      { error: err instanceof Error ? err.message : "Failed to delete certificate template." },
      500
    );
  }
}
