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
import {
  BalanceScaleView,
  BouncerGateView,
  KitchenAssemblyView,
  RealWorldLedgerView,
  ScopeCurtainView,
  VendingMachineView
} from "./AnalogyWorldTemplates.js";

export interface VisualRendererProps {
  visual: VisualState;
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
}

export const VisualRenderer: React.FC<VisualRendererProps> = ({
  visual,
  persona,
  onInteract,
  reducedMotion
}) => {
  switch (visual.template) {
    case "typed-boxes":
      return (
        <TypedBoxesView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "function-pipe":
      return (
        <FunctionPipeView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "proof-board":
      return (
        <ProofBoardView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "curry-howard":
      return (
        <CurryHowardView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "mental-bridge":
      return (
        <MentalBridgeView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "inductive-tree":
      return (
        <InductiveTreeView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "monad-railway":
      return (
        <MonadRailwayView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "universe-tower":
      return (
        <UniverseTowerView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "shape-sorter":
      return (
        <ShapeSorterView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "lock-and-key":
      return (
        <LockAndKeyView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "adapter-socket":
      return (
        <AdapterSocketView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "domino-chain":
      return (
        <DominoChainView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "dependent-dial":
      return (
        <DependentDialView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "rewrite-lens":
      return (
        <RewriteLensView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "memory-lab":
      return (
        <MemoryLabView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "balance-scale":
      return (
        <BalanceScaleView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "vending-machine":
      return (
        <VendingMachineView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "bouncer-gate":
      return (
        <BouncerGateView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "kitchen-assembly":
      return (
        <KitchenAssemblyView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "real-world-ledger":
      return (
        <RealWorldLedgerView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    case "scope-curtain":
      return (
        <ScopeCurtainView
          visual={visual}
          persona={persona}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      );
    default: {
      const _exhaustive: never = visual;
      return _exhaustive;
    }
  }
};
