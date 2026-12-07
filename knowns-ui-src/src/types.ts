import type { ComponentType } from "react";

export type CatId = "actions" | "forms" | "overlays" | "navigation" | "data" | "feedback" | "effects" | "text" | "agent";

export interface Variant {
  name: string;
  C: ComponentType;
  fn: string;
}

export interface Demo {
  slug: string;
  title: string;
  cat: CatId;
  /** registry item that ships the component */
  item: string;
  desc: string;
  variants: Variant[];
  /** preview height in px (min) */
  h?: number;
  /** children of the stage take the full width */
  fill?: boolean;
  /** wide card (2 columns) */
  wide?: boolean;
  /** source file of the demo, filled by the loader */
  file?: string;
  sub?: string;
}

export const v = (name: string, C: ComponentType, fn?: string): Variant => ({ name, C, fn: fn ?? C.name });
