import React from "react";
import type { AnalogyIcon } from "@lad/core";

export interface AnalogyIconSvgProps {
  icon?: AnalogyIcon;
  className?: string;
}

function renderIconGlyph(icon: AnalogyIcon): React.ReactNode {
  switch (icon) {
    case "vending":
      return (
        <>
          <rect
            x="4.5"
            y="2.5"
            width="15"
            height="19"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <rect x="7" y="5" width="7" height="7.5" rx="1" />
          <line x1="7" y1="8.75" x2="14" y2="8.75" />
          <line x1="16.5" y1="6.5" x2="16.5" y2="9" />
          <circle cx="16.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <rect x="7" y="15.5" width="10" height="3.2" rx="1" />
        </>
      );
    case "kitchen":
      return (
        <>
          <path
            d="M4.5 13.5h15a6.5 6.5 0 0 1-15 0Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M3.5 13.5h17" />
          <path d="M8.5 20h7" />
          <path d="M9 9.5c0-1.4 1.3-1.6 1.3-3" />
          <path d="M12.5 9.5c0-1.4 1.3-1.6 1.3-3" />
          <path d="M16 9.5c0-1.4 1.3-1.6 1.3-3" />
        </>
      );
    case "scanner":
      return (
        <>
          <path
            d="M5 20V8a7 7 0 0 1 14 0v12"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <line x1="3.5" y1="20" x2="20.5" y2="20" />
          <line x1="6.5" y1="12" x2="17.5" y2="12" strokeDasharray="2 1.8" />
          <circle cx="12" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
          <path d="M9.5 16.2l1.7 1.6 3.5-3.4" />
        </>
      );
    case "parcel":
      return (
        <>
          <path
            d="M12 3l8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M4 7.2L12 11.4l8-4.2" />
          <line x1="12" y1="11.4" x2="12" y2="21" />
          <path d="M8 5.1l8 4.2" />
        </>
      );
    case "scale":
      return (
        <>
          <line x1="12" y1="4" x2="12" y2="19.5" />
          <line x1="8" y1="19.5" x2="16" y2="19.5" />
          <line x1="4.5" y1="7" x2="19.5" y2="7" />
          <path d="M6.5 7l-2.3 5.5h4.6L6.5 7Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M17.5 7l-2.3 5.5h4.6L17.5 7Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M4 12.5a2.6 2.6 0 0 0 5 0" />
          <path d="M15 12.5a2.6 2.6 0 0 0 5 0" />
        </>
      );
    case "notebook":
      return (
        <>
          <rect
            x="5.5"
            y="3"
            width="13"
            height="18"
            rx="2"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <line x1="3.5" y1="7" x2="7" y2="7" />
          <line x1="3.5" y1="12" x2="7" y2="12" />
          <line x1="3.5" y1="17" x2="7" y2="17" />
          <line x1="9.5" y1="8.5" x2="15.5" y2="8.5" />
          <line x1="9.5" y1="12" x2="15.5" y2="12" />
          <line x1="9.5" y1="15.5" x2="13.5" y2="15.5" />
          <path d="M18.5 7h2v4h-2" fill="currentColor" fillOpacity="0.24" />
        </>
      );
    case "dolls":
      return (
        <>
          <path
            d="M9.5 4.2a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M5.2 15.6c0-3.2 1.8-6.2 4.3-6.2s4.3 3 4.3 6.2c0 2.7-1.6 4.4-4.3 4.4s-4.3-1.7-4.3-4.4Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="16.8" cy="11.4" r="1.7" />
          <path d="M14.3 17.5c0-2 1-3.8 2.5-3.8s2.5 1.8 2.5 3.8c0 1.6-1 2.5-2.5 2.5s-2.5-.9-2.5-2.5Z" />
        </>
      );
    case "train":
      return (
        <>
          <rect
            x="4"
            y="7.5"
            width="14.5"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M14.5 7.5V5h3v2.5" />
          <path d="M6.5 7.5V5.5h4.5v2" />
          <line x1="18.5" y1="13" x2="20.8" y2="15.5" />
          <circle cx="8" cy="17.5" r="1.7" />
          <circle cx="15" cy="17.5" r="1.7" />
          <line x1="3" y1="19.8" x2="21" y2="19.8" />
        </>
      );
    case "lock":
      return (
        <>
          <rect
            x="5"
            y="10.5"
            width="14"
            height="10"
            rx="2.2"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
          <circle cx="12" cy="14.8" r="1.3" fill="currentColor" stroke="none" />
          <line x1="12" y1="15.8" x2="12" y2="17.8" />
        </>
      );
    case "socket":
      return (
        <>
          <rect
            x="3.5"
            y="7"
            width="6.5"
            height="10"
            rx="1.8"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <line x1="10" y1="10" x2="13.5" y2="10" />
          <line x1="10" y1="14" x2="13.5" y2="14" />
          <path
            d="M13.5 8.2h2.2a3.8 3.8 0 0 1 0 7.6h-2.2V8.2Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <line x1="19.5" y1="12" x2="21.5" y2="12" />
        </>
      );
    case "domino":
      return (
        <>
          <rect
            x="3.5"
            y="5"
            width="6.5"
            height="14"
            rx="1.4"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <line x1="4.5" y1="12" x2="9" y2="12" />
          <circle cx="6.75" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="6.75" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
          <g transform="rotate(14 16 14)">
            <rect
              x="12.8"
              y="5.2"
              width="6.4"
              height="13.8"
              rx="1.4"
              fill="currentColor"
              fillOpacity="0.14"
            />
            <line x1="13.8" y1="12.1" x2="18.2" y2="12.1" />
            <circle cx="16" cy="8.7" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="16" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
          </g>
        </>
      );
    case "toybox":
      return (
        <>
          <rect
            x="3.5"
            y="8.5"
            width="17"
            height="12"
            rx="2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M5.5 8.5l1.6-3.5h9.8l1.6 3.5" />
          <circle cx="8.5" cy="14.5" r="1.6" />
          <polygon points="15.5,12.7 17.5,16.3 13.5,16.3" />
        </>
      );
    case "lens":
      return (
        <>
          <circle
            cx="10.5"
            cy="10.5"
            r="6.2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <line x1="15.1" y1="15.1" x2="20.5" y2="20.5" strokeWidth="2.1" />
          <path d="M8.5 8.5a3 3 0 0 1 3.8-.5" />
        </>
      );
    case "curtain":
      return (
        <>
          <line x1="3" y1="4.5" x2="21" y2="4.5" strokeWidth="2" />
          <path
            d="M4.5 4.5v15c2.2-1.8 4.4-5 5-15"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M19.5 4.5v15c-2.2-1.8-4.4-5-5-15"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M12 12l.8 1.6 1.7.3-1.2 1.2.3 1.7L12 16l-1.6.8.3-1.7-1.2-1.2 1.7-.3L12 12Z" />
        </>
      );
    case "microscope":
      return (
        <>
          <path d="M9.5 4.5l3 1.8-3.8 6.5-3-1.8 3.8-6.5Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M11.6 8.2a6 6 0 0 1 4.4 9.3" />
          <line x1="5" y1="15.5" x2="12.5" y2="15.5" />
          <line x1="5" y1="19.8" x2="19" y2="19.8" />
        </>
      );
    case "quest":
      return (
        <>
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <polygon
            points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </>
      );
    default: {
      const _exhaustive: never = icon;
      return _exhaustive;
    }
  }
}

/**
 * Crisp inline vector icons for all 16 AnalogyIconSchema worlds plus a default
 * world-sparkle fallback. Uses zero `<defs>` so multiple simultaneous players
 * (e.g., Studio 4-persona compare grid) never experience SVG ID collisions.
 */
export const AnalogyIconSvg: React.FC<AnalogyIconSvgProps> = ({ icon, className }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      data-analogy-icon={icon ?? "default"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon ? (
        renderIconGlyph(icon)
      ) : (
        <>
          <circle cx="12" cy="12" r="8.2" fill="currentColor" fillOpacity="0.1" />
          <path
            d="M12 6.8l1.3 3.9 3.9 1.3-3.9 1.3-1.3 3.9-1.3-3.9-3.9-1.3 3.9-1.3 1.3-3.9Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </>
      )}
    </svg>
  );
};
