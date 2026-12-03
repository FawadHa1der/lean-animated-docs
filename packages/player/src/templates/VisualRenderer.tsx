import React from "react";
import type { PersonaId, VisualState } from "@lad/core";
import {
  CurryHowardView,
  FunctionPipeView,
  ProofBoardView,
  TypedBoxesView
} from "./CoreTemplates.js";
import {
  InductiveTreeView,
  MentalBridgeView,
  MonadRailwayView,
  UniverseTowerView
} from "./AdvancedTemplates.js";
import {
  AdapterSocketView,
  DominoChainView,
  LockAndKeyView,
  ShapeSorterView
} from "./PlayfulTemplates.js";
import {
  DependentDialView,
  MemoryLabView,
  RewriteLensView
} from "./DeepConceptTemplates.js";

export interface VisualRendererProps {
  visual: VisualState;
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
}

export const VisualRenderer: React.FC<VisualRendererProps> = ({ visual }) => {
  switch (visual.template) {
    case "typed-boxes":
      return <TypedBoxesView visual={visual} />;
    case "function-pipe":
      return <FunctionPipeView visual={visual} />;
    case "proof-board":
      return <ProofBoardView visual={visual} />;
    case "curry-howard":
      return <CurryHowardView visual={visual} />;
    case "mental-bridge":
      return <MentalBridgeView visual={visual} />;
    case "inductive-tree":
      return <InductiveTreeView visual={visual} />;
    case "monad-railway":
      return <MonadRailwayView visual={visual} />;
    case "universe-tower":
      return <UniverseTowerView visual={visual} />;
    case "shape-sorter":
      return <ShapeSorterView visual={visual} />;
    case "lock-and-key":
      return <LockAndKeyView visual={visual} />;
    case "adapter-socket":
      return <AdapterSocketView visual={visual} />;
    case "domino-chain":
      return <DominoChainView visual={visual} />;
    case "dependent-dial":
      return <DependentDialView visual={visual} />;
    case "rewrite-lens":
      return <RewriteLensView visual={visual} />;
    case "memory-lab":
      return <MemoryLabView visual={visual} />;
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "balance-scale":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-balance-scale">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "vending-machine":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-vending-machine">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "bouncer-gate":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-bouncer-gate">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "kitchen-assembly":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-kitchen-assembly">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "real-world-ledger":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-real-world-ledger">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    // TODO(M2): replace with full illustrated SVG world in AnalogyWorldTemplates.tsx
    case "scope-curtain":
      return (
        <div className="lad-fun-wrap lad-step-anim" data-testid="lad-scope-curtain">
          <div className="lad-fun-head">
            <span className="lad-fun-kicker">{visual.title}</span>
          </div>
        </div>
      );
    default: {
      const _exhaustive: never = visual;
      return _exhaustive;
    }
  }
};
