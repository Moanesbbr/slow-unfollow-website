import { FAQ, FEATURES, GUIDES, INSTALL, INSTALL_STEPS, SAFETY, SITE, STEPS } from "./site";

/** /llms.txt: a short, link-rich map of the site for AI answer engines (llmstxt.org). */
export function llmsTxt(): string {
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} is a free, open-source (MIT) Windows 10/11 app. It reads Instagram's official data download, shows who doesn't follow you back and every follow request you sent that is still waiting (Instagram's app doesn't list those), and unfollows, removes followers or cancels requests at a slow, human pace: 150–200 actions a day at most, with a live check before every action and a 48-hour pause at the first sign of a block. It never sees the user's password, and nothing about the user leaves the PC. Windows installer, no Python needed; it updates itself. Early preview, version ${SITE.version}.`,
    "",
    "## Main pages",
    "",
    `- [Home](${SITE.url}/): what it does, how it works, how it lowers the risk, install, FAQ`,
    `- [Guides](${SITE.url}/guides): plain answers about Instagram lists`,
    `- [Privacy policy](${SITE.url}/privacy): no cookies, no analytics; the app keeps everything on the PC; every connection it makes`,
    `- [Verify the installer](${SITE.url}/code-signing): how the installer is built and how to check its SHA-256`,
    "",
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE.url}/guides/${g.slug}): ${g.description}`),
    "",
    "## Source",
    "",
    `- [Download the Windows installer (${SITE.installer}, newest version)](${SITE.download})`,
    `- [All releases](${SITE.releases})`,
    `- [Source code and README on GitHub](${SITE.github})`,
    "",
    "## Optional",
    "",
    `- [Full text of this site](${SITE.url}/llms-full.txt)`,
    "",
  ].join("\n");
}

/** /llms-full.txt: everything the site says, as plain Markdown. */
export function llmsFullTxt(): string {
  const out = [
    `# ${SITE.name}: ${SITE.tagline}`,
    "",
    `> ${SITE.description}`,
    "",
    `Source: ${SITE.url} · Code: ${SITE.github} · License: ${SITE.license} · Version ${SITE.version} (early preview) · Updated ${SITE.updated}`,
    "",
    "## How it works",
    "",
    ...STEPS.map((s) => `${Number(s.n)}. **${s.title}.** ${s.text}`),
    "",
    "## Features",
    "",
    ...FEATURES.map((f) => `- **${f.title}:** ${f.text}`),
    "",
    "## How it lowers the risk",
    "",
    ...SAFETY.map((s) => `- **${s.title}:** ${s.text}`),
    "",
    "Instagram's terms don't allow automated actions, and Instagram may limit or block accounts that use them. SlowUnfollow is built to lower that risk; no tool can promise an account's safety.",
    "",
    "## Install",
    "",
    `Requires ${SITE.requirements}. Download: ${SITE.download}`,
    "",
    ...INSTALL_STEPS.map((s, i) => `${i + 1}. ${s}`),
    "",
    "From the source code (Python 3.11+):",
    "",
    "```",
    ...INSTALL,
    "```",
    "",
    "## FAQ",
    "",
  ];
  for (const f of FAQ) out.push(`### ${f.q}`, "", f.a, "");
  for (const g of GUIDES) {
    out.push(`## ${g.title}`, "", g.answer, "");
    for (const s of g.sections) {
      out.push(`### ${s.heading}`, "");
      for (const p of s.paragraphs ?? []) out.push(p, "");
      (s.steps ?? []).forEach((step, i) => out.push(`${i + 1}. ${step}`));
      if (s.steps) out.push("");
    }
  }
  out.push("SlowUnfollow is an independent open-source project, not affiliated with Instagram or Meta.", "");
  return out.join("\n");
}
