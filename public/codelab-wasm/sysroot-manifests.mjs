const manifestUrl = new URL("./sysroot-manifests/wasm32-wasi.json", import.meta.url);
const manifestWasm32Wasi = await fetch(manifestUrl).then((r) => {
  if (!r.ok) throw new Error(`Failed to load wasm32-wasi sysroot manifest: ${r.status}`);
  return r.json();
});

export const sysrootManifest = manifestWasm32Wasi;

export function sysrootManifestForTarget(target) {
  if (!target || target === "wasm32-wasi") return manifestWasm32Wasi;
  return null;
}
