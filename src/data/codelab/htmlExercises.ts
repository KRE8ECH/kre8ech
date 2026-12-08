import { HTMLExercise } from "@/types/codelab";

export const htmlExercises: HTMLExercise[] = [
  {
    id: "html-basic-doc",
    order: 1,
    title: "Basic HTML Document",
    topic: "Basic HTML Document",
    difficulty: "Easy",
    shortDescription:
      "Create a complete, valid HTML5 webpage skeleton with <!DOCTYPE html>, <html>, <head>, <title>, and <body>.",
    instructions: [
      "Start with <!DOCTYPE html> at line 1.",
      "Wrap the page inside an <html> element containing <head> and <body>.",
      "Add a non-empty <title> inside <head> (e.g., My First KRE8ECH Page).",
      "Inside <body>, include an <h1> heading and a short <p> welcome paragraph."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title></title>
</head>
<body>
  <!-- Add an <h1> heading and a <p> paragraph below -->
  
</body>
</html>`,
    hints: [
      "Give the <title> tag meaningful text like `<title>My Builder Profile</title>`.",
      "Remember closing tags use a forward slash, e.g. `<h1>Hello World</h1>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My First KRE8ECH Page</title>
</head>
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h1>Hello from KRE8ECH CodeLab!</h1>
  <p>I am building my very first structured HTML5 web document.</p>
</body>
</html>`,
    checkpoints: [
      { id: "chk-doc-1", label: "Includes <!DOCTYPE html> declaration", rule: { type: "html-doctype" } },
      { id: "chk-doc-2", label: "Contains a non-empty <title> tag", rule: { type: "selector-with-text", selector: "title" } },
      { id: "chk-doc-3", label: "Displays a main <h1> heading", rule: { type: "selector-with-text", selector: "h1" } },
      { id: "chk-doc-4", label: "Includes a <p> paragraph inside body", rule: { type: "selector-with-text", selector: "body p" } }
    ]
  },
  {
    id: "html-headings-paragraphs",
    order: 2,
    title: "Headings and Paragraphs",
    topic: "Headings and Paragraphs",
    difficulty: "Easy",
    shortDescription:
      "Structure readable article hierarchy using <h1>, <h2>, <h3> headings, <p> paragraphs, <strong>, and <em> emphasis tags.",
    instructions: [
      "Create one top-level <h1> title for your article.",
      "Include at least one <h2> section subheading and one <h3> sub-section.",
      "Write at least 2 <p> paragraphs explaining your project idea.",
      "Highlight at least one phrase using <strong> or <em>."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124; line-height: 1.6;">
  <h1>Smart Campus Assistant</h1>
  <!-- Add h2, h3, 2+ paragraphs, and <strong> emphasis -->
  <p>Write your project overview here.</p>
</body>
</html>`,
    hints: [
      "Use `<h1>` once for the page title, then `<h2>` for major sections and `<h3>` inside those sections.",
      "Use `<strong>important text</strong>` to emphasize key words."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124; line-height: 1.6;">
  <h1>Smart Campus Assistant</h1>
  <h2>Problem We Are Solving</h2>
  <p>Students frequently miss timetable updates and lab room changes. Our tool simplifies campus discovery with <strong>instant mobile alerts</strong>.</p>
  <h3>Key Features</h3>
  <p>Includes <em>live bus tracking</em>, notice board summaries, and hackathon announcements.</p>
</body>
</html>`,
    checkpoints: [
      { id: "chk-hp-1", label: "Includes <h1> main heading", rule: { type: "selector-with-text", selector: "h1" } },
      { id: "chk-hp-2", label: "Includes <h2> subheading", rule: { type: "selector-with-text", selector: "h2" } },
      { id: "chk-hp-3", label: "Includes <h3> nested subheading", rule: { type: "selector-with-text", selector: "h3" } },
      { id: "chk-hp-4", label: "Has at least 2 <p> paragraphs", rule: { type: "selector-min-count", selector: "p", min: 2 } },
      { id: "chk-hp-5", label: "Uses <strong> or <em> emphasis", rule: { type: "selector-exists", selector: "strong, em" } }
    ]
  },
  {
    id: "html-links-images",
    order: 3,
    title: "Links and Images",
    topic: "Links and Images",
    difficulty: "Easy",
    shortDescription:
      "Connect pages with anchor links (<a>) and display accessible images (<img>) with meaningful alt descriptions.",
    instructions: [
      "Add an <a> anchor link with a valid `href` attribute and descriptive link text.",
      "Add a second <a> link with `target=\"_blank\"` for opening external pages safely.",
      "Insert an <img> element containing both a non-empty `src` and descriptive `alt` attribute."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Student Builder Portfolio Card</h2>
  <!-- Embedded offline-ready SVG image you can reuse or customize -->
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='120' viewBox='0 0 260 120'><rect width='260' height='120' rx='16' fill='%23FFF9E8' stroke='%23F6C900' stroke-width='3'/><text x='130' y='62' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='18' fill='%23202124'>KRE8ECH BUILDER</text></svg>"
    alt=""
  />
  <p>Add your alt text above and add an &lt;a href="..."&gt; link below!</p>
</body>
</html>`,
    hints: [
      "Always describe what the image shows inside `alt=\"...\"` for accessibility and screen readers.",
      "Links need `<a href=\"https://kre8ech.online\" target=\"_blank\" rel=\"noopener\">Visit KRE8ECH</a>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Student Builder Portfolio Card</h2>
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='120' viewBox='0 0 260 120'><rect width='260' height='120' rx='16' fill='%23FFF9E8' stroke='%23F6C900' stroke-width='3'/><text x='130' y='62' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='18' fill='%23202124'>KRE8ECH BUILDER</text></svg>"
    alt="KRE8ECH Builder Badge Graphic"
  />
  <p>Check out my work on <a href="https://kre8ech.online" target="_blank" rel="noopener">KRE8ECH Official Portal</a>.</p>
</body>
</html>`,
    checkpoints: [
      { id: "chk-li-1", label: "Contains <a> link with non-empty href", rule: { type: "attr-nonempty", selector: "a", attr: "href" } },
      { id: "chk-li-2", label: "Contains <img> with non-empty src", rule: { type: "attr-nonempty", selector: "img", attr: "src" } },
      { id: "chk-li-3", label: "Includes descriptive non-empty alt on <img>", rule: { type: "attr-nonempty", selector: "img", attr: "alt" } }
    ]
  },
  {
    id: "html-lists",
    order: 4,
    title: "Lists: Ordered & Unordered",
    topic: "Lists",
    difficulty: "Easy",
    shortDescription:
      "Organize skills, hackathon steps, and project checklists using <ul> unordered and <ol> ordered HTML lists.",
    instructions: [
      "Create one <ul> unordered list of your top 3+ technical skills.",
      "Create one <ol> ordered list showing numbered steps to launch a hackathon project.",
      "Ensure the page contains at least 5 total <li> list items."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Hackathon Preparation Plan</h2>
  <h3>Tech Stack (Unordered)</h3>
  <ul>
    <li>C Programming</li>
  </ul>

  <h3>Sprint Steps (Ordered)</h3>
  <!-- Add your <ol> with at least 3 <li> items -->
</body>
</html>`,
    hints: [
      "Use `<ul>` when item order does not matter, and `<ol>` for numbered steps.",
      "Every item inside `<ul>` or `<ol>` must be wrapped in `<li>...</li>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Hackathon Preparation Plan</h2>
  <h3>Tech Stack (Unordered)</h3>
  <ul>
    <li>C Programming</li>
    <li>HTML5 Structure</li>
    <li>Modern CSS Styling</li>
  </ul>

  <h3>Sprint Steps (Ordered)</h3>
  <ol>
    <li>Understand the problem statement</li>
    <li>Wireframe clean user screens</li>
    <li>Build, test, and demo on stage</li>
  </ol>
</body>
</html>`,
    checkpoints: [
      { id: "chk-lst-1", label: "Contains a <ul> unordered list", rule: { type: "selector-exists", selector: "ul li" } },
      { id: "chk-lst-2", label: "Contains an <ol> ordered list", rule: { type: "selector-exists", selector: "ol li" } },
      { id: "chk-lst-3", label: "Includes at least 5 total <li> items", rule: { type: "selector-min-count", selector: "li", min: 5 } }
    ]
  },
  {
    id: "html-tables",
    order: 5,
    title: "Tables: Weekly Lab Schedule",
    topic: "Tables",
    difficulty: "Medium",
    shortDescription:
      "Present structured tabular records cleanly using <table>, <thead>, <tbody>, <tr>, <th>, and <td> elements.",
    instructions: [
      "Create a <table> element with <thead> and <tbody> sections.",
      "Include at least 3 column headers using <th> (e.g., Day, Subject, Time).",
      "Add at least 2 data rows (<tr>) inside <tbody> using <td> cells."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>College Practical Timetable</h2>
  <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
    <thead>
      <tr>
        <th>Day</th>
        <th>Lab Subject</th>
        <th>Time</th>
      </tr>
    </thead>
    <tbody>
      <!-- Add at least 2 <tr> data rows with <td> cells -->
    </tbody>
  </table>
</body>
</html>`,
    hints: [
      "Header cells use `<th>` (bold and centered by default), while data cells use `<td>`.",
      "Make sure every `<tr>` inside `<tbody>` has the same number of `<td>` cells as `<th>` columns."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>College Practical Timetable</h2>
  <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
    <thead>
      <tr style="background: #FFF9E8;">
        <th>Day</th>
        <th>Lab Subject</th>
        <th>Time</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Monday</td>
        <td>C Programming Lab</td>
        <td>10:00 AM</td>
      </tr>
      <tr>
        <td>Wednesday</td>
        <td>HTML &amp; CSS Web Lab</td>
        <td>02:00 PM</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
    checkpoints: [
      { id: "chk-tbl-1", label: "Contains a <table> with <thead> and <tbody>", rule: { type: "selector-exists", selector: "table tbody" } },
      { id: "chk-tbl-2", label: "Has at least 3 <th> column headers", rule: { type: "selector-min-count", selector: "th", min: 3 } },
      { id: "chk-tbl-3", label: "Has at least 2 data rows inside tbody", rule: { type: "selector-min-count", selector: "tbody tr", min: 2 } }
    ]
  },
  {
    id: "html-forms",
    order: 6,
    title: "Forms: Workshop Registration Form",
    topic: "Forms",
    difficulty: "Medium",
    shortDescription:
      "Build an accessible interactive user form using <form>, paired <label> tags, <input> fields, and a submit <button>.",
    instructions: [
      "Wrap your form controls inside a `<form>` tag.",
      "Include at least 2 `<label>` elements paired with form fields (`for` / `id` or nested).",
      "Add at least 2 `<input>` fields (such as Name and Email).",
      "Include a `<button type=\"submit\">` or `<input type=\"submit\">` button."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Hackready Workshop Sign-Up</h2>
  <form style="display: grid; gap: 12px; max-width: 360px;">
    <div>
      <label for="name">Full Name</label><br />
      <input id="name" type="text" placeholder="Enter your name" required />
    </div>
    <!-- Add an Email field with <label> and a submit <button type="submit"> -->
  </form>
</body>
</html>`,
    hints: [
      "Pair `<label for=\"email\">Email</label>` with `<input id=\"email\" type=\"email\" />` so clicking the label focuses the input!",
      "Add `<button type=\"submit\">Register Now</button>` at the bottom of `<form>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Hackready Workshop Sign-Up</h2>
  <form style="display: grid; gap: 12px; max-width: 360px;">
    <div>
      <label for="name"><strong>Full Name</strong></label><br />
      <input id="name" type="text" placeholder="Aarav Sharma" required style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #d1d5db;" />
    </div>
    <div>
      <label for="email"><strong>Email Address</strong></label><br />
      <input id="email" type="email" placeholder="aarav@gmail.com" required style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #d1d5db;" />
    </div>
    <button type="submit" style="padding: 10px 16px; border-radius: 99px; background: #F6C900; border: none; font-weight: bold; cursor: pointer;">
      Register Now
    </button>
  </form>
</body>
</html>`,
    checkpoints: [
      { id: "chk-frm-1", label: "Contains a <form> element", rule: { type: "selector-exists", selector: "form" } },
      { id: "chk-frm-2", label: "Includes at least 2 <label> tags", rule: { type: "selector-min-count", selector: "form label", min: 2 } },
      { id: "chk-frm-3", label: "Includes at least 2 <input> fields", rule: { type: "selector-min-count", selector: "form input", min: 2 } },
      { id: "chk-frm-4", label: "Includes a submit button", rule: { type: "selector-exists", selector: "form button[type='submit'], form input[type='submit'], form button:not([type])" } }
    ]
  },
  {
    id: "html-inputs",
    order: 7,
    title: "Input Elements: Exploring HTML5 Types",
    topic: "Input Elements",
    difficulty: "Medium",
    shortDescription:
      "Master specialized HTML5 form controls: email, number, date, checkbox, radio, and dropdown select controls.",
    instructions: [
      "Add an `<input type=\"email\">` and an `<input type=\"number\">`.",
      "Add an `<input type=\"date\">` for choosing event dates.",
      "Add at least one `<input type=\"checkbox\">` or `<input type=\"radio\">`.",
      "Include a `<select>` dropdown with `<option>` choices."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Student Survey Controls</h2>
  <form style="display: grid; gap: 12px; max-width: 380px;">
    <label>Email: <input type="email" placeholder="you@gmail.com" /></label>
    <!-- Add number, date, checkbox/radio, and a <select> menu -->
  </form>
</body>
</html>`,
    hints: [
      "Add `<input type=\"number\" min=\"1\" max=\"8\" />` for semester selection.",
      "Use `<select><option value=\"c\">C Programming</option><option value=\"web\">HTML & CSS</option></select>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>Student Survey Controls</h2>
  <form style="display: grid; gap: 12px; max-width: 380px;">
    <label>Email: <input type="email" placeholder="you@gmail.com" /></label>
    <label>Semester: <input type="number" min="1" max="8" value="1" /></label>
    <label>Workshop Date: <input type="date" /></label>
    <label>Preferred Track:
      <select>
        <option value="c">C Programming</option>
        <option value="html">HTML5 &amp; CSS3</option>
      </select>
    </label>
    <label><input type="checkbox" checked /> Notify me about upcoming Hackathons</label>
  </form>
</body>
</html>`,
    checkpoints: [
      { id: "chk-inp-1", label: "Includes type=\"email\" input", rule: { type: "selector-exists", selector: "input[type='email']" } },
      { id: "chk-inp-2", label: "Includes type=\"number\" input", rule: { type: "selector-exists", selector: "input[type='number']" } },
      { id: "chk-inp-3", label: "Includes type=\"date\" input", rule: { type: "selector-exists", selector: "input[type='date']" } },
      { id: "chk-inp-4", label: "Includes checkbox or radio input", rule: { type: "selector-exists", selector: "input[type='checkbox'], input[type='radio']" } },
      { id: "chk-inp-5", label: "Includes a <select> dropdown", rule: { type: "selector-exists", selector: "select option" } }
    ]
  },
  {
    id: "html-semantic",
    order: 8,
    title: "Semantic HTML: Accessible Layout Landmarks",
    topic: "Semantic HTML",
    difficulty: "Medium",
    shortDescription:
      "Replace generic <div> soup with meaningful semantic landmarks: <header>, <nav>, <main>, <article>/<section>, and <footer>.",
    instructions: [
      "Create a `<header>` containing `<nav>` links.",
      "Wrap the primary content inside `<main>`.",
      "Include at least one `<section>` or `<article>` inside `<main>`.",
      "End the page with a `<footer>` element."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 20px; color: #202124;">
  <!-- Replace/build semantic landmarks: header, nav, main, section/article, footer -->
  <header>
    <h1>KRE8ECH Journal</h1>
  </header>
</body>
</html>`,
    hints: [
      "Semantic tags help screen readers and search engines understand page structure without changing visual defaults.",
      "Nest `<section>` or `<article>` inside `<main>`."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 20px; color: #202124;">
  <header style="padding-bottom: 12px; border-bottom: 2px solid #F6C900;">
    <h1>KRE8ECH Journal</h1>
    <nav style="display: flex; gap: 14px;">
      <a href="#featured">Featured</a>
      <a href="#events">Hackathons</a>
    </nav>
  </header>

  <main style="padding: 16px 0;">
    <article id="featured">
      <h2>Building Your First Software Prototype</h2>
      <p>Semantic tags describe meaning cleanly to browsers and assistive tools.</p>
    </article>
  </main>

  <footer style="padding-top: 12px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280;">
    © 2026 KRE8ECH CodeLab
  </footer>
</body>
</html>`,
    checkpoints: [
      { id: "chk-sem-1", label: "Contains a <header> landmark", rule: { type: "selector-exists", selector: "header" } },
      { id: "chk-sem-2", label: "Contains a <nav> landmark", rule: { type: "selector-exists", selector: "nav" } },
      { id: "chk-sem-3", label: "Contains <main> with <article> or <section>", rule: { type: "selector-exists", selector: "main article, main section" } },
      { id: "chk-sem-4", label: "Contains a <footer> landmark", rule: { type: "selector-exists", selector: "footer" } }
    ]
  },
  {
    id: "html-html5",
    order: 9,
    title: "HTML5 Structure: Interactive Media & Widgets",
    topic: "HTML5 Structure",
    difficulty: "Hard",
    shortDescription:
      "Build rich native HTML5 structure using <figure>/<figcaption>, <details>/<summary>, <time>, and <progress> with zero JavaScript.",
    instructions: [
      "Wrap an <img> or SVG graphic inside `<figure>` with a `<figcaption>`.",
      "Create an expandable FAQ accordion using `<details>` and `<summary>`.",
      "Include a `<progress>` bar with `value` and `max` attributes.",
      "Use a `<time datetime=\"...\">` element to annotate a date."
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124;">
  <h2>HTML5 Native Dashboard Card</h2>
  <!-- Add <figure>+<figcaption>, <details>+<summary>, <progress>, and <time> -->
  <p>Workshop Date: </p>
</body>
</html>`,
    hints: [
      "`<details><summary>Click for Hint</summary><p>Answer text here</p></details>` toggles natively in HTML5!",
      "`<progress value=\"75\" max=\"100\"></progress>` renders a native completion bar."
    ],
    sampleSolution: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: system-ui, sans-serif; padding: 24px; color: #202124; max-width: 480px;">
  <h2>HTML5 Native Dashboard Card</h2>
  <p>Cohort Launch: <time datetime="2026-12-01">December 1, 2026</time></p>

  <figure style="margin: 16px 0; padding: 12px; background: #FFF9E8; border-radius: 12px;">
    <svg width="240" height="60" viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="60" rx="10" fill="#F6C900" />
      <text x="120" y="36" text-anchor="middle" font-weight="bold" font-family="sans-serif" fill="#202124">HTML5 NATIVE ARCHITECTURE</text>
    </svg>
    <figcaption style="font-size: 12px; margin-top: 6px; color: #555;">Figure 1: Native semantic container</figcaption>
  </figure>

  <div style="margin: 12px 0;">
    <label style="font-size: 13px; font-weight: bold;">Module Progress (80%):</label><br />
    <progress value="80" max="100" style="width: 100%;"></progress>
  </div>

  <details style="padding: 10px; border: 1px solid #e5e7eb; border-radius: 10px;">
    <summary style="font-weight: bold; cursor: pointer;">What is HTML5?</summary>
    <p style="font-size: 14px; margin-top: 8px;">HTML5 adds native semantic landmarks, progress indicators, and disclosure widgets.</p>
  </details>
</body>
</html>`,
    checkpoints: [
      { id: "chk-h5-1", label: "Contains <figure> with <figcaption>", rule: { type: "selector-exists", selector: "figure figcaption" } },
      { id: "chk-h5-2", label: "Contains interactive <details> & <summary>", rule: { type: "selector-exists", selector: "details summary" } },
      { id: "chk-h5-3", label: "Contains a <progress> bar", rule: { type: "selector-exists", selector: "progress" } },
      { id: "chk-h5-4", label: "Contains semantic <time> tag", rule: { type: "selector-exists", selector: "time" } }
    ]
  }
];
