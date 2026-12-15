export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

export type SelectOptionValue<TOptions extends readonly SelectOption[]> = TOptions[number]["value"];

export const corniceDecorOptions: readonly SelectOption[] = [
  { value: "none", label: "Braces" },
  { value: "knee_braces", label: "Curved knee braces" },
  { value: "brackets", label: "Brackets" },
  { value: "stepped", label: "Stepped" },
  { value: "carved_cove", label: "Carved cove" },
  { value: "beam_end_pentagon", label: "Beam ends (pointed / Gothic)" },
  { value: "beam_end_pointed", label: "Beam ends (heavy / blunt)" },
  { value: "beam_end_square", label: "Beam ends (robust square)" },
  { value: "beam_end_round", label: "Beam ends (broad and rounded)" },
] as const;

export type CorniceDecorOption = SelectOptionValue<typeof corniceDecorOptions>;

export const floorMaterialOptions: readonly SelectOption[] = [
  { value: "plaster", label: "Render 1" },
  { value: "plaster2", label: "Render 2" },
  { value: "brick", label: "Brick" },
  { value: "stone", label: "Stone" },
] as const;

export type FloorMaterialOption = SelectOptionValue<typeof floorMaterialOptions>;

export const gableMaterialOptions: readonly SelectOption[] = [
  { value: "plaster", label: "Gable colour (toolbar)" },
  { value: "plaster1", label: "Render 1" },
  { value: "plaster2", label: "Render 2" },
  { value: "brick", label: "Brick" },
  { value: "stone", label: "Stone" },
  { value: "inherit_floor", label: "Same as storey below" },
  { value: "roof", label: "Roof colour" },
] as const;

export type GableMaterialOption = SelectOptionValue<typeof gableMaterialOptions>;

export const gableShapeOptions: readonly SelectOption[] = [
  { value: "gable", label: "Gable roof" },
  { value: "half_hip", label: "Half-hipped roof" },
  { value: "jerkinhead", label: "Jerkinhead roof" },
  { value: "mansard", label: "Mansard roof" },
  { value: "stepped_gable", label: "Stepped gable" },
  { value: "baroque", label: "Baroque curve" },
] as const;

export type GableShapeOption = SelectOptionValue<typeof gableShapeOptions>;

export const pentRoofOptions: readonly SelectOption[] = [
  { value: "none", label: "No canopy" },
  { value: "full", label: "Canopy (full width)" },
  { value: "center", label: "Canopy (centre)" },
  { value: "sides", label: "Canopies (outer bays)" },
  { value: "left", label: "Canopy (left only)" },
  { value: "right", label: "Canopy (right only)" },
] as const;

export type PentRoofOption = SelectOptionValue<typeof pentRoofOptions>;

export const turretRoofOptions: readonly SelectOption[] = [
  { value: "pointed", label: "Pointed" },
  { value: "low", label: "Low pyramidal roof" },
  { value: "jerkinhead", label: "Jerkinhead roof" },
  { value: "baroque", label: "Onion dome / Baroque" },
] as const;

export type TurretRoofOption = SelectOptionValue<typeof turretRoofOptions>;

export const windowShapeOptions: readonly SelectOption[] = [
  { value: "square", label: "Rectangular" },
  { value: "round_arch", label: "Round arch" },
  { value: "pointed_arch", label: "Pointed arch" },
  { value: "segmental_arch", label: "Segmental arch" },
] as const;

export type WindowShapeOption = SelectOptionValue<typeof windowShapeOptions>;

export const windowMuntinOptions: readonly SelectOption[] = [
  { value: "cross", label: "Cross (+)" },
  { value: "mullion", label: "Central mullion (|)" },
  { value: "horizontal_bar", label: "Horizontal bar (-)" },
  { value: "t_form", label: "T pattern (T)" },
  { value: "grid", label: "Grid (#)" },
  { value: "diamonds", label: "Diamond leaded glass" },
  { value: "crown_glass", label: "Crown glass panes" },
  { value: "semicircle", label: "Semicircle (scalloped)" },
  { value: "mix", label: "Mix (historic)" },
  { value: "mix_modern", label: "Mix (modern: cross/mullion/T)" },
  { value: "none", label: "None" },
] as const;

export type WindowMuntinOption = SelectOptionValue<typeof windowMuntinOptions>;

export const windowGlassOptions: readonly SelectOption[] = [
  { value: "clear", label: "Clear (standard)" },
  { value: "historic_glass", label: "Historic glass (green tint)" },
  { value: "evening", label: "Lit (warm yellow)" },
  { value: "dark", label: "Night (dark blue)" },
] as const;

export type WindowGlassOption = SelectOptionValue<typeof windowGlassOptions>;

export const windowShutterOptions: readonly SelectOption[] = [
  { value: "none", label: "None" },
  { value: "z_brace", label: "Z-brace (traditional)" },
  { value: "louvres", label: "Louvres (southern)" },
  { value: "panels", label: "Raised panels" },
  { value: "boards", label: "Plain boards" },
] as const;

export type WindowShutterOption = SelectOptionValue<typeof windowShutterOptions>;

export const sideDormerStyleOptions: readonly SelectOption[] = [
  { value: "shed", label: "Shed dormer" },
  { value: "eyebrow", label: "Eyebrow dormer" },
  { value: "hip", label: "Hipped dormer" },
  { value: "triangle", label: "Pointed gable dormer" },
  { value: "round", label: "Round-arched dormer" },
] as const;

export type SideDormerStyleOption = SelectOptionValue<typeof sideDormerStyleOptions>;

export const archShapeOptions: readonly SelectOption[] = [
  { value: "round", label: "Round" },
  { value: "pointed", label: "Pointed" },
  { value: "basket", label: "Basket arch" },
] as const;

export type ArchShapeOption = SelectOptionValue<typeof archShapeOptions>;

export function stripRepeatedPrefix(label: string, prefix: string): string {
  return label.startsWith(prefix) ? label.slice(prefix.length).trim() : label;
}

export function renderSelectOptions(options: readonly SelectOption[], selectedValue: string): string {
  return options
    .map((option) => {
      const selected = option.value === selectedValue ? ' selected' : '';
      return `<option value="${escapeHtmlAttribute(option.value)}"${selected}>${escapeHtmlText(option.label)}</option>`;
    })
    .join('\n');
}

function escapeHtmlAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
