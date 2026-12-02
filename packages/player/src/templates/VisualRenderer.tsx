import React from "react";
import type { VisualState } from "@lad/core";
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

export const VisualRenderer: React.FC<{ visual: VisualState }> = ({ visual }) => {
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
  }
};
