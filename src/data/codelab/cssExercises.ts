import { CSSExercise } from "@/types/codelab";

export const cssExercises: CSSExercise[] = [
  {
    id: "css-selectors",
    order: 1,
    title: "Selectors: Element, Class & ID Targeting",
    topic: "Selectors",
    difficulty: "Easy",
    shortDescription:
      "Target specific HTML elements accurately using tag selectors (p), class selectors (.badge), and unique ID selectors (#hero-title).",
    instructions: [
      "Style `#hero-title` with color `#202124` and larger font-size (`24px`).",
      "Style `.highlight-pill` with background `#F6C900` and padding `4px 12px`.",
      "Style `p` tags with readable muted gray color `#4A4C52`."
    ],
    starterHtml: `<div class="card">
  <span class="highlight-pill">KRE8ECH CSS LAB</span>
  <h1 id="hero-title">Targeting Elements</h1>
  <p>Element, class, and ID selectors give you surgical control over page styling.</p>
</div>`,
    starterCss: `.card {
  font-family: system-ui, sans-serif;
  padding: 20px;
}

/* Add #hero-title, .highlight-pill, and p rules below */
`,
    hints: [
      "IDs start with `#` (`#hero-title { ... }`) and classes start with `.` (`.highlight-pill { ... }`).",
      "Combine `border-radius: 999px;` on `.highlight-pill` for a smooth badge."
    ],
    sampleSolutionCss: `.card {
  font-family: system-ui, sans-serif;
  padding: 20px;
}

#hero-title {
  color: #202124;
  font-size: 24px;
  margin-top: 12px;
}

.highlight-pill {
  display: inline-block;
  background: #F6C900;
  color: #202124;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 999px;
}

p {
  color: #4A4C52;
  line-height: 1.5;
}`,
    checkpoints: [
      { id: "css-sel-1", label: "Targets #hero-title ID selector", rule: { type: "css-includes", pattern: "#hero-title" } },
      { id: "css-sel-2", label: "Styles .highlight-pill class selector", rule: { type: "css-includes", pattern: ".highlight-pill" } },
      { id: "css-sel-3", label: "Includes a p element rule", rule: { type: "css-pattern", pattern: "(^|\\s|})p\\s*\\{" } }
    ]
  },
  {
    id: "css-colors-bg",
    order: 2,
    title: "Colors and Backgrounds",
    topic: "Colors and Backgrounds",
    difficulty: "Easy",
    shortDescription:
      "Design high-contrast surfaces using hex colors, warm cream backgrounds, dark cards, and subtle gradients.",
    instructions: [
      "Set `.banner` background using a KRE8ECH warm cream (`#FAF8F2`) or linear-gradient.",
      "Style `.cta-btn` with background-color `#F6C900` and dark text `#202124`.",
      "Give `.dark-pill` a dark background `#202124` and crisp white `#FFFFFF` text."
    ],
    starterHtml: `<section class="banner">
  <span class="dark-pill">NEW COHORT</span>
  <h2>Contrast &amp; Brand Harmony</h2>
  <p>Clean yellow and charcoal colors keep readability effortless.</p>
  <button class="cta-btn">Start Building</button>
</section>`,
    starterCss: `.banner {
  font-family: system-ui, sans-serif;
  padding: 24px;
  border-radius: 16px;
  /* Add background & color */
}

.dark-pill {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: bold;
}

.cta-btn {
  margin-top: 10px;
  padding: 10px 20px;
  border: none;
  border-radius: 999px;
  font-weight: bold;
}`,
    hints: [
      "Use `background-color` or `background` with `#FAF8F2` and `#F6C900`.",
      "Always ensure bright yellow buttons use dark `#202124` text rather than white for high WCAG contrast."
    ],
    sampleSolutionCss: `.banner {
  font-family: system-ui, sans-serif;
  padding: 24px;
  border-radius: 16px;
  background: linear-gradient(135deg, #FAF8F2 0%, #FFF9E8 100%);
  color: #202124;
}

.dark-pill {
  display: inline-block;
  background-color: #202124;
  color: #FFFFFF;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: bold;
}

.cta-btn {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: #F6C900;
  color: #202124;
  border: none;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
}`,
    checkpoints: [
      { id: "css-col-1", label: "Sets background color or gradient on .banner", rule: { type: "css-pattern", pattern: "\\.banner[^}]*background(-color)?\\s*:" } },
      { id: "css-col-2", label: "Sets text color properties", rule: { type: "css-pattern", pattern: "\\.dark-pill[^}]*color\\s*:|\\.banner[^}]*color\\s*:" } },
      { id: "css-col-3", label: "Applies #F6C900 brand yellow", rule: { type: "css-pattern", pattern: "\\.cta-btn[^}]*#f6c900" } }
    ]
  },
  {
    id: "css-typography",
    order: 3,
    title: "Typography: Scale, Weight & Rhythm",
    topic: "Typography",
    difficulty: "Easy",
    shortDescription:
      "Establish crisp visual hierarchy using font-size, font-weight, line-height, and letter-spacing.",
    instructions: [
      "Set `.eyebrow` uppercase using `text-transform: uppercase` and wide `letter-spacing`.",
      "Give `.headline` bold `font-weight` (700–900) and tight `line-height` (`1.15`).",
      "Style `.lead` paragraph with comfortable `line-height` (`1.6`) and size (`16px`)."
    ],
    starterHtml: `<article class="story">
  <div class="eyebrow">Featured Article</div>
  <h1 class="headline">Don't just learn technology. Build with it.</h1>
  <p class="lead">Good typography creates clarity before a single icon or illustration appears on screen.</p>
</article>`,
    starterCss: `.story {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  padding: 20px;
  color: #202124;
}

/* Style .eyebrow, .headline, and .lead */
`,
    hints: [
      "Display headlines look sharper with tight tracking (`letter-spacing: -0.02em;`) and `line-height: 1.15;`.",
      "Small uppercase eyebrow labels look cleaner with `letter-spacing: 0.08em;`."
    ],
    sampleSolutionCss: `.story {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  padding: 20px;
  color: #202124;
}

.eyebrow {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #707070;
}

.headline {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 8px 0 12px;
}

.lead {
  font-size: 15px;
  line-height: 1.6;
  color: #4A4C52;
}`,
    checkpoints: [
      { id: "css-typ-1", label: "Defines font-size scale", rule: { type: "css-includes", pattern: "font-size" } },
      { id: "css-typ-2", label: "Defines font-weight emphasis", rule: { type: "css-includes", pattern: "font-weight" } },
      { id: "css-typ-3", label: "Tunes line-height for readability", rule: { type: "css-includes", pattern: "line-height" } },
      { id: "css-typ-4", label: "Applies letter-spacing", rule: { type: "css-includes", pattern: "letter-spacing" } }
    ]
  },
  {
    id: "css-margins-padding",
    order: 4,
    title: "Margins and Padding",
    topic: "Margins and Padding",
    difficulty: "Easy",
    shortDescription:
      "Separate inner breathing room (padding) from outer element separation (margin) between stacked notice cards.",
    instructions: [
      "Give `.notice-card` internal spacing with `padding` (at least `16px`).",
      "Add vertical outer space between cards using `margin-bottom` (or `margin`).",
      "Center `.container` using `max-width` and `margin: 0 auto`."
    ],
    starterHtml: `<div class="container">
  <div class="notice-card">Notice 1: C Lab starts Friday at 10 AM</div>
  <div class="notice-card">Notice 2: Bring wireframes for Sprint Review</div>
</div>`,
    starterCss: `body {
  font-family: system-ui, sans-serif;
  background: #FAF8F2;
  padding: 16px;
}

.container {
  max-width: 460px;
}

.notice-card {
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 14px;
  /* Add padding inside and margin outside */
}`,
    hints: [
      "`padding: 18px;` pushes text away from the card border.",
      "`margin-bottom: 14px;` creates clean air between the two stacked cards."
    ],
    sampleSolutionCss: `body {
  font-family: system-ui, sans-serif;
  background: #FAF8F2;
  padding: 16px;
}

.container {
  max-width: 460px;
  margin: 0 auto;
}

.notice-card {
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 14px;
  padding: 18px 20px;
  margin-bottom: 14px;
  font-weight: 600;
  color: #202124;
}`,
    checkpoints: [
      { id: "css-mp-1", label: "Adds padding inside .notice-card", rule: { type: "css-pattern", pattern: "\\.notice-card[^}]*padding\\s*:" } },
      { id: "css-mp-2", label: "Adds outer margin spacing to .notice-card", rule: { type: "css-pattern", pattern: "\\.notice-card[^}]*margin(-bottom|-top)?\\s*:" } }
    ]
  },
  {
    id: "css-borders",
    order: 5,
    title: "Borders & Rounded Corners",
    topic: "Borders",
    difficulty: "Easy",
    shortDescription:
      "Frame status tags, highlight banners, and cards cleanly using border width, styles (solid/dashed), colors, and border-radius.",
    instructions: [
      "Give `.ticket` a visible `2px dashed` border in `#F6C900` and `border-radius: 20px`.",
      "Give `.status-tag` a subtle `1px solid` border and pill radius (`999px`)."
    ],
    starterHtml: `<div class="ticket">
  <span class="status-tag">CONFIRMED PASS</span>
  <h3>Hackathon Entry Pass</h3>
  <p>Present this card at the mentor check-in desk.</p>
</div>`,
    starterCss: `.ticket {
  font-family: system-ui, sans-serif;
  background: #FFF9E8;
  padding: 20px;
  /* Add border and border-radius */
}

.status-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  background: white;
  /* Add solid border and pill border-radius */
}`,
    hints: [
      "Try `border: 2px dashed #F6C900; border-radius: 20px;` on `.ticket`.",
      "Try `border: 1px solid #202124; border-radius: 999px;` on `.status-tag`."
    ],
    sampleSolutionCss: `.ticket {
  font-family: system-ui, sans-serif;
  background: #FFF9E8;
  padding: 20px;
  border: 2px dashed #F6C900;
  border-radius: 20px;
  color: #202124;
}

.status-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  background: white;
  border: 1px solid #202124;
  border-radius: 999px;
}`,
    checkpoints: [
      { id: "css-brd-1", label: "Applies border on .ticket", rule: { type: "css-pattern", pattern: "\\.ticket[^}]*border\\s*:" } },
      { id: "css-brd-2", label: "Applies rounded border-radius", rule: { type: "css-pattern", pattern: "\\.ticket[^}]*border-radius\\s*:" } }
    ]
  },
  {
    id: "css-box-model",
    order: 6,
    title: "Box Model: box-sizing & Layer Control",
    topic: "Box Model",
    difficulty: "Medium",
    shortDescription:
      "Understand how width, padding, border, and margin interact—and prevent unexpected overflow using box-sizing: border-box.",
    instructions: [
      "Add `box-sizing: border-box;` on `*` or `.box-demo` so width includes padding and borders.",
      "Define explicit `width: 280px`, `padding: 20px`, `border: 4px solid #202124`, and `margin: 16px auto`."
    ],
    starterHtml: `<div class="wrapper">
  <div class="box-demo">Exact 280px outer width with border-box!</div>
</div>`,
    starterCss: `.wrapper {
  font-family: system-ui, sans-serif;
  background: #F7F7F8;
  padding: 12px;
}

.box-demo {
  background: #F6C900;
  font-weight: bold;
  text-align: center;
  /* Configure box-sizing, width, padding, border, and margin */
}`,
    hints: [
      "Without `box-sizing: border-box`, a 280px box with 20px padding + 4px border actually becomes 328px wide!",
      "Adding `box-sizing: border-box;` locks the total rendered width to 280px."
    ],
    sampleSolutionCss: `* {
  box-sizing: border-box;
}

.wrapper {
  font-family: system-ui, sans-serif;
  background: #F7F7F8;
  padding: 12px;
}

.box-demo {
  width: 280px;
  padding: 20px;
  border: 4px solid #202124;
  margin: 16px auto;
  border-radius: 16px;
  background: #F6C900;
  color: #202124;
  font-weight: bold;
  text-align: center;
}`,
    checkpoints: [
      { id: "css-box-1", label: "Applies box-sizing: border-box", rule: { type: "css-includes", pattern: "border-box" } },
      { id: "css-box-2", label: "Sets padding on .box-demo", rule: { type: "css-pattern", pattern: "\\.box-demo[^}]*padding\\s*:" } }
    ]
  },
  {
    id: "css-flexbox",
    order: 7,
    title: "Flexbox: Navbar & Card Row Alignment",
    topic: "Flexbox",
    difficulty: "Medium",
    shortDescription:
      "Align horizontal navigation bars cleanly using display: flex, justify-content, align-items, and gap.",
    instructions: [
      "Make `.topbar` a flex container (`display: flex`).",
      "Distribute logo left and links right with `justify-content: space-between` and `align-items: center`.",
      "Make `.nav-links` a horizontal flex row with consistent `gap` spacing."
    ],
    starterHtml: `<header class="topbar">
  <div class="brand">KRE<span>8</span>ECH</div>
  <nav class="nav-links">
    <a href="#">Home</a>
    <a href="#">CodeLab</a>
    <a href="#">Projects</a>
  </nav>
</header>`,
    starterCss: `.topbar {
  font-family: system-ui, sans-serif;
  padding: 12px 18px;
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 16px;
  /* Add flex alignment */
}

.brand {
  font-weight: 900;
  font-size: 18px;
}
.brand span { color: #F6C900; }

.nav-links a {
  text-decoration: none;
  color: #202124;
  font-size: 13px;
  font-weight: 600;
}`,
    hints: [
      "Set `display: flex; align-items: center; justify-content: space-between;` on `.topbar`.",
      "Set `display: flex; gap: 16px;` on `.nav-links`."
    ],
    sampleSolutionCss: `.topbar {
  font-family: system-ui, sans-serif;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 16px;
}

.brand {
  font-weight: 900;
  font-size: 18px;
  color: #202124;
}
.brand span { color: #F6C900; }

.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-links a {
  text-decoration: none;
  color: #202124;
  font-size: 13px;
  font-weight: 700;
}`,
    checkpoints: [
      { id: "css-flx-1", label: "Uses display: flex", rule: { type: "css-includes", pattern: "display:\\s*flex|display:flex" } },
      { id: "css-flx-2", label: "Applies justify-content alignment", rule: { type: "css-includes", pattern: "justify-content" } },
      { id: "css-flx-3", label: "Applies align-items center", rule: { type: "css-includes", pattern: "align-items" } },
      { id: "css-flx-4", label: "Defines flex gap spacing", rule: { type: "css-includes", pattern: "gap:" } }
    ]
  },
  {
    id: "css-grid",
    order: 8,
    title: "CSS Grid: Responsive Bento Cards",
    topic: "CSS Grid",
    difficulty: "Medium",
    shortDescription:
      "Arrange multi-column feature grids effortlessly with display: grid, grid-template-columns, and gap.",
    instructions: [
      "Configure `.track-grid` with `display: grid`.",
      "Create a multi-column layout using `grid-template-columns` (e.g. `repeat(3, 1fr)` or `repeat(auto-fit, minmax(140px, 1fr))`).",
      "Add clean `gap` separation between all cards."
    ],
    starterHtml: `<div class="track-grid">
  <div class="tile"><h3>C Lab</h3><p>16 Problems</p></div>
  <div class="tile"><h3>HTML5</h3><p>9 Labs</p></div>
  <div class="tile"><h3>CSS3</h3><p>12 Visuals</p></div>
</div>`,
    starterCss: `.track-grid {
  font-family: system-ui, sans-serif;
  padding: 12px;
  /* Turn this into a 3-column CSS Grid with gap */
}

.tile {
  background: #FFF9E8;
  border: 1px solid #F6C900;
  border-radius: 16px;
  padding: 16px;
}
.tile h3 { margin: 0 0 4px; color: #202124; }
.tile p { margin: 0; font-size: 13px; color: #707070; }`,
    hints: [
      "`grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));` automatically wraps columns nicely on narrow screens!"
    ],
    sampleSolutionCss: `.track-grid {
  font-family: system-ui, sans-serif;
  padding: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 14px;
}

.tile {
  background: #FFF9E8;
  border: 1px solid #F6C900;
  border-radius: 16px;
  padding: 16px;
}
.tile h3 { margin: 0 0 4px; color: #202124; }
.tile p { margin: 0; font-size: 13px; color: #707070; }`,
    checkpoints: [
      { id: "css-grd-1", label: "Uses display: grid", rule: { type: "css-pattern", pattern: "display:\\s*grid" } },
      { id: "css-grd-2", label: "Defines grid-template-columns", rule: { type: "css-includes", pattern: "grid-template-columns" } },
      { id: "css-grd-3", label: "Uses gap between grid cells", rule: { type: "css-includes", pattern: "gap:" } }
    ]
  },
  {
    id: "css-positioning",
    order: 9,
    title: "Positioning: Relative Container & Absolute Badge",
    topic: "Positioning",
    difficulty: "Medium",
    shortDescription:
      "Pin status ribbons and notification badges cleanly to corners using position: relative and position: absolute.",
    instructions: [
      "Give `.project-card` `position: relative` so children anchor to its boundary.",
      "Position `.winner-badge` using `position: absolute` with `top` and `right` offsets.",
      "Apply subtle `z-index` layering."
    ],
    starterHtml: `<div class="project-card">
  <span class="winner-badge">1ST PLACE</span>
  <h3>OutreachIQ Agent</h3>
  <p>Multi-agent research &amp; outreach pipeline built by student innovators.</p>
</div>`,
    starterCss: `.project-card {
  font-family: system-ui, sans-serif;
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 20px;
  padding: 24px;
  max-width: 360px;
  margin: 20px auto;
  /* Add position: relative */
}

.winner-badge {
  background: #F6C900;
  color: #202124;
  font-size: 10px;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: 999px;
  /* Pin to top-right with position: absolute, top, right */
}`,
    hints: [
      "Without `position: relative` on `.project-card`, an `absolute` badge escapes out to the entire viewport edge!",
      "Set `top: 16px; right: 16px; position: absolute; z-index: 10;` on `.winner-badge`."
    ],
    sampleSolutionCss: `.project-card {
  font-family: system-ui, sans-serif;
  position: relative;
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 20px;
  padding: 28px 24px 24px;
  max-width: 360px;
  margin: 20px auto;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.winner-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
  background: #F6C900;
  color: #202124;
  font-size: 10px;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: 999px;
}`,
    checkpoints: [
      { id: "css-pos-1", label: "Sets position: relative on parent", rule: { type: "css-pattern", pattern: "position:\\s*relative" } },
      { id: "css-pos-2", label: "Sets position: absolute on badge", rule: { type: "css-pattern", pattern: "position:\\s*absolute" } },
      { id: "css-pos-3", label: "Anchors using top and right", rule: { type: "css-pattern", pattern: "top\\s*:" } }
    ]
  },
  {
    id: "css-responsive",
    order: 10,
    title: "Responsive Design: Media Queries",
    topic: "Responsive Design",
    difficulty: "Hard",
    shortDescription:
      "Adapt layouts dynamically across desktop and mobile viewports using @media queries. Test live using our Mobile / Desktop preview switcher!",
    instructions: [
      "Render `.split-layout` with 2 columns on wider screens (`display: grid; grid-template-columns: 1fr 1fr;`).",
      "Write an `@media (max-width: 560px)` rule that stacks `.split-layout` into `1fr` single column and shrinks `.hero-title`."
    ],
    starterHtml: `<div class="split-layout">
  <div class="panel">
    <h2 class="hero-title">Learn &amp; Code Anywhere</h2>
    <p>Switch the preview width toggle above between Desktop and Mobile to watch media queries adapt!</p>
  </div>
  <div class="panel highlight">
    <h3>Live Responsive Panel</h3>
    <p>On small screens this stacks neatly below.</p>
  </div>
</div>`,
    starterCss: `.split-layout {
  font-family: system-ui, sans-serif;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  padding: 16px;
}

.panel {
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 16px;
  padding: 18px;
}
.panel.highlight { background: #FFF9E8; border-color: #F6C900; }

/* Add @media (max-width: 560px) below to stack columns on narrow screens */
`,
    hints: [
      "Inside `@media (max-width: 560px) { .split-layout { grid-template-columns: 1fr; } .hero-title { font-size: 20px; } }`.",
      "Click the **Mobile (375px)** button in the preview bar above to see your breakpoint activate!"
    ],
    sampleSolutionCss: `.split-layout {
  font-family: system-ui, sans-serif;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  padding: 16px;
}

.panel {
  background: white;
  border: 1px solid #EBEBED;
  border-radius: 16px;
  padding: 18px;
}
.panel.highlight { background: #FFF9E8; border-color: #F6C900; }
.hero-title { font-size: 24px; margin-top: 0; color: #202124; }

@media (max-width: 560px) {
  .split-layout {
    grid-template-columns: 1fr;
  }
  .hero-title {
    font-size: 19px;
  }
}`,
    checkpoints: [
      { id: "css-res-1", label: "Includes an @media query rule", rule: { type: "css-includes", pattern: "@media" } },
      { id: "css-res-2", label: "Changes grid-template-columns inside media query", rule: { type: "css-pattern", pattern: "@media[^}]*max-width" } }
    ]
  },
  {
    id: "css-hover",
    order: 11,
    title: "Hover Effects: Interactive Button & Card States",
    topic: "Hover Effects",
    difficulty: "Easy",
    shortDescription:
      "Make buttons and interactive cards respond immediately to cursor hover with background shifts, borders, and elevation.",
    instructions: [
      "Add `.action-btn:hover` changing background to `#E5BA00` and subtle upward `transform: translateY(-2px)`.",
      "Add `.interactive-card:hover` changing `border-color` to `#F6C900` and adding a soft `box-shadow`."
    ],
    starterHtml: `<div class="interactive-card">
  <h3>Hover Over This Card</h3>
  <p>Good micro-interactions signal what elements students can click cleanly.</p>
  <button class="action-btn">Join KRE8ECH →</button>
</div>`,
    starterCss: `.interactive-card {
  font-family: system-ui, sans-serif;
  background: white;
  border: 1.5px solid #EBEBED;
  border-radius: 20px;
  padding: 24px;
  max-width: 340px;
  margin: 20px auto;
}

.action-btn {
  margin-top: 12px;
  padding: 10px 22px;
  border-radius: 999px;
  background: #F6C900;
  color: #202124;
  font-weight: 800;
  border: none;
  cursor: pointer;
}

/* Add :hover styles below */
`,
    hints: [
      "Write `.action-btn:hover { background: #E5BA00; transform: translateY(-2px); }`.",
      "Move your cursor over the rendered preview on the right to see the `:hover` state live!"
    ],
    sampleSolutionCss: `.interactive-card {
  font-family: system-ui, sans-serif;
  background: white;
  border: 1.5px solid #EBEBED;
  border-radius: 20px;
  padding: 24px;
  max-width: 340px;
  margin: 20px auto;
  transition: all 0.25s ease;
}

.interactive-card:hover {
  border-color: #F6C900;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  transform: translateY(-3px);
}

.action-btn {
  margin-top: 12px;
  padding: 10px 22px;
  border-radius: 999px;
  background: #F6C900;
  color: #202124;
  font-weight: 800;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #E5BA00;
  transform: translateY(-2px);
}`,
    checkpoints: [
      { id: "css-hov-1", label: "Defines .action-btn:hover state", rule: { type: "css-includes", pattern: ".action-btn:hover" } },
      { id: "css-hov-2", label: "Defines .interactive-card:hover state", rule: { type: "css-includes", pattern: ".interactive-card:hover" } }
    ]
  },
  {
    id: "css-transitions",
    order: 12,
    title: "Transitions: Smooth UI Motion",
    topic: "Transitions",
    difficulty: "Medium",
    shortDescription:
      "Turn instant state jumps into silky, GPU-friendly motion with CSS transition duration and easing curves.",
    instructions: [
      "Add `transition` (`0.25s`–`0.35s` with `ease` or `cubic-bezier`) to `.pill-card`.",
      "Animate `.pill-card:hover` using `transform`, `box-shadow`, and `background-color`."
    ],
    starterHtml: `<div class="deck">
  <div class="pill-card">Hover for Smooth Lift</div>
  <div class="pill-card">Notice Zero Jitter</div>
</div>`,
    starterCss: `.deck {
  font-family: system-ui, sans-serif;
  display: grid;
  gap: 12px;
  max-width: 320px;
  margin: 24px auto;
}

.pill-card {
  background: #FFFFFF;
  border: 1px solid #EBEBED;
  border-radius: 16px;
  padding: 18px;
  font-weight: 700;
  color: #202124;
  cursor: pointer;
  /* Add transition property */
}

.pill-card:hover {
  background-color: #FFF9E8;
  border-color: #F6C900;
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.07);
}`,
    hints: [
      "Place `transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, box-shadow 0.28s ease;` on the base `.pill-card` selector—NOT only inside `:hover`—so both hover-in and hover-out are smooth!"
    ],
    sampleSolutionCss: `.deck {
  font-family: system-ui, sans-serif;
  display: grid;
  gap: 12px;
  max-width: 320px;
  margin: 24px auto;
}

.pill-card {
  background: #FFFFFF;
  border: 1px solid #EBEBED;
  border-radius: 16px;
  padding: 18px;
  font-weight: 700;
  color: #202124;
  cursor: pointer;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, box-shadow 0.28s ease, border-color 0.25s ease;
}

.pill-card:hover {
  background-color: #FFF9E8;
  border-color: #F6C900;
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.07);
}`,
    checkpoints: [
      { id: "css-trn-1", label: "Adds CSS transition property", rule: { type: "css-includes", pattern: "transition:" } },
      { id: "css-trn-2", label: "Pairs transition with :hover transforms", rule: { type: "css-includes", pattern: ":hover" } }
    ]
  }
];
