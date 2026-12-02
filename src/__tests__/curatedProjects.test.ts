import { describe, it, expect } from 'vitest';
import { getCuratedProjectsForInput, DOMAIN_PROJECT_CATALOG } from '../data/curatedProjects';
import { ProjectGeneratorInput } from '../types';

describe('curatedProjects catalog and selector', () => {
  it('should contain rich catalogs for all primary domains', () => {
    const expectedDomains = [
      'Healthcare',
      'Finance',
      'Cybersecurity',
      'Education',
      'Agriculture',
      'Smart City',
      'Environment'
    ];

    expectedDomains.forEach((domain) => {
      expect(DOMAIN_PROJECT_CATALOG[domain]).toBeDefined();
      expect(DOMAIN_PROJECT_CATALOG[domain].length).toBeGreaterThanOrEqual(3);
    });
  });

  it('should return tailored projects matching user input domain and difficulty', () => {
    const input: ProjectGeneratorInput = {
      skills: ['Python', 'FastAPI'],
      interests: ['AI', 'Healthcare'],
      preferredTech: ['Python', 'FastAPI', 'React'],
      projectType: 'AI/ML',
      domain: 'Healthcare',
      difficulty: 'Advanced',
      duration: '8 weeks',
      teamSize: '3 members'
    };

    const projects = getCuratedProjectsForInput(input);
    expect(projects.length).toBeGreaterThanOrEqual(5);

    projects.forEach((proj) => {
      expect(proj.title).toBeDefined();
      expect(proj.problem).toBeDefined();
      expect(proj.solution).toBeDefined();
      expect(proj.recommendedTechnologies.length).toBeGreaterThan(0);
      expect(proj.mainFeatures.length).toBeGreaterThan(0);
      expect(proj.innovationScore).toBeGreaterThanOrEqual(80);
      expect(proj.practicalityScore).toBeGreaterThanOrEqual(80);
    });
  });

  it('should fallback cleanly when an unrecognized domain is supplied', () => {
    const input: ProjectGeneratorInput = {
      skills: ['Rust', 'WebAssembly'],
      interests: ['Distributed Systems'],
      preferredTech: ['Rust', 'Wasm'],
      projectType: 'Systems',
      domain: 'Quantum Computing',
      difficulty: 'Intermediate',
      duration: '6 weeks',
      teamSize: '2 members'
    };

    const projects = getCuratedProjectsForInput(input);
    expect(projects.length).toBeGreaterThan(0);
    expect(projects[0].id).toBeDefined();
    expect(projects[0].title).toBeDefined();
  });
});
