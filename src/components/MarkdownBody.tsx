import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

export function MarkdownBody({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose-peat", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: () => null, // title is rendered separately by the page
          h2: ({ children }) => (
            <h2 className="mt-10 border-b-2 border-dotted border-ink/40 pb-2 font-display text-2xl font-bold text-ink">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 font-display text-lg font-bold text-ink">{children}</h3>
          ),
          p: ({ children }) => (
            <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-2">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-[15px] leading-relaxed text-ink-2">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mt-4 list-decimal space-y-2 pl-5 font-body text-[15px] leading-relaxed text-ink-2">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="marker:text-ink-3">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
          em: ({ children }) => <em className="font-serif italic">{children}</em>,
          blockquote: ({ children }) => (
            <blockquote className="mt-4 border-l-4 border-yellow bg-paper-2 py-2 pl-4 font-serif text-lg italic text-ink-2">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => {
            const external = href?.startsWith("http");
            return (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="squiggle-underline font-medium text-ink hover:text-red"
              >
                {children}
                {external ? <span aria-hidden> ↗</span> : null}
              </a>
            );
          },
          table: ({ children }) => (
            <div className="mt-4 overflow-x-auto rounded-lg border-2 border-ink">
              <table className="w-full border-collapse font-body text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b-2 border-ink bg-paper-3 px-3 py-2 text-left font-mono text-xs uppercase tracking-wide">
              {children}
            </th>
          ),
          td: ({ children }) => <td className="border-b border-ink/20 px-3 py-2 align-top">{children}</td>,
          code: ({ children }) => (
            <code className="rounded bg-paper-3 px-1.5 py-0.5 font-mono text-[13px]">{children}</code>
          ),
          hr: () => <hr className="my-8 border-t-2 border-dotted border-ink/30" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
