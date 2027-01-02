/**
 * Writes forwarding pages for article links shared without the slash after the section name,
 * such as /whitepaperssome-article/. GitHub Pages has no server redirects, and links in
 * published social posts cannot always be corrected. Runs after `next build`.
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = "out";
const sections = ["whitepapers", "case-studies", "blog"];
const copiedTags = /<title>[^<]*<\/title>|<meta (?:name="description"|name="twitter:|property="(?:og|article):)[^>]*>/g;

let count = 0;
for (const section of sections) {
  const entries = await readdir(join(out, section), { withFileTypes: true });
  for (const entry of entries) {
    const articleFile = join(out, section, entry.name, "index.html");
    if (!entry.isDirectory() || !existsSync(articleFile)) continue;

    const html = await readFile(articleFile, "utf8");
    const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!url) throw new Error(`${articleFile} has no canonical address`);

    const folder = join(out, `${section}${entry.name}`);
    if (existsSync(folder)) throw new Error(`${folder} already exists`);

    const head = html.slice(0, html.indexOf("</head>"));
    await mkdir(folder);
    await writeFile(
      join(folder, "index.html"),
      `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=${url}">
<link rel="canonical" href="${url}">
${(head.match(copiedTags) ?? []).join("\n")}
</head>
<body>
<p>This article is at <a href="${url}">${url}</a>.</p>
</body>
</html>
`,
    );
    count += 1;
  }
}
if (count === 0) throw new Error("No articles found to forward to");
console.log(`Forwarding pages: ${count}`);
