import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const softwareEngineeringTopics: Topic[] = [
  buildTopic('sdlc', 'SDLC',
    `Software Development Life Cycle — structured process from idea to maintenance.

Phases: Planning → Requirements Analysis → Design → Implementation (Coding) → Testing → Deployment → Maintenance.

Each phase produces deliverables: SRS, design docs, source code, test reports.`,
    'Plan, analyze, design, implement, test, deploy, maintain.',
    [['SDLC', 'Structured process for building software from conception to retirement']],
    [['SDLC phases?', 'Planning, requirements, design, coding, testing, deployment, maintenance.', 'easy']],
  [], { realLifeExamples: ['College ERP: requirements gathering → database design → coding → UAT → deployment'] }),

  buildTopic('waterfall', 'Waterfall Model',
    `Linear sequential model — each phase completes before next begins. Heavy documentation.

Suitable when requirements are fixed and well understood (government, embedded systems).

Disadvantage: working software late; changes expensive after design freeze.`,
    'Linear sequential; documentation heavy; rigid.',
    [['Waterfall Model', 'Sequential SDLC where each phase must finish before next starts']],
    [['Waterfall disadvantage?', 'Late testing, expensive changes after requirements freeze, no working software until late.', 'easy']],
  [], { codeExamples: [{ title: 'Waterfall phase flow', code: `Requirements → System Design → Detailed Design
    → Coding → Unit Test → Integration Test
    → System Test → Deployment → Maintenance
// No going back without formal change control`, explanation: 'Each arrow is a phase gate with sign-off.' }] }),

  buildTopic('agile', 'Agile Methodology',
    `Agile Manifesto values: individuals over processes, working software over documentation, customer collaboration over contracts, responding to change over following plan.

Iterative delivery in short cycles (sprints). Continuous feedback and adaptation.`,
    'Iterative; customer collaboration; embrace change.',
    [['Agile', 'Iterative incremental approach emphasizing flexibility and customer feedback']],
    [['Agile values?', 'People, working software, collaboration, responding to change over rigid plans.', 'medium']],
  [], { realLifeExamples: ['Startup releases MVP in 2-week sprints, adds features based on user feedback'] }),

  buildTopic('scrum', 'Scrum Framework',
    `Roles: Product Owner (prioritizes backlog), Scrum Master (removes impediments), Development Team (delivers increment).

Events: Sprint Planning, Daily Scrum (15 min standup), Sprint Review (demo), Sprint Retrospective (improve).

Artifacts: Product Backlog, Sprint Backlog, Increment.`,
    'PO, SM, Team; sprint events and artifacts.',
    [['Sprint', 'Time-boxed iteration typically 1-4 weeks producing shippable increment']],
    [['Scrum roles?', 'Product Owner, Scrum Master, Development Team — no traditional project manager.', 'medium']],
  [], { codeExamples: [{ title: 'Sprint cycle', code: `Sprint Planning (Day 1)
  → Select items from Product Backlog
  → Define Sprint Goal
Daily Scrum (every day, 15 min)
  → What did I do? What will I do? Blockers?
Sprint Review (last day) → Demo to stakeholders
Sprint Retrospective → What to improve?`, explanation: 'Fixed rhythm of plan, build, review, improve.' }] }),

  buildTopic('spiral', 'Spiral Model',
    `Risk-driven iterative model. Each loop: planning → risk analysis → engineering → evaluation.

Prototyping in early loops. Suitable for large, high-risk projects (aerospace, medical devices).`,
    'Risk analysis loops; prototyping.',
    [['Spiral Model', 'Iterative model with explicit risk analysis at each cycle']],
    [['When use spiral?', 'Large complex projects with significant technical or business risk.', 'medium']],
  []),

  buildTopic('v-model', 'V Model',
    `Verification and validation parallel: each development phase has corresponding test phase.

Unit test ↔ coding. Integration test ↔ detailed design. System test ↔ system design. Acceptance test ↔ requirements.`,
    'Testing mirrors each development phase.',
    [['V Model', 'SDLC model pairing development phases with testing phases']],
    [['V Model testing levels?', 'Unit, integration, system, acceptance — each maps to design level.', 'medium']],
  [], { comparisonTable: { headers: ['Development', 'Testing'], rows: [
    ['Requirements', 'Acceptance Testing'], ['System Design', 'System Testing'],
    ['Detailed Design', 'Integration Testing'], ['Coding', 'Unit Testing'],
  ] } }),

  buildTopic('testing', 'Software Testing',
    `Levels: Unit (single function), Integration (modules together), System (full app), Acceptance (user sign-off).

Types: Black box (no code knowledge), White box (code paths), Grey box.

Regression: re-test after changes. Smoke: basic sanity check. Sanity: focused area after fix.`,
    'Unit to acceptance; black/white box; regression.',
    [['Regression Testing', 'Re-running tests after code changes to catch new bugs']],
    [['Verification vs validation?', 'Verification: building product right (meet specs). Validation: building right product (meet user needs).', 'medium']],
  [], { codeExamples: [{ title: 'Unit test example (concept)', code: `// Function under test
int add(int a, int b) { return a + b; }

// Unit test
assert(add(2, 3) == 5);
assert(add(-1, 1) == 0);
assert(add(0, 0) == 0);`, explanation: 'Tests single function in isolation.' }] }),

  buildTopic('requirement-engineering', 'Requirement Engineering',
    `Elicitation: interviews, surveys, observation, prototyping.
Analysis: resolve conflicts, prioritize.
Specification: SRS document — functional and non-functional requirements.
Validation: review with stakeholders — correct and complete.

Functional: what system does. Non-functional: how well (performance, security, usability).`,
    'SRS; functional vs non-functional requirements.',
    [['SRS', 'Software Requirements Specification — formal requirements document']],
    [['Functional vs non-functional?', 'Functional: features (login, report). Non-functional: quality attributes (response < 2s, 99.9% uptime).', 'easy']],
  [], { codeExamples: [{ title: 'SRS examples', code: `Functional: "System shall allow student to register for max 8 courses"
Non-functional: "Login response time < 2 seconds under 1000 users"
Non-functional: "System available 99.5% during academic hours"`, explanation: 'Functional = behavior. Non-functional = quality constraints.' }] }),

  buildTopic('uml', 'UML Diagrams',
    `Structural: Class (attributes, methods, relationships), Object (instances), Component, Deployment.

Behavioral: Use Case (actors, goals), Sequence (message order over time), Activity (flowchart), State (state transitions).

Relationships: Association, Aggregation (hollow diamond), Composition (filled diamond), Inheritance (arrow).`,
    'Use case, class, sequence, activity diagrams.',
    [['Use Case Diagram', 'Shows actors and system functions they interact with']],
    [['Class diagram relationships?', 'Association (uses), Aggregation (weak has-a), Composition (strong has-a), Inheritance (is-a).', 'medium']],
  [], { codeExamples: [{ title: 'Class diagram (text)', code: `┌─────────────┐       ┌──────────┐
│  Student    │──────>│  Course  │
├─────────────┤  enrolls ├──────────┤
│ - roll: int │       │ - code   │
│ - name      │       │ - title  │
└─────────────┘       └──────────┘
Student "many" ── enrolls ── "many" Course`, explanation: 'Association between Student and Course entities.' }] }),

  buildTopic('project-management', 'Project Management',
    `WBS (Work Breakdown Structure): decompose project into tasks.

Gantt chart: timeline visualization. PERT: critical path analysis with optimistic/pessimistic estimates.

COCOMO: effort estimation from lines of code and project type.`,
    'WBS, Gantt, PERT, COCOMO estimation.',
    [['WBS', 'Hierarchical decomposition of project into deliverables and tasks']],
    [['COCOMO?', 'Constructive Cost Model — estimates effort and schedule from project size (KLOC).', 'hard']],
  []),

  buildTopic('risk-management', 'Risk Management',
    `Identify risks → Analyze (probability × impact) → Plan mitigation → Monitor.

Types: Technical (technology fails), Schedule (delays), Cost (over budget), Operational (deployment issues).

Mitigation: avoid, transfer (insurance), mitigate (reduce impact), accept.`,
    'Identify, analyze, mitigate, monitor risks.',
    [['Risk Management', 'Systematic process of identifying and handling project risks']],
    [['Risk types?', 'Technical, schedule, cost, operational, external (market, regulatory).', 'medium']],
  [], { realLifeExamples: ['Risk: key developer leaves → mitigation: pair programming and documentation'] }),

  buildTopic('case-tools', 'CASE Tools',
    `Computer Aided Software Engineering tools support SDLC phases.

Upper CASE: requirements, analysis, design (ER diagrams, UML tools).
Lower CASE: code generation, testing, debugging.

Modern: IDE (VS Code, IntelliJ), Git, Jenkins CI/CD, Jira project tracking.`,
    'Upper/lower CASE; IDE, version control, CI/CD.',
    [['CASE', 'Software tools automating or assisting software development activities']],
    [['Upper vs lower CASE?', 'Upper: analysis and design phases. Lower: implementation and testing phases.', 'medium']],
  [], { codeExamples: [{ title: 'CI/CD pipeline concept', code: `git push → Jenkins/GitHub Actions
  → Build (compile)
  → Unit tests
  → Integration tests
  → Deploy to staging
  → Manual/auto deploy to production`, explanation: 'Automated pipeline reduces manual release errors.' }] }),
]
