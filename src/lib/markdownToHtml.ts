import rehypeDocument from 'rehype-document';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeFormat from 'rehype-format';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/**
 * The page title is already the h1, so posts that use h1s get every heading
 * moved down a level. Code blocks become focusable so that ones wider than the
 * screen can be scrolled from the keyboard.
 */
function rehypeAccessibility() {
  return (tree: any) => {
    const headings: HastNode[] = [];

    const visit = (node: HastNode, parent?: HastNode) => {
      if (/^h[1-6]$/.test(node.tagName ?? ``)) headings.push(node);
      if (node.tagName === `code` && parent?.tagName === `pre`) {
        node.properties = { ...node.properties, tabIndex: 0 };
      }
      node.children?.forEach((child) => visit(child, node));
    };
    visit(tree as HastNode);

    if (headings.some((h) => h.tagName === `h1`)) {
      headings.forEach((h) => {
        h.tagName = `h${Math.min(Number(h.tagName?.[1]) + 1, 6)}`;
      });
    }
  };
}

export default async function markdownToHtml(markdown: string) {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeHighlight)
    .use(rehypeAccessibility)
    .use(rehypeDocument)
    .use(rehypeFormat)
    .use(rehypeStringify)
    .use(rehypeExternalLinks, {
      target: `_blank`,
      rel: [`noopener`, `nofollow`],
    })
    .process(markdown);

  return result.toString();
}
