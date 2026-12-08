import type { Element, ElementContent } from "hast";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "@/components/ui/copy-button";

function textOf(node: ElementContent | Element): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

/** Code blocks hold ready-to-paste material (prompts, captions), so each one gets its own copy button. */
const components: Components = {
  pre({ node, children }) {
    const value = node ? textOf(node).replace(/\n$/, "") : "";
    return (
      <div className="code-block">
        <div className="code-block-bar">
          <CopyButton value={value} />
        </div>
        <pre>{children}</pre>
      </div>
    );
  },
  table({ children }) {
    return (
      <div className="table-scroll">
        <table>{children}</table>
      </div>
    );
  },
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown text-[15px] leading-relaxed text-fg">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
