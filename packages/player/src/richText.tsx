import React from "react";

/**
 * Renders lightweight inline markdown (`code` and **bold**, including **`bold code`**)
 * so callouts, captions, notes, and takeaways never show raw backticks.
 */
export function renderInlineRichText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*`[^`]+`\*\*|`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**`") && part.endsWith("`**")) {
      return (
        <strong key={idx}>
          <code>{part.slice(3, -3)}</code>
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
