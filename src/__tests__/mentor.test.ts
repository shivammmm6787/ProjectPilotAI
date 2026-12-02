import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiService } from '../services/api';
import { DEMO_PROJECT_IDEAS, DEMO_PROJECT_BLUEPRINT } from '../data/demoData';

describe('Mentor and API diagnostics', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network offline in unit test'));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should deliver structured debugging advice for common runtime errors', async () => {
    const errorQuery = "TypeError: Cannot read properties of undefined (reading 'map')";
    const response = await apiService.sendMentorMessage(
      errorQuery,
      DEMO_PROJECT_IDEAS[0],
      DEMO_PROJECT_BLUEPRINT
    );

    expect(response).toBeDefined();
    expect(response.reply).toBeDefined();
    expect(response.reply.length).toBeGreaterThan(50);
    expect(response.suggestedFollowUps.length).toBeGreaterThan(0);
  });

  it('should deliver structured viva defense guidance when prompted', async () => {
    const vivaQuery = 'What are the toughest viva defense questions for this project?';
    const response = await apiService.sendMentorMessage(
      vivaQuery,
      DEMO_PROJECT_IDEAS[0],
      DEMO_PROJECT_BLUEPRINT
    );

    expect(response).toBeDefined();
    expect(response.reply).toBeDefined();
    expect(response.reply.length).toBeGreaterThan(50);
    expect(response.suggestedFollowUps.length).toBeGreaterThan(0);
  });

  it('should generate project blueprint with all required capstone sections', async () => {
    const blueprint = await apiService.generateBlueprint(DEMO_PROJECT_IDEAS[0]);
    expect(blueprint).toBeDefined();
    expect(blueprint.projectTitle).toBeDefined();
    expect(blueprint.problemStatement).toBeDefined();
    expect(blueprint.proposedSolution).toBeDefined();
    expect(blueprint.recommendedTechStack.length).toBeGreaterThan(0);
  });

  it('should propagate API key errors instead of silently masking them', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          error: 'Your Gemini API key is invalid. Please check or update GEMINI_API_KEY in the Settings > Secrets panel.',
          errorCode: 'API_KEY_INVALID',
          keyIssue: true,
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    );

    await expect(
      apiService.sendMentorMessage('Hello', DEMO_PROJECT_IDEAS[0])
    ).rejects.toThrow(/invalid/i);
  });
});
