import type { ProfileContent } from "./content.js";

const SURFACE_STYLE =
  "border:1px solid #1f2937;border-radius:22px;padding:22px;background:linear-gradient(180deg,#0f172a 0%,#111827 100%);";

const LABEL_STYLE =
  "display:inline-block;margin-bottom:10px;padding:6px 10px;border-radius:999px;background:#e2e8f0;color:#0f172a;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;";

const CARD_TABLE_STYLE = "width:100%;border-collapse:separate;border-spacing:14px;";

const renderStackTable = (groups: ProfileContent["stackGroups"]): string =>
  [
    `<table style="${CARD_TABLE_STYLE}">`,
    "  <tr>",
    ...groups.map(
      (group) =>
        `    <td valign="top" width="20%" style="padding:18px;border:1px solid #dbe4f0;border-radius:18px;background:#f8fafc;color:#0f172a;"><div style="font-size:13px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:8px;color:#334155;">${group.label}</div><div style="font-size:14px;line-height:1.7;">${group.items.map((item) => item.name).join(" · ")}</div></td>`
    ),
    "  </tr>",
    "</table>"
  ].join("\n");

const renderSignalTable = (strengths: string[]): string =>
  [
    `<table style="${CARD_TABLE_STYLE}">`,
    "  <tr>",
    `    <td valign="top" width="50%" style="padding:20px;border:1px solid #dbe4f0;border-radius:18px;background:#fff7ed;color:#0f172a;"><div style="font-size:13px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:8px;color:#9a3412;">Leadership + Ownership</div><div style="font-size:15px;line-height:1.9;">${strengths
      .slice(0, 2)
      .join("<br/>")}</div></td>`,
    `    <td valign="top" width="50%" style="padding:20px;border:1px solid #dbe4f0;border-radius:18px;background:#eff6ff;color:#0f172a;"><div style="font-size:13px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:8px;color:#1d4ed8;">Systems + Delivery</div><div style="font-size:15px;line-height:1.9;">${strengths
      .slice(2)
      .join("<br/>")}</div></td>`,
    "  </tr>",
    "</table>"
  ].join("\n");

const renderConnectTable = (content: ProfileContent): string =>
  [
    `<table style="${CARD_TABLE_STYLE}">`,
    "  <tr>",
    `    <td align="center" valign="top" width="33.33%" style="padding:18px;border:1px solid #dbe4f0;border-radius:18px;background:#f8fafc;"><a href="mailto:${content.email}" style="color:#0f172a;text-decoration:none;"><img src="assets/icon-email.svg" alt="Email" width="28" height="28" /><br/><span style="display:inline-block;margin-top:10px;font-size:14px;font-weight:700;">${content.email}</span></a></td>`,
    `    <td align="center" valign="top" width="33.33%" style="padding:18px;border:1px solid #dbe4f0;border-radius:18px;background:#f8fafc;"><a href="${content.linkedin}" style="color:#0f172a;text-decoration:none;"><img src="assets/icon-linkedin.svg" alt="LinkedIn" width="28" height="28" /><br/><span style="display:inline-block;margin-top:10px;font-size:14px;font-weight:700;">LinkedIn</span></a></td>`,
    `    <td align="center" valign="top" width="33.33%" style="padding:18px;border:1px solid #dbe4f0;border-radius:18px;background:#f8fafc;"><img src="assets/icon-location.svg" alt="Location" width="28" height="28" /><br/><span style="display:inline-block;margin-top:10px;font-size:14px;font-weight:700;color:#0f172a;">${content.location}</span></td>`,
    "  </tr>",
    "</table>"
  ].join("\n");

export function renderReadme(content: ProfileContent): string {
  const lines = [
    `<p align="center"><img src="assets/profile-terminal-hero.svg" alt="${content.name} terminal hero" width="960" /></p>`,
    "",
    `<h1 align="center" style="margin:18px 0 4px;font-size:48px;letter-spacing:0.04em;">${content.name}</h1>`,
    "",
    `<p align="center" style="margin:0;"><span style="display:inline-block;padding:10px 18px;border-radius:999px;background:linear-gradient(90deg,#f97316 0%,#fb7185 100%);color:#fff7ed;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">${content.title}</span></p>`,
    "",
    `<p align="center" style="margin:18px auto 0;max-width:760px;font-size:18px;line-height:1.7;"><strong>${content.positioning}</strong></p>`,
    "",
    `<p align="center" style="margin:14px auto 0;max-width:720px;font-size:15px;line-height:1.7;color:#475569;">${content.status}</p>`,
    "",
    `<div style="${SURFACE_STYLE}">`,
    `  <div style="${LABEL_STYLE}">Profile</div>`,
    `  <p style="margin:0;color:#e5e7eb;font-size:16px;line-height:1.9;">${content.intro}</p>`,
    `</div>`,
    "",
    `<h2 align="center" style="margin:34px 0 12px;font-size:28px;letter-spacing:0.03em;">Leadership Summary</h2>`,
    "",
    renderSignalTable(content.strengths),
    "",
    `<h2 align="center" style="margin:34px 0 12px;font-size:28px;letter-spacing:0.03em;">Selected Capabilities</h2>`,
    "",
    renderStackTable(content.stackGroups),
    "",
    `<h2 align="center" style="margin:34px 0 12px;font-size:28px;letter-spacing:0.03em;">Career Story</h2>`,
    "",
    `<div style="padding:22px;border:1px solid #dbe4f0;border-radius:22px;background:linear-gradient(180deg,#fff7ed 0%,#ffffff 100%);font-size:16px;line-height:1.9;color:#1f2937;">${content.story}</div>`,
    "",
    `<h2 align="center" style="margin:34px 0 12px;font-size:28px;letter-spacing:0.03em;">Connect</h2>`,
    "",
    renderConnectTable(content),
    ""
  ];

  if (content.hiringCta) {
    lines.push("", content.hiringCta, "");
  }

  return lines.join("\n");
}
