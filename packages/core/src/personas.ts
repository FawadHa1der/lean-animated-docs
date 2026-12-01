import type { PersonaId } from "./schema.js";

export interface PersonaMeta {
  id: PersonaId;
  label: string;
  shortLabel: string;
  tagline: string;
  backgroundHint: string;
}

export const PERSONAS: readonly PersonaMeta[] = [
  {
    id: "beginner",
    label: "New to Programming",
    shortLabel: "Beginner",
    tagline: "Everyday physical analogies — zero jargon assumed",
    backgroundHint: "Boxes, conveyor belts, checklists, and LEGO blueprints"
  },
  {
    id: "oop",
    label: "OOP Developer",
    shortLabel: "OOP Dev",
    tagline: "Translated from Java, C#, TypeScript, and Python",
    backgroundHint: "Classes, interfaces, generics, Optional/Promise, contracts"
  },
  {
    id: "fp",
    label: "Functional Programmer",
    shortLabel: "Functional",
    tagline: "Compared with Haskell, OCaml, Scala, and Rust",
    backgroundHint: "Strict eval, typeclasses, currying, GADTs to dependent types"
  },
  {
    id: "prover",
    label: "Other Theorem Prover",
    shortLabel: "Prover",
    tagline: "Compared with Coq/Rocq, Agda, and Isabelle/HOL",
    backgroundHint: "CIC/DTT, Prop erasure, universes, quotients, tactic mode"
  }
] as const;

export const PERSONA_MAP: Record<PersonaId, PersonaMeta> = Object.fromEntries(
  PERSONAS.map((p) => [p.id, p])
) as Record<PersonaId, PersonaMeta>;
