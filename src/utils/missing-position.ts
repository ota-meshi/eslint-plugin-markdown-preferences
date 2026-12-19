import type { Node } from "../language/ast-types.ts";
import type { ExtendedMarkdownSourceCode } from "../language/extended-markdown-language.ts";

type Position = NonNullable<Node["position"]>;
type MutableNode = Node & { children?: MutableNode[]; value?: unknown };

const repaired = new WeakSet<object>();

/**
 * Give a source position to every node of the AST that lacks one.
 *
 * `mdast-util-gfm-autolink-literal` rebuilds text that contains an escape
 * (e.g. `http\://example.com`) into new `text` and `link` nodes without a
 * `position`. ESLint's `SourceCode` cannot resolve a range or location for
 * them, so every rule that reads one crashes. The missing positions are
 * restored from the positioned siblings and the source text.
 */
export function repairMissingPositions(
  sourceCode: ExtendedMarkdownSourceCode,
): void {
  const root = sourceCode.ast as MutableNode;
  if (repaired.has(root)) return;
  repaired.add(root);
  repairChildren(sourceCode, root);
}

/**
 * Repair the children of the given positioned node, recursively.
 */
function repairChildren(
  sourceCode: ExtendedMarkdownSourceCode,
  parent: MutableNode,
): void {
  const children = parent.children;
  if (!children || !parent.position) return;
  let index = 0;
  while (index < children.length) {
    if (children[index].position) {
      repairChildren(sourceCode, children[index]);
      index++;
      continue;
    }
    // A run of consecutive siblings without a position.
    let end = index;
    while (end < children.length && !children[end].position) end++;
    const run = children.slice(index, end);
    const lower =
      index > 0
        ? children[index - 1].position!.end.offset!
        : parent.position.start.offset!;
    const upper =
      end < children.length
        ? children[end].position!.start.offset!
        : parent.position.end.offset!;
    assignRunPositions(sourceCode, run, lower, upper);
    for (const node of run) repairChildren(sourceCode, node);
    index = end;
  }
}

/**
 * Assign positions to a run of nodes that were built from the source text
 * between `lower` and `upper`.
 */
function assignRunPositions(
  sourceCode: ExtendedMarkdownSourceCode,
  run: MutableNode[],
  lower: number,
  upper: number,
): void {
  const text = sourceCode.text;
  const parts = run.map(getTextContent);
  for (let start = lower; start <= upper; start++) {
    const ends = consumeParts(text, parts, start, upper);
    if (!ends) continue;
    let from = start;
    run.forEach((node, i) => {
      node.position = toPosition(sourceCode, from, ends[i]);
      from = ends[i];
    });
    return;
  }
  // The text could not be matched to the source: use the whole gap.
  for (const node of run) {
    node.position = toPosition(sourceCode, lower, upper);
  }
}

/**
 * Match every part against the source, allowing backslash escapes.
 * Returns the end offset of each part, or null if they do not match.
 */
function consumeParts(
  text: string,
  parts: string[],
  start: number,
  limit: number,
): number[] | null {
  const ends: number[] = [];
  let index = start;
  for (const part of parts) {
    for (const char of part) {
      if (index < limit && text[index] === char) {
        index++;
      } else if (
        index + 1 < limit &&
        text[index] === "\\" &&
        text[index + 1] === char
      ) {
        index += 2;
      } else {
        return null;
      }
    }
    ends.push(index);
  }
  return ends;
}

/**
 * Get the plain text of the node.
 */
function getTextContent(node: MutableNode): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(getTextContent).join("");
}

/**
 * Convert offsets to a position.
 */
function toPosition(
  sourceCode: ExtendedMarkdownSourceCode,
  start: number,
  end: number,
): Position {
  const startLoc = sourceCode.getLocFromIndex(start);
  const endLoc = sourceCode.getLocFromIndex(end);
  return {
    start: { ...startLoc, offset: start },
    end: { ...endLoc, offset: end },
  };
}
