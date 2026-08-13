
import { ProfileContent, StackFlag, StackGroupLabel, StackItemPriority } from "./content.js";

const escapeXml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

type PromptStep = {
  command: string;
  outputLines: string[];
  promptColor: string;
  outputColor: string;
  typingDurationMs: number;
  loadingDurationMs: number;
};

type TimedPromptStep = PromptStep & {
  startMs: number;
  typingEndMs: number;
  loadingEndMs: number;
  outputEndMs: number;
};

type PromptRenderParts = {
  commandClip: string;
  promptText: string;
  cursor: string;
  loading: string;
  output: string;
  nextY: number;
};

const COMMAND_LINE_HEIGHT = 22;
const COMMAND_CLIP_HEIGHT = 28;
const OUTPUT_LINE_HEIGHT = 19;
const STEP_GAP = 8;
const SVG_WIDTH = 960;
const SVG_MIN_HEIGHT = 360;
const FRAME_X = 24;
const FRAME_Y = 24;
const FRAME_WIDTH = 912;
const FRAME_RADIUS = 22;
const HEADER_HEIGHT = 40;
const FRAME_BOTTOM_PADDING = 26;
const SVG_BOTTOM_PADDING = 24;
const TEXT_START_Y = 88;
const TEXT_START_X = 56;
const COMMAND_FONT_SIZE = 17;
const OUTPUT_FONT_SIZE = 15;
const TERMINAL_TEXT_WIDTH = 840;
const COMMAND_CHAR_WIDTH = 10.2;
const OUTPUT_CHAR_WIDTH = 8.2;
const CURSOR_WIDTH = 12;
const CURSOR_HEIGHT = 16;
const CURSOR_OFFSET_Y = 12;
const CURSOR_BLINK_DURATION_MS = 950;
const CURSOR_START_X = TEXT_START_X + 20;
const LOADING_DOT_RADIUS = 2.5;
const LOADING_DOT_GAP = 12;
const LOADING_DOT_OFFSET_X = 12;
const LOADING_DOT_OFFSET_Y = -7;
const LOADING_DOT_PULSE_DURATION_MS = 520;
const LOADING_DOT_STAGGER_MS = 130;
const OUTPUT_REVEAL_DURATION_MS = 140;
const INTER_PROMPT_DELAY_MS = 180;
const TERMINAL_FONT_FAMILY =
  "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function wrapText(value: string, maxChars: number): string[] {
  const words = value.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (word.length > maxChars) {
      if (current) {
        lines.push(current);
        current = "";
      }

      for (let start = 0; start < word.length; start += maxChars) {
        lines.push(word.slice(start, start + maxChars));
      }

      continue;
    }

    const candidate = current ? `${current} ${word}` : word;

    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
    }

    current = word;
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

function measureCommandTextWidth(command: string): number {
  const promptText = `$ ${command}`;
  const measuredWidth = promptText.length * COMMAND_CHAR_WIDTH;

  return Math.min(TERMINAL_TEXT_WIDTH, Math.ceil(measuredWidth));
}

function getOutputMaxChars(): number {
  return Math.max(1, Math.floor(TERMINAL_TEXT_WIDTH / OUTPUT_CHAR_WIDTH));
}

function renderPromptGroup(
  step: TimedPromptStep,
  index: number,
  startY: number
): PromptRenderParts {
  const commandClipId = `command-clip-${index}`;
  const commandWidth = measureCommandTextWidth(step.command);
  const loadingBaseX = TEXT_START_X + commandWidth + LOADING_DOT_OFFSET_X;
  const loadingCenterY = startY + LOADING_DOT_OFFSET_Y;
  const cursorY = startY - CURSOR_OFFSET_Y;
  const cursorEndX = TEXT_START_X + commandWidth + 2;
  const outputLineParts: string[] = [];
  let currentY = startY + COMMAND_LINE_HEIGHT;
  const outputMaxChars = getOutputMaxChars();

  for (const outputLine of step.outputLines) {
    const wrappedLines = wrapText(outputLine, outputMaxChars);

    for (const line of wrappedLines) {
      outputLineParts.push(
        `<text x="${TEXT_START_X}" y="${currentY}" fill="${step.outputColor}" font-size="${OUTPUT_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}">${escapeXml(line)}</text>`
      );
      currentY += OUTPUT_LINE_HEIGHT;
    }
  }

  return {
    commandClip: `<clipPath id="${commandClipId}"><rect x="${TEXT_START_X}" y="${startY - COMMAND_LINE_HEIGHT}" width="0" height="${COMMAND_CLIP_HEIGHT}"><animate attributeName="width" from="0" to="${commandWidth}" begin="${step.startMs}ms" dur="${step.typingDurationMs}ms" fill="freeze"/></rect></clipPath>`,
    promptText: `<text x="${TEXT_START_X}" y="${startY}" fill="${step.promptColor}" font-size="${COMMAND_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}" textLength="${commandWidth}" lengthAdjust="spacingAndGlyphs" clip-path="url(#${commandClipId})">$ ${escapeXml(step.command)}</text>`,
    cursor: `<rect id="prompt-cursor-${index}" x="${CURSOR_START_X}" y="${cursorY}" width="${CURSOR_WIDTH}" height="${CURSOR_HEIGHT}" fill="${step.promptColor}" opacity="0"><set attributeName="opacity" to="1" begin="${step.startMs}ms" fill="freeze"/><set attributeName="opacity" to="0" begin="${step.loadingEndMs}ms" fill="freeze"/><animate attributeName="x" from="${CURSOR_START_X}" to="${cursorEndX}" begin="${step.startMs}ms" dur="${step.typingDurationMs}ms" fill="freeze"/><animate attributeName="opacity" values="1;0;1" begin="${step.startMs}ms" dur="${CURSOR_BLINK_DURATION_MS}ms" repeatCount="indefinite"/></rect>`,
    loading: `<g id="loading-ellipsis-${index}" opacity="0"><set attributeName="opacity" to="1" begin="${step.typingEndMs}ms" fill="freeze"/><set attributeName="opacity" to="0" begin="${step.loadingEndMs}ms" fill="freeze"/><circle cx="${loadingBaseX}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle><circle cx="${loadingBaseX + LOADING_DOT_GAP}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs + LOADING_DOT_STAGGER_MS}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle><circle cx="${loadingBaseX + LOADING_DOT_GAP * 2}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs + LOADING_DOT_STAGGER_MS * 2}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle></g>`,
    output: `<g id="output-group-${index}" opacity="0"><set attributeName="opacity" to="1" begin="${step.loadingEndMs}ms" fill="freeze"/><animate attributeName="opacity" from="0" to="1" begin="${step.loadingEndMs}ms" dur="${OUTPUT_REVEAL_DURATION_MS}ms" fill="freeze"/>${outputLineParts.join("")}</g>`,
    nextY: currentY + STEP_GAP
  };
}

function getHighPriorityStackItems(content: ProfileContent, labels: StackGroupLabel[], priority: StackItemPriority): Map<StackGroupLabel, string[]> {
  const highPriorityItems: Map<StackGroupLabel, string[]> = new Map();

  for (const group of content.stackGroups) {
    for (const item of group.items) {
      if (labels.includes(group.label) && item.priority === priority) {
        if (!highPriorityItems.has(group.label)) {
          highPriorityItems.set(group.label, []);
        }
        highPriorityItems.get(group.label)!.push(item.name);
      }
    }
  }

  return highPriorityItems;
}

function buildPromptSteps(content: ProfileContent): PromptStep[] {
  return [
    {
      command: "whoami --name --title --focus",
      outputLines: [
        content.name,
        content.title,
        "Full-stack product delivery + technical leadership"
      ],
      promptColor: "#5eead4",
      outputColor: "#f8fafc",
      typingDurationMs: 1180,
      loadingDurationMs: 360
    },
    {
      command: `stack --${StackFlag.BUILD} --${StackFlag.SHIP} --${StackFlag.SCALE}`,
      outputLines: Array.from(getHighPriorityStackItems(content, [StackGroupLabel.FRONTEND, StackGroupLabel.BACKEND_SECURITY, StackGroupLabel.DATA_ORCHESTRATION, StackGroupLabel.DEVOPS_CLOUD, StackGroupLabel.TESTING_OBSERVABILITY], StackItemPriority.HIGH).entries()).map(([label, items]) => `${items.join(" · ")}`),
      promptColor: "#5eead4",
      outputColor: "#cbd5e1",
      typingDurationMs: 1120,
      loadingDurationMs: 380
    },
    {
      command: "status --employment --location",
      outputLines: [
        content.status,
        content.hiringCta ?? content.location
      ],
      promptColor: "#5eead4",
      outputColor: "#86efac",
      typingDurationMs: 980,
      loadingDurationMs: 320
    }
  ];
}

function buildTimeline(steps: PromptStep[]): TimedPromptStep[] {
  let cursorMs = 0;

  return steps.map((step) => {
    const startMs = cursorMs;
    const typingEndMs = startMs + step.typingDurationMs;
    const loadingEndMs = typingEndMs + step.loadingDurationMs;
    const outputEndMs = loadingEndMs + OUTPUT_REVEAL_DURATION_MS;

    cursorMs = outputEndMs + INTER_PROMPT_DELAY_MS;

    return {
      ...step,
      startMs,
      typingEndMs,
      loadingEndMs,
      outputEndMs
    };
  });
}

export function renderTerminalHeroSvg(content: ProfileContent): string {
  const promptSteps = buildTimeline(buildPromptSteps(content));

  let currentY = TEXT_START_Y;
  const promptTextParts: string[] = [];
  const commandClipParts: string[] = [];
  const cursorParts: string[] = [];
  const loadingParts: string[] = [];
  const outputParts: string[] = [];

  for (const [index, step] of promptSteps.entries()) {
    const promptGroup = renderPromptGroup(step, index, currentY);
    commandClipParts.push(promptGroup.commandClip);
    promptTextParts.push(promptGroup.promptText);
    cursorParts.push(promptGroup.cursor);
    loadingParts.push(promptGroup.loading);
    outputParts.push(promptGroup.output);
    currentY = promptGroup.nextY;
  }

  const frameHeight = Math.max(
    SVG_MIN_HEIGHT - FRAME_Y - SVG_BOTTOM_PADDING,
    currentY + FRAME_BOTTOM_PADDING - FRAME_Y
  );
  const svgHeight = FRAME_Y + frameHeight + SVG_BOTTOM_PADDING;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${SVG_WIDTH}" height="${svgHeight}" viewBox="0 0 ${SVG_WIDTH} ${svgHeight}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(content.name)} terminal profile hero</title>
  <desc id="desc">${escapeXml(content.title)} with terminal-styled landing page hero.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="${SVG_WIDTH}" y2="${svgHeight}">
      <stop stop-color="#020617"/>
      <stop offset="1" stop-color="#111827"/>
    </linearGradient>
    <filter id="shadow" x="0" y="0" width="${SVG_WIDTH}" height="${svgHeight}">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#020617" flood-opacity="0.35"/>
    </filter>
    ${commandClipParts.join("")}
  </defs>
  <rect x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_WIDTH}" height="${frameHeight}" rx="${FRAME_RADIUS}" fill="url(#bg)" filter="url(#shadow)"/>
  <rect x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_WIDTH}" height="${HEADER_HEIGHT}" rx="${FRAME_RADIUS}" fill="#0f172a"/>
  <circle cx="52" cy="44" r="6" fill="#fb7185"/>
  <circle cx="72" cy="44" r="6" fill="#fbbf24"/>
  <circle cx="92" cy="44" r="6" fill="#34d399"/>
  <text x="128" y="49" fill="#64748b" font-size="${OUTPUT_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}">kevin@github-profile: ~</text>
  ${promptTextParts.join("")}
  ${cursorParts.join("")}
  ${loadingParts.join("")}
  ${outputParts.join("")}
</svg>`;
}
