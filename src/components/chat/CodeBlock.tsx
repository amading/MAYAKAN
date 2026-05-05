import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
  language: string;
  code: string;
}

export function CodeBlock({ language, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayLang = language || "text";

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-border/60">
      {/* Header */}
      <div className="flex items-center justify-between bg-[#1e1e2e] px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          {displayLang}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-6 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3 text-green-400" />
              <span className="text-green-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              Copy
            </>
          )}
        </Button>
      </div>
      {/* Code */}
      <SyntaxHighlighter
        language={displayLang}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#13131f",
          padding: "1rem",
          fontSize: "0.8125rem",
          lineHeight: "1.6",
        }}
        showLineNumbers={code.split("\n").length > 5}
        lineNumberStyle={{ color: "#4a4a5a", minWidth: "2em" }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  );
}
