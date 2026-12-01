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
  }
};
