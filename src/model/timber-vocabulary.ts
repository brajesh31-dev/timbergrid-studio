export const timberMemberKinds = [
  "sill",
  "top_plate",
  "post",
  "rail",
  "brace",
  "head_brace",
  "foot_brace",
  "beam_end",
] as const;

export type TimberMemberKind = (typeof timberMemberKinds)[number];

export const infillKinds = ["render", "stone", "brick", "clay"] as const;

export type InfillKind = (typeof infillKinds)[number];

export const structuralGuidelines = {
  infillIsNonStructural: true,
  boundaryMembers: ["sill", "top_plate"],
  openingMembers: ["post", "lintel", "sill_rail"],
  bracingMembers: ["brace", "head_brace", "foot_brace"],
} as const;
