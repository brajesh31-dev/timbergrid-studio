import { describe, expect, it } from 'vitest';
import {
  normalizeCameraState,
  normalizeLegacyState,
  parseGeneratorStateJson,
  serializeGeneratorState
} from '../../src/model/generator-state';

describe('generator state compatibility', () => {
  it('normalizes old exports with missing optional fields', () => {
    const state = normalizeLegacyState({ rows: 3 as unknown as string, cols: '8', thick: undefined });

    expect(state.rows).toBe('3');
    expect(state.version).toBe('0.8.0');
    expect(state.cols).toBe('8');
    expect(state.thick).toBe('7');
    expect(state.globalDecor).toBe('0');
    expect(state.decorScheme).toBe('hist1');
    expect(state.floors).toEqual([]);
    expect(state.gables).toEqual([]);
  });

  it('keeps legacy decorative fields stable through JSON roundtrip', () => {
    const parsed = parseGeneratorStateJson('{"rows":"4","cols":"10","thick":"7","globalDecor":"35","decorScheme":"hist1"}');
    const serialized = serializeGeneratorState(parsed);

    expect(JSON.parse(serialized)).toMatchObject({
      rows: '4',
      cols: '10',
      thick: '7',
      globalDecor: '35',
      decorScheme: 'hist1'
    });
  });

  it('coerces invalid camera values to safe defaults', () => {
    expect(normalizeCameraState({ zoom: '2.5', panX: 'bad', panY: -20 })).toEqual({
      zoom: 2.5,
      panX: 0,
      panY: -20
    });
  });

  it('normalizes exported runtime fields with safe defaults', () => {
    const state = normalizeLegacyState({
      timberPreset: undefined,
      plasterColor: undefined,
      plinth: undefined,
      plinthStyle: undefined,
      hasGable: undefined,
      gableCount: undefined,
      cornice: undefined,
      dormShape: undefined,
      winStyle: undefined,
      winMuntins: undefined
    });

    expect(state).toMatchObject({
      timberPreset: 'custom',
      plasterColor: '#fdfbf7',
      plinth: true,
      plinthStyle: 'stone_straight',
      hasGable: true,
      gableCount: '1',
      cornice: 'none',
      dormShape: 'half_hip',
      winStyle: 'square',
      winMuntins: 'none'
    });
  });

  it('maps disabled decorative values to selectable fallbacks on import', () => {
    const state = normalizeLegacyState({
      cornice: 'grotesque_heads',
      floors: [
        { style: 'frame', material: 'plaster', height: '1.7', overhang: '12', decor: 'grotesque_heads', arches: '4' }
      ]
    });

    expect(state.cornice).toBe('none');
    expect(state.floors?.[0]?.decor).toBe('none');
  });

  it('preserves floor and gable state shape across legacy aliases', () => {
    const state = normalizeLegacyState({
      floors: [
        { style: undefined as unknown as string, material: 'stone', height: 1.8 as unknown as string, overhang: 22 as unknown as string }
      ],
      gables: [
        { shape: 'jerkinhead', mat: 'inherit_floor', style: 'empty', pitch: 1.4 as unknown as string, steps: 6 as unknown as string, stepHeight: 0.8 as unknown as string, tiers: 2 as unknown as string }
      ]
    });

    expect(state.floors?.[0]).toMatchObject({
      style: 'frame',
      material: 'stone',
      height: '1.8',
      overhang: '22',
      decor: 'none',
      arches: '4'
    });
    expect(state.gables?.[0]).toMatchObject({
      shape: 'jerkinhead',
      mat: 'inherit_floor',
      style: 'empty',
      pitch: '1.4',
      steps: '6',
      stepHeight: '0.8',
      tiers: '2'
    });
  });
});

describe('import validation', () => {
  it('rejects non-project envelopes and invalid floor, gable or camera structures', () => {
    for (const malformed of ['null', '[]', '"text"', '{"floors":[null]}', '{"gables":{}}', '{"cam":[]}']) {
      expect(() => parseGeneratorStateJson(malformed)).toThrow();
    }
    expect(() => parseGeneratorStateJson(JSON.stringify({floors: Array.from({length: 11}, () => ({}))}))).toThrow();
  });

  it('falls back on invalid drawing numbers without losing valid finishes or controls', () => {
    const state = parseGeneratorStateJson(JSON.stringify({
      timberColor: '#834a29',
      floors: [{ height: 'nonnumeric', overhang: '22', decorH: '900', arches: '-1' }],
      gables: [{ pitch: '1.5', steps: true, stepHeight: 'missing', tiers: {} }]
    }));
    expect(state.timberColor).toBe('#834a29');
    expect(state.floors).toMatchObject([{height: '1.7', overhang: '22', decorH: '30', arches: '4'}]);
    expect(state.gables).toMatchObject([{pitch: '1.5', steps: '5', stepHeight: '0.95', tiers: '2'}]);
  });
});
