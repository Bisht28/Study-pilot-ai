"use client";

import { useEffect, useRef } from "react";
import DOMPurify from "dompurify";
import { formatScienceText } from "@/utils/scienceText";

/** Shows AI answers with formulas typeset by MathJax and chemical formulas written properly. */
interface ScientificRendererProps {
  content: string;
  className?: string;
}

// MathJax is loaded globally in layout.tsx
// Type declaration matches the existing global declaration

export default function ScientificRenderer({
  content,
  className = "",
}: ScientificRendererProps) {
  const ref = useRef<HTMLDivElement>(null);

  /** MathJax async render (same logic ChatGPT uses under the hood) */
  const renderMath = async (el: HTMLElement) => {
    if (!window.MathJax) return;
    try {
      if (window.MathJax.typesetClear) {
        window.MathJax.typesetClear([el]);
      }
      await window.MathJax.typesetPromise([el]);
    } catch (err) {
      console.warn("MathJax render error:", err);
    }
  };

  /** Sanitise first: the content comes from the AI and from uploaded files. */
  const process = (input: string): string => {
    if (!input) return "";
    return formatScienceText(DOMPurify.sanitize(input, {
      ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'code', 'pre', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'a', 'hr', 'div', 'span', 'sub', 'sup'],
      ALLOWED_ATTR: ['href', 'class', 'style']
    }));
  };

  /** Effect: process + render */
  useEffect(() => {
    if (!ref.current) return;

    const processed = process(content);
    
    // Set innerHTML with processed content
    ref.current.innerHTML = processed;

    // Render math (deferred, just like ChatGPT)
    const timeout = setTimeout(() => {
      if (ref.current) {
        renderMath(ref.current);
      }
    }, 50);

    return () => clearTimeout(timeout);
  }, [content]);

  return (
    <div
      ref={ref}
      className={`prose prose-neutral dark:prose-invert max-w-none ${className}`}
      style={{ 
        overflowWrap: "break-word", 
        lineHeight: 1.6,
        wordBreak: "break-word"
      }}
    />
  );
}
