export interface ProjectGeneratorInput {
  name?: string;
  skills: string[];
  interests: string[];
  domain: string;
  preferredTech: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  projectType: string;
  teamSize: string;
  duration: string;
  notes?: string;
}

export interface ProjectIdea {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  targetUsers: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedDuration: string;
  recommendedTechnologies: string[];
  aiUsage: string;
  mainFeatures: string[];
  whyMatchesSkills: string;
  innovationScore: number; // 0 - 100
  practicalityScore: number; // 0 - 100
  domain: string;
  createdAt: string;
}

export interface UserPersona {
  name: string;
  role: string;
  painPoint: string;
  goal: string;
}

export interface ApiEndpoint {
  endpoint?: string;
  path?: string;
  method: string;
  description: string;
  requestBody?: string;
  responseBody?: string;
}

export interface DatabaseEntity {
  table: string;
  description: string;
  fields: string[];
}

export interface DatabaseColumn {
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  references?: string;
  description?: string;
}

export interface DatabaseTableSchema {
  tableName: string;
  columns: DatabaseColumn[];
}

export interface RoadmapWeek {
  week: number;
  title: string;
  tasks: string[];
  deliverable: string;
}

export interface RoadmapMilestone {
  week: string;
  phase: string;
  tasks: string[];
  deliverable?: string;
  teamAssignment?: string;
}

export interface ProjectRoadmap {
  duration: string;
  milestones: RoadmapMilestone[];
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface TechStackItem {
  category: string;
  technologies: string[];
  justification: string;
}

export interface TestingStrategyItem {
  type: string;
  description: string;
  tools: string[];
}

export interface RiskMitigationItem {
  risk: string;
  severity: string;
  mitigation: string;
}

export interface VivaQuestionItem {
  question: string;
  modelAnswer: string;
  category: string;
}

export interface TeamMemberRole {
  role: string;
  member: string;
  responsibilities: string[];
}

export interface BudgetItem {
  item: string;
  cost: string;
  freeAlternative: string;
}

export interface AIComponentSpec {
  modelArchitecture: string;
  datasetSource: string;
  preprocessingPipeline: string;
  trainingStrategy: string;
  evaluationMetrics: string[];
  inferenceDeployment: string;
}

export interface ProjectBlueprint {
  id: string;
  projectTitle: string;
  problemStatement: string;
  proposedSolution: string;
  executiveSummary?: string;
  projectObjectives?: string[];
  targetAudience?: string[];
  targetUsers?: string[];
  userPersonas: UserPersona[];
  coreFeatures?: string[];
  advancedFeatures?: string[];
  systemArchitecture?: string;
  systemArchitectureExplanation?: string;
  recommendedTechStack: TechStackItem[];
  frontendTechnologies?: string[];
  backendTechnologies?: string[];
  databaseRecommendation?: string;
  hardwareRequirements?: string[];
  softwarePrerequisites?: string[];
  databaseSchema?: DatabaseTableSchema[];
  databaseStructure?: DatabaseEntity[];
  apiEndpoints?: ApiEndpoint[];
  apiRequirements?: ApiEndpoint[];
  aiComponent?: AIComponentSpec;
  aiMlComponents?: string[];
  roadmap?: ProjectRoadmap;
  developmentRoadmap?: RoadmapWeek[];
  testingStrategy?: TestingStrategyItem[];
  risksAndMitigations?: RiskMitigationItem[];
  securityConsiderations?: string[];
  possibleChallenges?: ChallengeSolution[];
  futureImprovements?: string[];
  futureScope?: string[];
  scalabilityIdeas?: string[];
  academicRelevance?: string;
  vivaQuestions?: VivaQuestionItem[];
  teamWorkDivision?: TeamMemberRole[];
  estimatedBudget?: BudgetItem[];
  githubRepoStructure?: string;
  recommendedLibrariesAndDatasets?: Array<{ name: string; type: string; description: string }>;
  resumeDescription?: {
    bulletPoints: string[];
    shortSummary: string;
  };
  finalYearPresentationPoints?: string[];
  teamSizeRecommendation?: string;
  timelineRecommendation?: string;
}

export interface MentorMessage {
  id: string;
  role?: 'user' | 'assistant' | 'system';
  sender?: 'user' | 'assistant' | 'system';
  content?: string;
  text?: string;
  timestamp: string;
  actionType?: string;
  suggestedFollowUps?: string[];
}

export interface SavedProject {
  id: string;
  title: string;
  domain: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  dateCreated: string;
  idea: ProjectIdea;
  blueprint?: ProjectBlueprint;
  notes?: string;
}

export type ActivePage = 
  | 'landing' 
  | 'generator' 
  | 'ideas' 
  | 'blueprint' 
  | 'roadmap' 
  | 'mentor' 
  | 'saved';
