#!/usr/bin/env node
// Build the GitHub Pages site directly from the repo markdown tree.
// Stdlib only, no npm dependencies: runs in GitHub Actions as
//   node site-build/build.mjs --src . --out _site
//
// Data sources, all committed in the repo:
//   - <dir>/post.md + post_vi.md   body + header (title/author/date/type/source)
//   - README.md                    section, curated VI title, author/date/type/
//                                  source of the bookmarked post, summary
//                                  (quote-article headers describe the quoted
//                                  article, README describes the bookmark)
//   - site-build/images.json       local image file -> pbs.twimg.com path,
//                                  grouped per post dir in image_NN order
//   - site-build/overrides.json    original titles that differ from post.md H1
// created_at is derived from the X snowflake ID in the directory name.
// Relative links throughout -> works under sanphandinh.github.io/x-posts-tips-vi/
// and any other base path. Images hotlink pbs.twimg.com source URLs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE_BASE = "https://sanphandinh.github.io/x-posts-tips-vi/";

const args = process.argv.slice(2);
function arg(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}
const SRC = path.resolve(arg("--src", "."));
const OUT = path.resolve(arg("--out", "_site"));

const readJson = (name) => {
  const p = path.join(HERE, name);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
};
const IMAGES = readJson("images.json");
const OVERRIDES = readJson("overrides.json");

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------------------------------------------------------------- markdown
// Small CommonMark/GFM subset covering what these posts use: headings,
// paragraphs, emphasis, code spans/fences, links, images (incl. linked
// video thumbnails), autolinks, blockquotes, nested lists, tables, hr,
// inline/block HTML passthrough.

function inline(text) {
  let out = "";
  let i = 0;
  const n = text.length;
  while (i < n) {
    const rest = text.slice(i);
    let m;
    if (rest.startsWith("\\\n")) { out += "<br>"; i += 2; continue; }
    // escape
    if ((m = rest.match(/^\\([!-\/:-@\[-`{-~])/))) {
      out += esc(m[1]); i += 2; continue;
    }
    // code span
    if ((m = rest.match(/^(`+)([\s\S]*?)\1/))) {
      let code = m[2].replace(/\n/g, " ");
      if (code.length > 1 && code.startsWith(" ") && code.endsWith(" ") && code.trim())
        code = code.slice(1, -1);
      out += `<code>${esc(code)}</code>`; i += m[0].length; continue;
    }
    // image or linked image [![alt](img)](href)
    if ((m = rest.match(/^\[!\[([\s\S]*?)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/))) {
      out += `<a href="${esc(m[3])}"><img src="${esc(m[2])}" alt="${esc(m[1])}"></a>`;
      i += m[0].length; continue;
    }
    if ((m = rest.match(/^!\[([\s\S]*?)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/))) {
      out += `<img src="${esc(m[2])}" alt="${esc(m[1])}">`;
      i += m[0].length; continue;
    }
    // link [text](href) — text may contain balanced brackets / images
    if (rest[0] === "[") {
      const link = parseLink(rest);
      if (link) {
        out += `<a href="${esc(link.href)}">${inline(link.text)}</a>`;
        i += link.len; continue;
      }
    }
    // autolink <https://…> or <email>
    if ((m = rest.match(/^<((?:https?|ftp):\/\/[^>\s]+)>/))) {
      out += `<a href="${esc(m[1])}">${esc(m[1])}</a>`; i += m[0].length; continue;
    }
    if ((m = rest.match(/^<([\w.+-]+@[\w-]+(?:\.[\w-]+)+)>/))) {
      out += `<a href="mailto:${esc(m[1])}">${esc(m[1])}</a>`; i += m[0].length; continue;
    }
    if ((m = rest.match(/^<!--[\s\S]*?-->/))) {
      out += m[0]; i += m[0].length; continue;
    }
    // inline HTML tag passthrough
    if ((m = rest.match(/^<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[A-Za-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/))) {
      out += m[0]; i += m[0].length; continue;
    }
    // bare URL autolink (GFM)
    if ((m = rest.match(/^(https?:\/\/[^\s<]+)/)) &&
        (i === 0 || !/[\w\/=]/.test(text[i - 1]))) {
      let url = m[1];
      const trail = url.match(/[.,;:!?_~]+$/)?.[0] || "";
      if (trail) url = url.slice(0, -trail.length);
      if (url.endsWith(")") && !url.includes("(")) url = url.slice(0, -1);
      out += `<a href="${esc(url)}">${esc(url)}</a>`;
      i += url.length; continue;
    }
    // emphasis: ***, **, __, ~~, *, _
    const em = parseEmphasis(rest, text[i - 1] || "");
    if (em) { out += em.html; i += em.len; continue; }
    out += esc(rest[0]);
    i += 1;
  }
  return out;
}

function parseLink(rest) {
  // rest starts with "["; find matching "]" then "(href)"
  let depth = 0;
  for (let j = 0; j < rest.length; j++) {
    const c = rest[j];
    if (c === "\\") { j++; continue; }
    if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) {
        if (rest[j + 1] !== "(") return null;
        // destination may contain balanced parentheses
        let depth = 0, k = j + 1;
        for (; k < rest.length; k++) {
          if (rest[k] === "\\") { k++; continue; }
          if (rest[k] === "(") depth++;
          else if (rest[k] === ")") { depth--; if (depth === 0) break; }
          else if (/\s/.test(rest[k])) break;
        }
        if (depth !== 0 || k >= rest.length) return null;
        const href = rest.slice(j + 2, k);
        // links cannot contain links: inner link wins (malformed nesting)
        if (/\]\(/.test(rest.slice(1, j))) return null;
        return { text: rest.slice(1, j), href, len: k + 1 };
      }
    }
  }
  return null;
}

function parseEmphasis(rest, prevChar) {
  const tryDelim = (delim, tag) => {
    if (!rest.startsWith(delim)) return null;
    if (delim[0] === "_" && /[\p{L}\p{N}_]/u.test(prevChar)) return null; // intraword _
    const afterOpen = rest[delim.length] || "";
    if (!afterOpen || /\s/.test(afterOpen)) return null;
    if (delim === "**" && afterOpen === "/") return null; // glob pattern **/…
    // opener followed by punctuation must be preceded by space/punctuation
    if (/[^\w\s]/.test(afterOpen) && /[\w]/.test(prevChar)) return null;
    const start = delim.length;
    let idx = rest.indexOf(delim, start);
    while (idx > start) {
      const after = rest[idx + delim.length] || "";
      const beforeClose = rest[idx - 1] || "";
      if (/\s/.test(beforeClose)) { idx = rest.indexOf(delim, idx + 1); continue; }
      if (delim[0] !== "_" || !/[\p{L}\p{N}_]/u.test(after)) {
        const inner = rest.slice(start, idx);
        if (inner.trim() === inner || inner.length > 2)
          return { html: `<${tag}>${inline(inner)}</${tag}>`, len: idx + delim.length };
      }
      idx = rest.indexOf(delim, idx + 1);
    }
    return null;
  };
  return tryDelim("***", "strong") // close enough: ***x*** -> strong+em below
    ? (() => { const r = tryDelim("***", "strong");
        return { html: r.html.replace("<strong>", "<strong><em>").replace("</strong>", "</em></strong>"), len: r.len }; })()
    : tryDelim("**", "strong") || tryDelim("__", "strong") ||
      tryDelim("~~", "del") ||
      (/[\w]/.test(prevChar) && /^~[\w]/.test(rest) ? tryDelim("~", "del") : null) ||
      tryDelim("*", "em") || tryDelim("_", "em");
}

const isBlank = (l) => l.trim() === "";
const RE_FENCE = /^(\s{0,3})(```+|~~~+)\s*([^\s`~]*).*$/;
const RE_HEADING = /^(#{1,6})(?:\s+(.*?))?\s*#*\s*$/;
const RE_HR = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
const RE_QUOTE = /^\s{0,3}>\s?/;
const RE_ITEM = /^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*))?$/;
const RE_TABLE_SEP = /^\s*\|?[\s:|-]+\|[\s:|-]*$/;

function splitRow(line) {
  return line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

function renderList(items) {
  // items: [{indent, ordered, num, text, children:[lines]}]
  let html = "";
  let i = 0;
  while (i < items.length) {
    const first = items[i];
    const tag = first.ordered ? "ol" : "ul";
    const start = first.ordered && first.num !== 1 ? ` start="${first.num}"` : "";
    html += `<${tag}${start}>\n`;
    while (i < items.length && items[i].ordered === first.ordered &&
           items[i].indent === first.indent) {
      const it = items[i];
      let body = inline(it.text);
      const numbered = !it.ordered && it.text.match(/^(\d+)[.)]\s+([\s\S]*)$/);
      if (numbered)
        body = `<ol${numbered[1] !== "1" ? ` start="${numbered[1]}"` : ""}>\n<li>${inline(numbered[2])}</li>\n</ol>`;
      const task = it.text.match(/^\[([ xX])\]\s+(.*)$/s);
      if (task) body = `<input type="checkbox" disabled${task[1] !== " " ? " checked" : ""}> ${inline(task[2])}`;
      if (it.children.length) body += "\n" + renderBlocks(it.children.join("\n"));
      html += `<li>${body}</li>\n`;
      i++;
    }
    html += `</${tag}>\n`;
  }
  return html;
}

function parseList(lines, start) {
  const items = [];
  let i = start;
  const baseIndent = lines[start].match(RE_ITEM)[1].length;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      // blank line: list continues only if next non-blank is an item/continuation
      let j = i + 1;
      while (j < lines.length && isBlank(lines[j])) j++;
      if (j < lines.length && RE_ITEM.test(lines[j]) &&
          lines[j].match(RE_ITEM)[1].length >= baseIndent) { i = j; continue; }
      break;
    }
    const m = line.match(RE_ITEM);
    if (m && m[1].length === baseIndent) {
      items.push({ indent: baseIndent, ordered: /\d/.test(m[2]),
                   num: parseInt(m[2]) || 1, text: m[3] || "", children: [] });
      i++;
    } else if (items.length && (line.match(/^\s*/)[0].length > baseIndent || m)) {
      // nested item or continuation: dedent by baseIndent+2 for child parsing
      const dedent = baseIndent + 2;
      items[items.length - 1].children.push(
        line.slice(Math.min(dedent, line.match(/^\s*/)[0].length)));
      i++;
    } else break;
  }
  return { html: renderList(items), next: i };
}

function renderBlocks(md) {
  const lines = md.replace(/\r\n?/g, "\n").split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }
    let m;
    if ((m = line.match(RE_FENCE))) {
      const fence = m[2], lang = m[3];
      const buf = [];
      i++;
      while (i < lines.length &&
             !(lines[i].trim().length >= fence.length &&
               [...lines[i].trim()].every((c) => c === fence[0]))) {
        buf.push(lines[i]); i++;
      }
      i++; // closing fence
      html += `<pre><code${lang ? ` class="language-${esc(lang)}"` : ""}>${esc(buf.join("\n"))}\n</code></pre>\n`;
      continue;
    }
    if ((m = line.match(RE_HEADING))) {
      const level = m[1].length;
      html += `<h${level}>${inline(m[2] || "")}</h${level}>\n`; i++; continue;
    }
    if (RE_HR.test(line)) { html += "<hr>\n"; i++; continue; }
    if (RE_QUOTE.test(line)) {
      const buf = [];
      while (i < lines.length && (RE_QUOTE.test(lines[i]) ||
             (!isBlank(lines[i]) && buf.length && !RE_HEADING.test(lines[i]) &&
              !RE_FENCE.test(lines[i])))) {
        buf.push(lines[i].replace(RE_QUOTE, "")); i++;
        if (i < lines.length && isBlank(lines[i])) {
          // quote continues if a later line is quoted again
          let j = i + 1;
          while (j < lines.length && isBlank(lines[j])) j++;
          if (j < lines.length && RE_QUOTE.test(lines[j])) { buf.push(""); i = j; }
          else break;
        }
      }
      html += `<blockquote>\n${renderBlocks(buf.join("\n"))}</blockquote>\n`;
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length &&
        RE_TABLE_SEP.test(lines[i + 1]) && lines[i + 1].includes("-")) {
      const head = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((c) =>
        c.startsWith(":") && c.endsWith(":") ? "center" :
        c.endsWith(":") ? "right" : c.startsWith(":") ? "left" : "");
      i += 2;
      let body = "";
      while (i < lines.length && !isBlank(lines[i]) && lines[i].includes("|")) {
        const cells = splitRow(lines[i]);
        body += "<tr>" + head.map((_, k) =>
          `<td${aligns[k] ? ` align="${aligns[k]}"` : ""}>${inline(cells[k] || "")}</td>`).join("") + "</tr>\n";
        i++;
      }
      html += "<table><thead><tr>" + head.map((c, k) =>
        `<th${aligns[k] ? ` align="${aligns[k]}"` : ""}>${inline(c)}</th>`).join("") +
        `</tr></thead><tbody>\n${body}</tbody></table>\n`;
      continue;
    }
    if (RE_ITEM.test(line)) {
      const r = parseList(lines, i);
      html += r.html; i = r.next; continue;
    }
    if (/^\s{0,3}(<!--|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[A-Za-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>)/.test(line) &&
        !/^<(https?|ftp):/.test(line.trim())) {
      const buf = [];
      while (i < lines.length && !isBlank(lines[i])) { buf.push(lines[i]); i++; }
      html += buf.join("\n") + "\n";
      continue;
    }
    // paragraph (with setext heading check)
    const buf = [line];
    i++;
    let setext = 0;
    while (i < lines.length && !isBlank(lines[i])) {
      if (/^=+\s*$/.test(lines[i]) && buf.length === 1) { setext = 1; i++; break; }
      if (/^-+\s*$/.test(lines[i]) && buf.length === 1) { setext = 2; i++; break; }
      if (RE_HEADING.test(lines[i]) || RE_FENCE.test(lines[i]) ||
          RE_QUOTE.test(lines[i]) || RE_HR.test(lines[i]) ||
          RE_ITEM.test(lines[i])) break;
      if (lines[i].includes("|") && i + 1 < lines.length &&
          RE_TABLE_SEP.test(lines[i + 1])) break;
      buf.push(lines[i]); i++;
    }
    const text = buf.join("\n");
    html += setext ? `<h${setext}>${inline(text)}</h${setext}>\n`
                   : `<p>${inline(text)}</p>\n`;
  }
  return html;
}

// ---------------------------------------------------------------- post data

// Strip leading "# title" + contiguous "- **Nhãn:**" meta lines (page header renders them)
function stripHeader(md) {
  const lines = md.split("\n");
  let i = 0;
  while (i < lines.length && !lines[i].startsWith("# ")) i++;
  if (i < lines.length) i++; // title
  while (i < lines.length && (lines[i].trim() === "" || /^- \*\*[^*]+:\*\*/.test(lines[i]))) i++;
  return lines.slice(i).join("\n");
}

function h1(md) {
  for (const line of md.split("\n"))
    if (line.startsWith("# ")) return line.slice(2).trim();
  return "";
}

function parseHeader(md) {
  const head = md.split("\n").slice(0, 14).join("\n");
  const get = (label) => head.match(new RegExp(`^- \\*\\*${label}:\\*\\* (.*)$`, "m"))?.[1].trim() || "";
  const authorRaw = get("Tác giả");
  const am = authorRaw.match(/^(.*) \(@([\w]+)\)$/);
  const note = authorRaw.match(/^(.*) \(note\.com\/([\w]+)\)$/);
  const time = get("Thời gian").match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})/);
  return {
    author_name: am ? am[1] : note ? note[1] : "",
    author: am ? am[2] : note ? note[2] : "",
    date: time ? time[1] : "",
    localTime: time ? `${time[1]}T${time[2]}` : "",
    type: (get("Loại").match(/^[a-z-]+/) || ["note.com"])[0],
    source_url: get("Bài gốc") || get("URL"),
  };
}

// README.md index: section, curated VI title, bookmarked-post author/date/
// type/source, summary — keyed by post path ("dir" or "bookmarks/dir").
function parseReadme(src) {
  const p = path.join(src, "README.md");
  const entries = {};
  if (!fs.existsSync(p)) return entries;
  let section = null;
  for (const block of fs.readFileSync(p, "utf8").split(/\n(?=#{2,3} )/)) {
    if (block.startsWith("## ")) {
      section = block.split("\n")[0].slice(3).replace(/\s*\(\d+ bài\)$/, "");
      continue;
    }
    const m = block.match(
      /^### \[(.*)\]\(([^)]+)\/post_vi\.md\)\n\n(.*) \(@([\w]+)\) · (\S*) · (\S+)(?: · \[bài gốc\]\(([^)]+)\))?\n\n([\s\S]*)$/);
    if (m) entries[m[2]] = {
      section, title_vi: m[1], author_name: m[3], author: m[4],
      date: m[5], type: m[6], source_url: m[7] || "",
      summary_vi: m[8].trim(),
    };
  }
  return entries;
}

function snowflakeIso(dirName) {
  const m = dirName.match(/_(\d{15,})$/);
  if (!m) return "";
  const ms = Number(BigInt(m[1]) >> 22n) + 1288834974657;
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, ".000Z");
}

function deriveSummary(mdVi) {
  const body = stripHeader(mdVi)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6} .*$/gm, " ")
    .replace(/[#>*`_~|-]/g, " ")
    .replace(/\s+/g, " ").trim();
  return body.length > 320 ? body.slice(0, 320).replace(/\s+\S*$/, "") + "…" : body;
}

// Replace local image refs with hotlinked source URLs (images.json).
function hotlink(md, postPath) {
  const list = IMAGES[postPath] || [];
  if (!list.length) return md;
  const hasCover = /\(cover\.\w+\)/.test(md);
  const urlFor = (ref) => {
    let idx = -1;
    if (/^cover\.\w+$/.test(ref)) idx = 0;
    else {
      const m = ref.match(/^image_(\d+)\.\w+$/);
      if (m) idx = parseInt(m[1]) - (hasCover ? 0 : 1);
    }
    if (idx < 0 || idx >= list.length) return null;
    let url = list[idx].startsWith("http") ? list[idx]
      : "https://pbs.twimg.com/" + list[idx];
    if (/pbs\.twimg\.com\/media\//.test(url) && !url.includes("?"))
      url += "?format=jpg&name=large";
    return url;
  };
  return md.replace(/(!\[[\s\S]*?\]\()([^)\s]+)(\))/g, (m, pre, ref, post) =>
    urlFor(ref) ? pre + urlFor(ref) + post : m);
}

function renderMd(md, postPath) {
  let html = renderBlocks(hotlink(stripHeader(md), postPath));
  html = html.replace(/<img /g, '<img loading="lazy" referrerpolicy="no-referrer" ');
  html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
  return html;
}

function plainText(md) {
  return stripHeader(md)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`_~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function loadPosts(src) {
  const readme = parseReadme(src);
  const posts = [];
  const scan = (absDir, relPrefix, group) => {
    if (!fs.existsSync(absDir)) return;
    for (const name of fs.readdirSync(absDir).sort()) {
      const dir = path.join(absDir, name);
      if (!fs.statSync(dir).isDirectory()) continue;
      const pmPath = path.join(dir, "post.md");
      const pvPath = path.join(dir, "post_vi.md");
      if (!fs.existsSync(pmPath) || !fs.existsSync(pvPath)) continue;
      const postPath = relPrefix + name;
      const mdOriginal = fs.readFileSync(pmPath, "utf8");
      const mdVi = fs.readFileSync(pvPath, "utf8");
      const header = parseHeader(mdOriginal);
      const meta = readme[postPath] || {};
      // Undated header = unavailable stub; keep it undated (sorts last)
      // instead of deriving a date from its snowflake ID.
      const created = header.localTime
        ? snowflakeIso(name) ||
          new Date(header.localTime + "+07:00").toISOString().replace(/\.\d{3}Z$/, ".000Z")
        : "";
      posts.push({
        dir: name,
        group,
        site_path: postPath + "/",
        section: meta.section || (group === "root" ? "Bài gốc" : "Bookmark"),
        title_vi: meta.title_vi || h1(mdVi),
        title_original: OVERRIDES[postPath]?.title_original || h1(mdOriginal),
        summary_vi: meta.summary_vi || deriveSummary(mdVi),
        author_name: meta.author_name ?? header.author_name,
        author: meta.author || header.author,
        date: meta.date ?? header.date,
        type: meta.type || header.type,
        source_url: meta.source_url || header.source_url,
        created_at: created,
        md_original: mdOriginal,
        md_vi: mdVi,
      });
    }
  };
  scan(src, "", "root");
  scan(path.join(src, "bookmarks"), "bookmarks/", "bookmarks");
  return posts;
}

// ---------------------------------------------------------------- templates
const CSS = `
:root{--bg:#fff;--fg:#1a1a1a;--muted:#666;--border:#e3e3e3;--accent:#0b5cad;--card:#fafafa}
@media(prefers-color-scheme:dark){:root{--bg:#14161a;--fg:#e8e8e8;--muted:#9aa0a6;--border:#2c2f36;--accent:#6cb2f5;--card:#1c1f24}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);
font:17px/1.65 -apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif}
.wrap{max-width:780px;margin:0 auto;padding:24px 18px 64px}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
h1{font-size:1.7em;line-height:1.3}h2{font-size:1.35em;margin-top:1.6em}h3{font-size:1.15em}
img{max-width:100%;height:auto;border-radius:8px;display:block;margin:14px auto}
pre{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:14px;overflow-x:auto;font-size:.85em}
code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.92em}
blockquote{border-left:3px solid var(--border);margin:1em 0;padding:.2em 1em;color:var(--muted)}
table{border-collapse:collapse;overflow-x:auto;display:block}td,th{border:1px solid var(--border);padding:6px 10px}
.meta{color:var(--muted);font-size:.92em}.meta a{color:var(--muted);text-decoration:underline}
.topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px}
.toggle button{font:inherit;font-size:.9em;padding:4px 14px;border:1px solid var(--border);
background:var(--card);color:var(--fg);cursor:pointer}
.toggle button:first-child{border-radius:8px 0 0 8px}.toggle button:last-child{border-radius:0 8px 8px 0}
.toggle button.active{background:var(--accent);color:#fff;border-color:var(--accent)}
.search{width:100%;font:inherit;padding:12px 16px;border:1px solid var(--border);border-radius:10px;
background:var(--card);color:var(--fg);margin:18px 0 6px}
.card{border:1px solid var(--border);border-radius:10px;padding:14px 18px;margin:12px 0;background:var(--card)}
.card h3{margin:.1em 0 .3em;font-size:1.08em}.card p{margin:.3em 0;color:var(--muted);font-size:.95em}
.snippet{font-size:.92em}.snippet mark{background:#ffe58a;color:#111;padding:0 2px;border-radius:2px}
.count{color:var(--muted);font-size:.92em}
`;

const posts = loadPosts(SRC);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
// Newest first by original post date; undated posts (unavailable) last.
const byDateDesc = (a, b) =>
  String(b.created_at || b.date || "").localeCompare(String(a.created_at || a.date || ""));

// ---- per-post pages ----
for (const p of posts) {
  const dir = path.join(OUT, p.site_path);
  fs.mkdirSync(dir, { recursive: true });
  const depth = p.site_path.split("/").filter(Boolean).length;
  const home = "../".repeat(depth) || "./";
  const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title_vi)} — X Posts Tips</title>
<meta name="description" content="${esc(p.summary_vi.slice(0, 200))}">
<link rel="canonical" href="${SITE_BASE}${p.site_path}">
<style>${CSS}</style></head><body><div class="wrap">
<div class="topbar"><a href="${home}">← Tất cả bài</a>
<span class="toggle"><button id="btn-vi" class="active">Tiếng Việt</button><button id="btn-en">Bản gốc</button></span></div>
<h1 id="title">${esc(p.title_vi)}</h1>
<p class="meta">${esc(p.author_name)} (@${esc(p.author)}) · ${esc(p.date)} · ${esc(p.type)} · ${esc(p.section)}
${p.source_url ? ` · <a href="${esc(p.source_url)}" target="_blank" rel="noopener">bài gốc</a>` : ""}</p>
<article id="body-vi">${renderMd(p.md_vi, p.site_path.slice(0,-1))}</article>
<article id="body-en" hidden>${renderMd(p.md_original, p.site_path.slice(0,-1))}</article>
</div><script>
const T={vi:${JSON.stringify(p.title_vi)},en:${JSON.stringify(p.title_original)}};
function setLang(l){document.getElementById('body-vi').hidden=l!=='vi';
document.getElementById('body-en').hidden=l!=='en';
document.getElementById('btn-vi').classList.toggle('active',l==='vi');
document.getElementById('btn-en').classList.toggle('active',l==='en');
document.getElementById('title').textContent=T[l];
document.documentElement.lang=l==='vi'?'vi':'en';
try{localStorage.setItem('lang',l)}catch(e){}}
document.getElementById('btn-vi').onclick=()=>setLang('vi');
document.getElementById('btn-en').onclick=()=>setLang('en');
const q=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
if(q==='en'||(!q&&saved==='en'))setLang('en');
</script></body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// ---- search index ----
const index = [...posts].sort(byDateDesc).map((p) => ({
  url: p.site_path,
  created_at: p.created_at || "",
  title_vi: p.title_vi,
  title_en: p.title_original,
  author: p.author_name,
  handle: p.author,
  date: p.date,
  section: p.section,
  type: p.type,
  summary: p.summary_vi,
  text_vi: plainText(p.md_vi),
  text_en: plainText(p.md_original),
}));
fs.writeFileSync(path.join(OUT, "search-index.json"), JSON.stringify(index));

// ---- index page ----
const sections = ["Bài gốc", "Bookmark @sanphandinh", "Bookmark @SanFiveAM", "Bookmark"];
let listing = "";
for (const s of sections) {
  const recs = posts.filter((p) => p.section === s).sort(byDateDesc);
  if (!recs.length) continue;
  listing += `<h2>${esc(s)} <span class="count">(${recs.length} bài)</span></h2>`;
  for (const p of recs) {
    listing += `<div class="card"><h3><a href="${p.site_path}">${esc(p.title_vi)}</a></h3>
<p class="meta">${esc(p.author_name)} (@${esc(p.author)}) · ${esc(p.date)} · ${esc(p.type)}</p>
<p>${esc(p.summary_vi)}</p></div>`;
  }
}

const indexHtml = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>X Posts Tips — kho lưu trữ song ngữ</title>
<meta name="description" content="Các bài X đã lưu, dịch tiếng Việt đầy đủ, tìm kiếm được.">
<link rel="canonical" href="${SITE_BASE}">
<style>${CSS}</style></head><body><div class="wrap">
<h1>X Posts Tips</h1>
<p class="meta">${posts.length} bài đã lưu từ X — bản dịch tiếng Việt đầy đủ, kèm bản gốc, sắp xếp theo ngày đăng, mới nhất trước. Tìm kiếm không cần dấu.</p>
<input class="search" id="q" type="search" placeholder="Tìm bài… (vd: multi agent, kiem tien, prompt)" autocomplete="off">
<p class="count" id="status"></p>
<div id="results"></div>
<div id="listing">${listing}</div>
</div><script>
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d');
let IDX=null,loading=null;
function load(){if(IDX)return Promise.resolve(IDX);
if(!loading)loading=fetch('search-index.json').then(r=>r.json()).then(d=>{
IDX=d.map(e=>({...e,_t:norm(e.title_vi+' '+e.title_en),_a:norm(e.author+' @'+e.handle),
_v:norm(e.text_vi),_e:norm(e.text_en)}));return IDX});return loading}
const q=document.getElementById('q'),res=document.getElementById('results'),
listing=document.getElementById('listing'),status=document.getElementById('status');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function snippet(e,terms){const src=e.text_vi,n=norm(src);
let pos=-1;for(const t of terms){pos=n.indexOf(t);if(pos>=0)break}
if(pos<0)return esc(e.summary);
const a=Math.max(0,pos-90),b=Math.min(src.length,pos+160);
let s=esc(src.slice(a,b));const nt=norm(s);
for(const t of terms){const i=nt.indexOf(t);if(i>=0){s=s.slice(0,i)+'<mark>'+s.slice(i,i+t.length)+'</mark>'+s.slice(i+t.length);break}}
return (a>0?'…':'')+s+(b<src.length?'…':'')}
let timer=null;
q.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(run,120)});
q.addEventListener('focus',load);
async function run(){const query=q.value.trim();
if(!query){res.innerHTML='';listing.style.display='';status.textContent='';return}
status.textContent='Đang tải chỉ mục tìm kiếm…';
const idx=await load();
const terms=norm(query).split(/\\s+/).filter(Boolean);
const scored=[];
for(const e of idx){let score=0,ok=true;
for(const t of terms){let s=0;
if(e._t.includes(t))s+=10;if(e._a.includes(t))s+=6;
if(e._v.includes(t))s+=2;if(e._e.includes(t))s+=2;
if(!s){ok=false;break}score+=s}
if(ok)scored.push([score,e])}
scored.sort((a,b)=>b[0]-a[0]||String(b[1].created_at||b[1].date||'').localeCompare(String(a[1].created_at||a[1].date||'')));
listing.style.display='none';
status.textContent=scored.length?scored.length+' kết quả':'Không tìm thấy bài nào';
res.innerHTML=scored.slice(0,50).map(([s,e])=>
'<div class="card"><h3><a href="'+e.url+'">'+esc(e.title_vi)+'</a></h3>'+
'<p class="meta">'+esc(e.author)+' (@'+esc(e.handle)+') · '+esc(e.date)+' · '+esc(e.section)+'</p>'+
'<p class="snippet">'+snippet(e,terms)+'</p></div>').join('')}
</script></body></html>`;
fs.writeFileSync(path.join(OUT, "index.html"), indexHtml);

let total = 0;
for (const f of fs.readdirSync(OUT, { recursive: true })) {
  const fp = path.join(OUT, f);
  if (fs.statSync(fp).isFile()) total += fs.statSync(fp).size;
}
console.log(`site built: ${posts.length} post pages + index, search-index.json ${
  (fs.statSync(path.join(OUT, "search-index.json")).size / 1048576).toFixed(1)}MB, total ${
  (total / 1048576).toFixed(1)}MB -> ${OUT}`);
