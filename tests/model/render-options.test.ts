import { describe, expect, it } from "vitest";
import { timberMemberKinds } from "../../src/model/timber-vocabulary";
import {
  archShapeOptions,
  corniceDecorOptions,
  floorMaterialOptions,
  gableMaterialOptions,
  gableShapeOptions,
  pentRoofOptions,
  sideDormerStyleOptions,
  stripRepeatedPrefix,
  renderSelectOptions,
  turretRoofOptions,
  windowGlassOptions,
  windowMuntinOptions,
  windowShapeOptions,
  windowShutterOptions,
} from "../../src/model/render-options";

function expectUniqueOptionValues(options: readonly { value: string }[]): void {
  const values = options.map((option) => option.value);

  expect(new Set(values).size).toBe(values.length);
}

describe("render options", () => {
  it("keeps option values unique", () => {
    expectUniqueOptionValues(corniceDecorOptions);
    expectUniqueOptionValues(floorMaterialOptions);
    expectUniqueOptionValues(gableMaterialOptions);
    expectUniqueOptionValues(gableShapeOptions);
    expectUniqueOptionValues(pentRoofOptions);
    expectUniqueOptionValues(turretRoofOptions);
    expectUniqueOptionValues(windowShapeOptions);
    expectUniqueOptionValues(windowMuntinOptions);
    expectUniqueOptionValues(windowGlassOptions);
    expectUniqueOptionValues(windowShutterOptions);
    expectUniqueOptionValues(sideDormerStyleOptions);
    expectUniqueOptionValues(archShapeOptions);
  });

  it("removes only the repeated select prefix", () => {
    expect(stripRepeatedPrefix("Eaves cornice: Carved cove", "Eaves cornice:")).toBe("Carved cove");
    expect(stripRepeatedPrefix("Carved cove", "Eaves cornice:")).toBe("Carved cove");
  });

  it("renders cornice options without disabled experimental values", () => {
    const html = renderSelectOptions(corniceDecorOptions, "carved_cove");

    expect(html).toContain('<option value="carved_cove" selected>Carved cove</option>');
    expect(html).not.toContain("grotesque_heads");
    expect(html).not.toContain("Grotesque heads");
  });

  it("keeps legacy material and roof values available", () => {
    expect(floorMaterialOptions.map((option) => option.value)).toEqual(["plaster", "plaster2", "brick", "stone"]);
    expect(gableMaterialOptions.map((option) => option.value)).toContain("inherit_floor");
    expect(gableShapeOptions.map((option) => option.value)).toContain("jerkinhead");
    expect(pentRoofOptions.map((option) => option.value)).toContain("full");
    expect(turretRoofOptions.map((option) => option.value)).toEqual(["pointed", "low", "jerkinhead", "baroque"]);
    expect(windowMuntinOptions.map((option) => option.value)).toContain("t_form");
    expect(sideDormerStyleOptions.map((option) => option.value)).toContain("eyebrow");
    expect(archShapeOptions.map((option) => option.value)).toEqual(["round", "pointed", "basket"]);
  });

  it("documents core timber member vocabulary", () => {
    expect(timberMemberKinds).toEqual(
      expect.arrayContaining(["sill", "top_plate", "post", "rail", "brace"]),
    );
  });
});
