import { describe, it, expect } from 'vitest';
import { normalizeBlueprint } from '../utils/normalizeBlueprint';
import { DEMO_PROJECT_BLUEPRINT, DEMO_PROJECT_IDEAS } from '../data/demoData';

describe('normalizeBlueprint utility', () => {
  it('should preserve a fully populated blueprint without losing data', () => {
    const normalized = normalizeBlueprint(DEMO_PROJECT_BLUEPRINT, DEMO_PROJECT_IDEAS[0]);
    expect(normalized).toBeDefined();
    expect(normalized.executiveSummary).toBeDefined();
    expect(normalized.problemStatement).toBe(DEMO_PROJECT_BLUEPRINT.problemStatement);
    expect(normalized.proposedSolution).toBe(DEMO_PROJECT_BLUEPRINT.proposedSolution);
    expect(normalized.recommendedTechStack.length).toBeGreaterThan(0);
    expect(normalized.userPersonas.length).toBeGreaterThan(0);
  });

  it('should gracefully provide fallback values for an empty or partial object', () => {
    const emptyObject: any = {};
    const normalized = normalizeBlueprint(emptyObject);
    expect(normalized).toBeDefined();
    expect(typeof normalized.executiveSummary).toBe('string');
    expect(normalized.executiveSummary!.length).toBeGreaterThan(0);
    expect(Array.isArray(normalized.recommendedTechStack)).toBe(true);
    expect(Array.isArray(normalized.vivaQuestions)).toBe(true);
  });

  it('should handle undefined or null input without crashing', () => {
    const normalizedFromNull = normalizeBlueprint(null);
    expect(normalizedFromNull).toBeDefined();
    expect(normalizedFromNull.projectTitle).toBeDefined();

    const normalizedFromUndefined = normalizeBlueprint(undefined);
    expect(normalizedFromUndefined).toBeDefined();
    expect(normalizedFromUndefined.projectTitle).toBeDefined();
  });
});
