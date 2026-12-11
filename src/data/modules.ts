export type UnitId = 'main-idea' | 'context-clues';

export type ModuleId =
  | 'pre-assessment'
  | 'intervention-activity'
  | 'detective-academy'
  | 'time-challenge'
  | 'post-assessment'
  | 'context-clues-pre-test'
  | 'word-detective-lexicon'
  | 'context-clues-post-test';

export interface LearningModule {
  id: ModuleId;
  unitId: UnitId;
  order: string;
  title: string;
  shortTitle: string;
  stageLabel: string;
  assetPath: string;
  itemCount: number;
  estimatedMinutes: string;
  summary: string;
  focusSkill: string;
  supports: string[];
}

export interface CurriculumUnit {
  id: UnitId;
  title: string;
  subtitle: string;
}

export const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    id: 'main-idea',
    title: 'Unit 1: Main Idea Mastery',
    subtitle: 'Distinguishing central ideas from single supporting details',
  },
  {
    id: 'context-clues',
    title: 'Unit 2: Context Clues Mastery',
    subtitle: 'Decoding unfamiliar Grade 7 vocabulary from surrounding text',
  },
];

const ASSET_BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'pre-assessment',
    unitId: 'main-idea',
    order: '01',
    title: 'Main Idea Pre-Assessment',
    shortTitle: 'Pre-Assessment',
    stageLabel: 'Diagnostic Baseline',
    assetPath: `${ASSET_BASE}assets/aistudio/main_idea_pre_assessment_1_db7650f1.html`,
    itemCount: 25,
    estimatedMinutes: '15–20 min',
    summary:
      'Establish each Junior High student’s baseline comprehension across single sentences, short paragraphs, and longer multi-sentence passages with an instant diagnostic breakdown.',
    focusSkill: 'Baseline Identification across 3 Text Tiers',
    supports: ['Read-Aloud Audio', 'Clue Highlights', 'CSV & PDF Report'],
  },
  {
    id: 'intervention-activity',
    unitId: 'main-idea',
    order: '02',
    title: 'Main Idea vs. Single Detail',
    shortTitle: 'Intervention Activity',
    stageLabel: 'Targeted Practice',
    assetPath: `${ASSET_BASE}assets/aistudio/main_idea_activity_790337f9.html`,
    itemCount: 10,
    estimatedMinutes: '8–12 min',
    summary:
      'Train students to distinguish overarching main ideas from single supporting details and off-topic distractors through immediate explanatory feedback.',
    focusSkill: 'Eliminating Single-Detail Distractors',
    supports: ['Flexible Timer Modes', 'Clue Highlighting', 'Error Diagnosis'],
  },
  {
    id: 'detective-academy',
    unitId: 'main-idea',
    order: '03',
    title: 'Detective Academy Quest',
    shortTitle: 'Detective Academy',
    stageLabel: 'Guided Quest',
    assetPath: `${ASSET_BASE}assets/aistudio/main_idea_quest_detective_academy_05f95e3f.html`,
    itemCount: 18,
    estimatedMinutes: '12–15 min',
    summary:
      'Solve 18 scaffolded reading cases across three progressive difficulty levels with an interactive Clue Magnifier, streak multipliers, and a printable completion certificate.',
    focusSkill: 'Scaffolded Multi-Paragraph Extraction',
    supports: ['Clue Magnifier', 'Sound & Voice Toggle', 'Academy Certificate'],
  },
  {
    id: 'time-challenge',
    unitId: 'main-idea',
    order: '04',
    title: 'Time Challenge Edition',
    shortTitle: 'Time Challenge',
    stageLabel: 'Fluency Sprint',
    assetPath: `${ASSET_BASE}assets/aistudio/main_idea_quest_time_challenge_21c82aa5.html`,
    itemCount: 15,
    estimatedMinutes: '3–10 min',
    summary:
      'Build reading fluency and rapid comprehension under customizable 3-minute, 5-minute, 10-minute, or untimed stopwatch modes across three text tiers.',
    focusSkill: 'Timed Main Idea Fluency',
    supports: ['Custom Countdown', 'Instant Explanations', 'CSV Score Log'],
  },
  {
    id: 'post-assessment',
    unitId: 'main-idea',
    order: '05',
    title: 'Main Idea Post-Assessment',
    shortTitle: 'Post-Assessment',
    stageLabel: 'Mastery Evaluation',
    assetPath: `${ASSET_BASE}assets/aistudio/main_idea_post_assessment_1_bc8cc7ab.html`,
    itemCount: 25,
    estimatedMinutes: '15–20 min',
    summary:
      'Evaluate comprehension growth using 25 fresh scaffolded passages, comparing Independent, Instructional, and Frustration reading levels with downloadable teacher reports.',
    focusSkill: 'Final Comprehension Mastery Check',
    supports: ['25 Fresh Passages', 'Level Breakdown', 'Printable Report'],
  },
  {
    id: 'context-clues-pre-test',
    unitId: 'context-clues',
    order: '01',
    title: 'Context Clues Pre-Test',
    shortTitle: 'Context Clues Pre-Test',
    stageLabel: 'Diagnostic Baseline',
    assetPath: `${ASSET_BASE}assets/aistudio/conetext_clues_pre-test_a68b0c39.html`,
    itemCount: 25,
    estimatedMinutes: '15–20 min',
    summary:
      'Diagnose Grade 7 vocabulary inference across five clue types—Definition, Synonym, Antonym, Example, and General Logic—with instant item-by-item explanations.',
    focusSkill: '5 Context Clue Strategies Baseline',
    supports: ['25 Graded Items', 'Clue Type Labels', 'Instant Feedback'],
  },
  {
    id: 'word-detective-lexicon',
    unitId: 'context-clues',
    order: '02',
    title: 'Word Detective: Lost Lexicon',
    shortTitle: 'Word Detective Quest',
    stageLabel: 'Interactive Investigation',
    assetPath: `${ASSET_BASE}assets/aistudio/word_detective_mystery_of_the_lost_lexicon_75ed7852.html`,
    itemCount: 25,
    estimatedMinutes: '15–20 min',
    summary:
      'Investigate 5 vocabulary case files by clicking exact context clue words in each passage before selecting the definition, with optional 30s timers, hints, and a printable certificate.',
    focusSkill: 'Pinpointing Context Clue Evidence',
    supports: ['Token Highlighting', '5 Case Files', 'Printable Certificate'],
  },
  {
    id: 'context-clues-post-test',
    unitId: 'context-clues',
    order: '03',
    title: 'Context Clues Post-Test',
    shortTitle: 'Context Clues Post-Test',
    stageLabel: 'Mastery Evaluation',
    assetPath: `${ASSET_BASE}assets/aistudio/context_clues_post-test_0ed0f464.html`,
    itemCount: 25,
    estimatedMinutes: '15–20 min',
    summary:
      'Measure post-intervention mastery across 25 fresh Grade 7 items spanning Definition, Synonym, Antonym, Example, and Inference context clues.',
    focusSkill: 'Grade 7 Context Clues Mastery',
    supports: ['25 Fresh Items', 'Strategy Breakdown', 'Instant Scoring'],
  },
];

export const TOTAL_PROGRAM_ITEMS = LEARNING_MODULES.reduce(
  (sum, mod) => sum + mod.itemCount,
  0
);
