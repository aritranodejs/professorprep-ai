import { eliteTopic } from '../elite-topic'
import type { Topic } from '@/types/content'

export const dbmsEliteUpgrades: Topic[] = [
  eliteTopic({
    id: 'acid',
    title: 'ACID Properties',
    theory: `ACID is the foundation of reliable database transactions. Every RDBMS strives to guarantee these four properties:

ATOMICITY — All operations in a transaction succeed together, or all are rolled back. No partial updates. Example: bank transfer debit+credit — both happen or neither.

CONSISTENCY — Database moves from one valid state to another. All constraints (PK, FK, CHECK) remain satisfied after transaction. Application invariants preserved.

ISOLATION — Concurrent transactions execute as if sequentially. One transaction's incomplete changes invisible to others (depending on isolation level). Prevents dirty reads, lost updates.

DURABILITY — Once COMMIT, changes survive crashes. Achieved via write-ahead logging (WAL) — log flushed to disk before data.

Isolation levels (SQL standard):
• READ UNCOMMITTED — dirty reads possible
• READ COMMITTED — no dirty reads (PostgreSQL default)
• REPEATABLE READ — same row read twice gives same result
• SERIALIZABLE — full isolation, slowest`,
    summary: 'Atomicity=all-or-nothing. Consistency=valid state. Isolation=concurrent safety. Durability=survives crash.',
    definitions: [
      ['Atomicity', 'Transaction is indivisible — all operations commit or all rollback'],
      ['Consistency', 'Database integrity constraints maintained after every transaction'],
      ['Isolation', 'Concurrent transactions do not improperly interfere with each other'],
      ['Durability', 'Committed changes persist permanently even after system failure'],
    ],
    realLifeExamples: [
      'UPI payment: debit from sender and credit to receiver must both succeed — atomicity.',
      'Flight booking: seat cannot be double-booked — isolation prevents two users getting same seat.',
    ],
    codeExamples: [{
      title: 'Transaction with COMMIT and ROLLBACK',
      language: 'sql',
      code: `BEGIN TRANSACTION;
UPDATE Account SET balance = balance - 1000 WHERE id = 1;
UPDATE Account SET balance = balance + 1000 WHERE id = 2;
-- Check constraint: balance >= 0 on both accounts
-- If any step fails:
ROLLBACK;
-- If all succeed:
COMMIT;`,
      explanation: 'Atomicity ensures both updates apply together. ROLLBACK undoes everything since BEGIN.',
    }],
    interview: [
      ['Explain all four ACID properties with example.', 'Atomicity: transfer both accounts or neither. Consistency: total money unchanged. Isolation: two transfers concurrent don\'t corrupt balances. Durability: after COMMIT, power loss doesn\'t lose data — WAL on disk.', 'medium'],
      ['What is dirty read?', 'Transaction T2 reads data modified by T1 before T1 commits. If T1 rolls back, T2 read invalid data. Prevented by READ COMMITTED or higher isolation.', 'hard'],
      ['How is durability achieved?', 'Write-Ahead Log (WAL): log records written to stable storage before data pages modified. On crash, redo committed transactions from log.', 'medium'],
    ],
    viva: [
      ['Which ACID property does isolation level control?', 'Isolation — choosing READ COMMITTED vs SERIALIZABLE trades consistency for performance.'],
      ['Can NoSQL databases guarantee ACID?', 'Some (PostgreSQL-style) yes. Many NoSQL sacrifice full ACID for availability/performance (BASE model).'],
    ],
    commonMistakes: [
      'Confusing consistency (valid state) with consistency in CAP theorem (all nodes see same data).',
      'Assuming every DB uses SERIALIZABLE isolation by default — most use READ COMMITTED.',
      'Forgetting to COMMIT — transaction holds locks until timeout.',
    ],
    comparisonTable: {
      headers: ['Property', 'Guarantees', 'Failure if missing'],
      rows: [
        ['Atomicity', 'All or nothing', 'Partial updates corrupt data'],
        ['Consistency', 'Valid constraints', 'Invalid orphan records'],
        ['Isolation', 'No interference', 'Lost updates, dirty reads'],
        ['Durability', 'Survives crash', 'Committed data lost'],
      ],
    },
    mcqs: [
      ['Which property ensures all-or-nothing?', ['Isolation', 'Atomicity', 'Durability', 'Normalization'], 1, 'Atomicity = indivisible transaction unit.'],
      ['Dirty read occurs at isolation level:', ['SERIALIZABLE', 'READ UNCOMMITTED', 'REPEATABLE READ', 'None'], 1, 'READ UNCOMMITTED allows reading uncommitted data.'],
    ],
    revisionNotes: 'A=All/nothing. C=Valid state. I=Isolation levels. D=WAL+COMMIT survives crash.',
  }),

  eliteTopic({
    id: 'normalization',
    title: 'Normalization',
    theory: `Normalization is the process of organizing tables to reduce redundancy and eliminate insertion, update, and deletion anomalies.

Why normalize?
• INSERT anomaly: cannot add department without student.
• UPDATE anomaly: department name stored in 100 rows — must update all.
• DELETE anomaly: deleting last student removes department info.

Normal forms (each builds on previous):
1NF — atomic values, no repeating groups.
2NF — 1NF + no partial dependency on composite key.
3NF — 2NF + no transitive dependency.
BCNF — every determinant is a superkey.

Denormalization: intentionally adding redundancy for read performance — used in data warehouses after normalization.`,
    summary: '1NF→2NF→3NF→BCNF removes redundancy and anomalies.',
    definitions: [
      ['Normalization', 'Decomposing tables to minimize redundancy and dependency anomalies'],
      ['Partial Dependency', 'Non-key attribute depends on part of composite primary key — violates 2NF'],
      ['Transitive Dependency', 'Non-key depends on another non-key — violates 3NF'],
    ],
    codeExamples: [{
      title: 'Unnormalized → 3NF decomposition',
      language: 'sql',
      code: `-- UNNORMALIZED (problems):
-- Student(roll, name, dept_id, dept_name, course_id, course_name)

-- 3NF DECOMPOSITION:
CREATE TABLE Department (dept_id INT PRIMARY KEY, dept_name VARCHAR(50));
CREATE TABLE Course (course_id INT PRIMARY KEY, course_name VARCHAR(100));
CREATE TABLE Student (roll INT PRIMARY KEY, name VARCHAR(50), dept_id INT REFERENCES Department(dept_id));
CREATE TABLE Enrollment (roll INT, course_id INT, grade CHAR(2),
    PRIMARY KEY (roll, course_id));`,
      explanation: 'Each fact stored once. dept_name only in Department. No transitive dependency.',
    }],
    interview: [
      ['Why normalize?', 'Eliminates redundancy, prevents update/insert/delete anomalies, saves storage, ensures consistency. Trade-off: more joins at query time.', 'easy'],
      ['Explain 2NF with example.', 'Enrollment(student_id, course_id, course_name, grade). Key=(student_id, course_id). course_name depends only on course_id — partial dependency. Fix: move course_name to Course table.', 'medium'],
      ['When to denormalize?', 'Read-heavy reporting, data warehouses, when join cost exceeds redundancy cost. Never denormalize without measuring performance need.', 'hard'],
    ],
    viva: [['What anomaly if dept_name in every student row?', 'Update anomaly — changing dept name requires updating all student rows.']],
    mcqs: [['3NF eliminates:', ['Repeating groups', 'Partial dependency', 'Transitive dependency', 'All keys'], 2, '3NF removes transitive dependency.']],
    revisionNotes: '1NF=atomic. 2NF=no partial dep. 3NF=no transitive. BCNF=determinant is superkey.',
  }),

  eliteTopic({
    id: 'keys',
    title: 'Keys',
    theory: `Keys uniquely identify rows and establish relationships between tables.

Superkey: any set of attributes uniquely identifying a row. {roll}, {roll, name} both superkeys.

Candidate key: minimal superkey — no proper subset is also superkey. {roll} and {email} might both be candidate keys.

Primary key (PK): chosen candidate key. NOT NULL, unique, one per table. Clustered index often.

Alternate key: candidate key not chosen as PK. Has UNIQUE constraint.

Foreign key (FK): column referencing PK of another table. Enforces referential integrity.

Composite key: PK with multiple columns — e.g., Enrollment(student_id, course_id).

Surrogate key: artificial key (auto-increment id) with no business meaning — preferred in modern design.`,
    summary: 'PK uniquely identifies. FK references PK. Candidate=minimal superkey.',
    definitions: [
      ['Primary Key', 'Chosen unique identifier for each row — NOT NULL and unique'],
      ['Foreign Key', 'Column referencing primary key of another table'],
      ['Candidate Key', 'Minimal superkey — no redundant attributes'],
      ['Composite Key', 'Primary key consisting of two or more columns'],
    ],
    codeExamples: [{
      title: 'Primary key, foreign key, composite key',
      language: 'sql',
      code: `CREATE TABLE Department (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50) UNIQUE  -- alternate key
);
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    dept_id INT NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);
CREATE TABLE ProjectAssignment (
    emp_id INT,
    project_id INT,
    role VARCHAR(50),
    PRIMARY KEY (emp_id, project_id),  -- composite key
    FOREIGN KEY (emp_id) REFERENCES Employee(emp_id)
);`,
      explanation: 'PK on each table. FK links Employee to Department. Composite PK on junction table.',
    }],
    interview: [
      ['PK vs UNIQUE?', 'PK: one per table, NOT NULL, identifies row. UNIQUE: multiple allowed per table, one NULL typically permitted (SQL standard). PK is main identifier.', 'easy'],
      ['What is referential integrity?', 'FK value must exist in referenced PK column OR be NULL. Prevents orphan records. ON DELETE CASCADE propagates deletes.', 'medium'],
      ['Surrogate vs natural key?', 'Surrogate: auto-generated id — stable, simple. Natural: business key like email — meaningful but may change. Surrogate preferred when natural key is composite or unstable.', 'medium'],
    ],
    viva: [['Can FK reference non-PK column?', 'Yes if referenced column has UNIQUE constraint — references any candidate key.']],
    mcqs: [['How many primary keys per table?', ['0', '1', '2', 'Unlimited'], 1, 'Exactly one primary key per table.']],
    revisionNotes: 'Superkey→candidate→PK. FK=referential integrity. Composite PK for junction tables.',
  }),
]
