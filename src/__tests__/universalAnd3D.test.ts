import { describe, it, expect, vi } from 'vitest';
import { answerAnyQuestion } from '../services/universalKnowledge';
import { calculateCard3DTilt, normalizeVector3D, projectIsometric } from '../utils/math3d';
import { apiService } from '../services/api';

describe('Universal Knowledge Engine (Gemini/ChatGPT style responses)', () => {
  it('answers general algorithm queries with deep explanation and code', () => {
    const response = answerAnyQuestion('Explain Quicksort algorithm and its Big-O complexity');
    expect(response).toBeDefined();
    expect(response.reply).toContain('Quicksort');
    expect(response.reply).toContain('\\log n');
    expect(response.suggestedFollowUps.length).toBeGreaterThan(0);
  });

  it('answers infrastructure and virtualization questions (Docker vs VMs)', () => {
    const response = answerAnyQuestion('What is the difference between Docker and Virtual Machines?');
    expect(response).toBeDefined();
    expect(response.reply).toContain('Docker');
    expect(response.reply).toContain('Container');
    expect(response.suggestedFollowUps.length).toBeGreaterThan(0);
  });

  it('answers AI/ML questions (Transformers & Neural Networks)', () => {
    const response = answerAnyQuestion('Explain how Neural Networks and Transformers work');
    expect(response).toBeDefined();
    expect(response.reply.length).toBeGreaterThan(100);
    expect(response.suggestedFollowUps.length).toBeGreaterThan(0);
  });

  it('answers runtime error diagnosis with clear fix steps', () => {
    const response = answerAnyQuestion("TypeError: Cannot read properties of undefined (reading 'map') in React");
    expect(response).toBeDefined();
    expect(response.reply).toContain('Root Cause');
    expect(response.reply).toContain('Optional chaining');
  });

  it('answers general conversational questions without declining or stonewalling', () => {
    const response = answerAnyQuestion('What is recursion and can you show an example in Python?');
    expect(response).toBeDefined();
    expect(response.reply.length).toBeGreaterThan(50);
    expect(response.reply.toLowerCase()).not.toContain('i cannot answer');
  });

  it('handles universal API queries when no project context is attached', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Offline test'));
    try {
      const res = await apiService.sendMentorMessage('Explain how WebSockets work compared to HTTP');
      expect(res).toBeDefined();
      expect(res.reply).toBeDefined();
      expect(res.reply.length).toBeGreaterThan(50);
      expect(res.suggestedFollowUps.length).toBeGreaterThan(0);
    } finally {
      fetchSpy.mockRestore();
    }
  });
});

describe('3D Math Engine (Tilt, Projection, Vector)', () => {
  it('calculates bounded tilt angles for cards', () => {
    const rect = { left: 0, top: 0, width: 200, height: 200 };
    const centerTilt = calculateCard3DTilt(100, 100, rect, 15);
    expect(centerTilt.rotateX).toBeCloseTo(0, 1);
    expect(centerTilt.rotateY).toBeCloseTo(0, 1);

    // Extreme offset test (should clamp to maxTilt)
    const cornerTilt = calculateCard3DTilt(0, 0, rect, 15);
    expect(Math.abs(cornerTilt.rotateX)).toBeLessThanOrEqual(15);
    expect(Math.abs(cornerTilt.rotateY)).toBeLessThanOrEqual(15);
    expect(cornerTilt.glareOpacity).toBeGreaterThan(0);
  });

  it('projects 3D points to 2D isometric space without NaN', () => {
    const projected = projectIsometric(50, -30, 100);
    expect(Number.isFinite(projected.screenX)).toBe(true);
    expect(Number.isFinite(projected.screenY)).toBe(true);
  });

  it('normalizes 3D vector to unit length correctly', () => {
    const unit = normalizeVector3D([3, 4, 0]);
    expect(unit[0]).toBeCloseTo(0.6, 3);
    expect(unit[1]).toBeCloseTo(0.8, 3);
    expect(unit[2]).toBe(0);

    const length = Math.hypot(unit[0], unit[1], unit[2]);
    expect(length).toBeCloseTo(1, 4);
  });
});
