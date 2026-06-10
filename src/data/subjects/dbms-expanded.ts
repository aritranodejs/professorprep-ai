import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const dbmsTopics: Topic[] = [
  buildTopic('dbms-rdbms', 'DBMS and RDBMS',
    `A Database Management System (DBMS) is software that stores, retrieves, and manages data securely with concurrency control, backup, and integrity rules.

An RDBMS (Relational DBMS) stores data in tables (relations) with rows and columns. It uses SQL for queries and enforces ACID properties. Examples: PostgreSQL, MySQL, Oracle.

NoSQL DBMS (MongoDB, Redis) use documents, key-value, or graphs — flexible schema but different consistency models.`,
    'DBMS manages data; RDBMS uses tables, SQL, and ACID.',
    [['DBMS', 'Software that creates, manages, and controls access to databases'],
     ['RDBMS', 'DBMS based on relational model with tables, keys, and SQL']],
    [['Difference between DBMS and RDBMS?', 'RDBMS follows Codd\'s relational model: data in tables, primary/foreign keys, SQL, ACID. All RDBMS are DBMS. MongoDB is DBMS but not RDBMS.', 'easy'],
     ['Give examples of RDBMS and NoSQL.', 'RDBMS: MySQL, PostgreSQL, Oracle. NoSQL: MongoDB (document), Redis (key-value), Neo4j (graph).', 'easy']],
    [['What is a database?', 'Organized collection of related data stored persistently and managed by DBMS.']],
    { realLifeExamples: ['College ERP: student, course, marks tables linked by keys', 'Bank: account and transaction tables with ACID transfers'],
      codeExamples: [{ title: 'Simple relational schema', code: `CREATE TABLE Student (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    dept VARCHAR(50)
);
CREATE TABLE Course (
    course_id INT PRIMARY KEY,
    title VARCHAR(100)
);`, explanation: 'Tables with primary keys are the building blocks of an RDBMS.' }] }),

  buildTopic('er-model', 'ER Model',
    `The Entity-Relationship (ER) model is a high-level design tool. An Entity is a real-world object (Student, Course). Attributes describe entities (name, roll). Relationships connect entities with cardinality: 1:1, 1:N, or M:N.

Weak entities depend on another entity for identification (partial key). ER diagrams convert to relational tables: entities become tables, M:N relationships become junction tables.`,
    'Entities, attributes, relationships, cardinality, ER-to-table conversion.',
    [['Entity', 'Real-world object about which data is stored'],
     ['Relationship', 'Association between two or more entities'],
     ['Cardinality', '1:1, 1:N, or M:N — how many instances participate']],
    [['How to convert M:N relationship to tables?', 'Create junction table with foreign keys from both entities as composite primary key. Example: Student_Course(StudentID, CourseID).', 'medium'],
     ['What is a weak entity?', 'Entity that cannot be uniquely identified by its own attributes alone — needs parent entity key. Example: Dependent needs Employee.', 'medium']],
    [['Draw ER for library system.', 'Entities: Book, Member, Loan. Loan links Member and Book with issue_date, return_date.']],
    { codeExamples: [{ title: 'M:N → junction table', code: `-- ER: Student M:N Course
CREATE TABLE Student (id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE Course (id INT PRIMARY KEY, title VARCHAR(50));
CREATE TABLE Enrollment (
    student_id INT REFERENCES Student(id),
    course_id INT REFERENCES Course(id),
    grade CHAR(2),
    PRIMARY KEY (student_id, course_id)
);`, explanation: 'M:N relationships always become a separate table with both FKs.' }] }),

  buildTopic('normalization', 'Normalization',
    `Normalization removes redundancy and update/insert/delete anomalies by decomposing tables into well-structured forms.

1NF: atomic values, no repeating groups.
2NF: 1NF + no partial dependency on composite key.
3NF: 2NF + no transitive dependency.
BCNF: every determinant is a superkey.

Higher normal forms reduce redundancy but may increase joins.`,
    '1NF → 2NF → 3NF → BCNF removes anomalies.',
    [['Normalization', 'Process of organizing tables to minimize redundancy'],
     ['Anomaly', 'Update, insert, or delete anomaly caused by redundancy']],
    [['Why normalize?', 'Prevents data inconsistency, saves storage, avoids update anomalies when same fact stored in multiple rows.', 'easy'],
     ['Can over-normalization hurt?', 'Yes — too many small tables increase join cost. Sometimes denormalize for read performance.', 'medium']],
    [],
    { comparisonTable: { headers: ['Form', 'Rule'], rows: [['1NF', 'Atomic values'], ['2NF', 'No partial dependency'], ['3NF', 'No transitive dependency'], ['BCNF', 'Determinant is superkey']] } }),

  buildTopic('1nf', 'First Normal Form (1NF)',
    `A table is in 1NF when every column contains atomic (indivisible) values and there are no repeating groups. Each row must be unique.

Violation example: a Student table with Phone1, Phone2 columns (repeating group). Fix: create separate Phone(student_id, phone_number) table.`,
    'Atomic values; no repeating groups; unique rows.',
    [['1NF', 'Each column holds a single atomic value; no repeating groups']],
    [['1NF violation example?', 'Student(roll, name, hobby1, hobby2) — hobbies should be separate rows in Hobby table or comma-separated (not 1NF).', 'easy']],
    [['Is comma-separated list in one column 1NF?', 'No — violates atomicity.']],
    { codeExamples: [{ title: 'Before and after 1NF', code: `-- NOT 1NF (repeating phones)
-- Student(roll, name, phone1, phone2)

-- 1NF fix
CREATE TABLE Student (roll INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE Phone (roll INT REFERENCES Student(roll), phone VARCHAR(15));`, explanation: 'Split repeating attributes into a separate table.' }] }),

  buildTopic('2nf', 'Second Normal Form (2NF)',
    `2NF = 1NF + every non-key attribute fully depends on the entire primary key (no partial dependency).

Partial dependency: non-key attribute depends on only part of a composite primary key.

Example: Enrollment(StudentID, CourseID, CourseName) — CourseName depends only on CourseID, not the full key. Fix: move CourseName to Course table.`,
    'No partial dependency on composite primary key.',
    [['Partial Dependency', 'Non-key attribute depends on part of composite primary key']],
    [['2NF example violation?', '(StudentID, CourseID, CourseName, Grade) — CourseName depends only on CourseID. Decompose into Course and Enrollment.', 'medium']],
    [],
    { codeExamples: [{ title: 'Decompose to 2NF', code: `-- Violation: CourseName in enrollment
-- Enrollment(student_id, course_id, course_name, grade)

CREATE TABLE Course (course_id INT PRIMARY KEY, course_name VARCHAR(100));
CREATE TABLE Enrollment (
    student_id INT, course_id INT, grade INT,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (course_id) REFERENCES Course(course_id)
);`, explanation: 'CourseName moves to Course where course_id is the full key.' }] }),

  buildTopic('3nf', 'Third Normal Form (3NF)',
    `3NF = 2NF + no transitive dependency. A non-key attribute must not depend on another non-key attribute.

Example: Employee(EmpID, DeptID, DeptName) — DeptName transitively depends on EmpID via DeptID. Fix: separate Department(DeptID, DeptName) table.`,
    'No transitive dependency; non-keys depend only on primary key.',
    [['Transitive Dependency', 'Non-key attribute depends on another non-key attribute']],
    [['3NF example?', 'Emp(EmpID, DeptID, DeptName) — DeptName → DeptID. Split Department table.', 'medium']],
    [],
    { codeExamples: [{ title: 'Decompose to 3NF', code: `CREATE TABLE Department (dept_id INT PRIMARY KEY, dept_name VARCHAR(50));
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50),
    dept_id INT REFERENCES Department(dept_id)
);`, explanation: 'DeptName is stored once in Department, not repeated per employee.' }] }),

  buildTopic('bcnf', 'BCNF',
    `Boyce-Codd Normal Form: every determinant (attribute that determines others) must be a superkey. Stricter than 3NF.

A table can be in 3NF but not BCNF when a non-key attribute determines part of a key (rare in practice). Decompose further to achieve BCNF.`,
    'Every determinant must be a superkey.',
    [['BCNF', 'Stricter than 3NF — every functional determinant is a superkey']],
    [['3NF but not BCNF example?', 'When determinant is not a superkey but determines a prime attribute — decompose the table.', 'hard']],
    []),

  buildTopic('transactions', 'Transactions',
    `A transaction is a logical unit of work — a sequence of SQL operations that must complete entirely or not at all.

BEGIN starts a transaction; COMMIT makes changes permanent; ROLLBACK undoes changes.

Bank transfer: debit one account, credit another — both must succeed or both fail.`,
    'Atomic unit of work; COMMIT or ROLLBACK.',
    [['Transaction', 'Indivisible sequence of database operations treated as one unit']],
    [['Why are transactions needed?', 'Ensure consistency when multiple related operations must succeed together — e.g., money transfer.', 'easy']],
    [],
    { codeExamples: [{ title: 'Bank transfer transaction', code: `BEGIN;
UPDATE Account SET balance = balance - 1000 WHERE id = 1;
UPDATE Account SET balance = balance + 1000 WHERE id = 2;
-- If any step fails:
ROLLBACK;
-- If all succeed:
COMMIT;`, explanation: 'Both updates succeed together or neither is applied.' }],
      realLifeExamples: ['ATM withdrawal: check balance, deduct, dispense cash — all or nothing'] }),

  buildTopic('acid', 'ACID Properties',
    `ACID guarantees reliable transactions:

Atomicity — all or nothing (rollback on failure).
Consistency — database moves from one valid state to another (constraints hold).
Isolation — concurrent transactions do not interfere (isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable).
Durability — committed data survives crashes (write-ahead log).`,
    'Atomicity, Consistency, Isolation, Durability.',
    [['Atomicity', 'All operations in transaction succeed or all are rolled back'],
     ['Isolation', 'Concurrent transactions execute as if sequentially']],
    [['What is a dirty read?', 'Reading uncommitted data from another transaction that may still rollback.', 'hard'],
     ['Explain durability.', 'Once COMMIT, changes persist even after power failure — achieved via WAL and disk flush.', 'medium']],
    [],
    { comparisonTable: { headers: ['Property', 'Meaning', 'Example'], rows: [
      ['Atomicity', 'All or nothing', 'Transfer both debit and credit'],
      ['Consistency', 'Valid state', 'Balance never negative if constraint set'],
      ['Isolation', 'No interference', 'Two users booking last seat'],
      ['Durability', 'Survives crash', 'Committed data on disk after COMMIT'],
    ] } }),

  buildTopic('keys', 'Keys',
    `Superkey: set of attributes that uniquely identifies a row.
Candidate key: minimal superkey.
Primary key: chosen candidate key (NOT NULL, unique).
Alternate key: other candidate keys.
Foreign key: references primary key of another table — enforces referential integrity.
Composite key: primary key with multiple columns.`,
    'PK, FK, candidate, alternate, composite keys.',
    [['Primary Key', 'Unique identifier for each row; NOT NULL'],
     ['Foreign Key', 'Column referencing primary key of another table']],
    [['PK vs UNIQUE?', 'PK: one per table, NOT NULL, clustered index often. UNIQUE: multiple allowed, one NULL typically.', 'easy'],
     ['What is referential integrity?', 'FK value must exist in referenced table or be NULL — prevents orphan records.', 'medium']],
    [],
    { codeExamples: [{ title: 'Primary and foreign keys', code: `CREATE TABLE Department (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50) UNIQUE
);
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50),
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);`, explanation: 'dept_id in Employee must match an existing Department or be NULL.' }] }),

  buildTopic('views', 'Views',
    `A view is a virtual table defined by a SQL query — no physical data storage (unless materialized).

Uses: hide sensitive columns, simplify complex joins, present custom data to users.

CREATE VIEW name AS SELECT ...
Updatable views have restrictions (single table, no aggregate, etc.).`,
    'Virtual table from query; security and simplification.',
    [['View', 'Virtual table based on result of SQL query']],
    [['Why use views?', 'Security (hide salary column), simplify repeated complex joins, logical data independence.', 'medium']],
    [],
    { codeExamples: [{ title: 'Create and use a view', code: `CREATE VIEW EmpPublic AS
SELECT emp_id, name, dept_id FROM Employee;

SELECT * FROM EmpPublic WHERE dept_id = 10;
-- Salary column hidden from this view`, explanation: 'View exposes only selected columns.' }] }),

  buildTopic('indexing', 'Indexes',
    `An index speeds up SELECT queries by avoiding full table scans. B+ tree is the most common structure.

Clustered index: determines physical row order (one per table).
Non-clustered index: separate structure pointing to rows.

Trade-off: faster reads, slower INSERT/UPDATE/DELETE and extra storage.`,
    'B+ tree; clustered vs non-clustered; read vs write trade-off.',
    [['Index', 'Data structure that speeds up data retrieval'],
     ['Clustered Index', 'Index where leaf nodes contain actual data rows in sorted order']],
    [['When NOT to index?', 'Small tables, columns with low cardinality (gender), tables with heavy writes.', 'medium']],
    [],
    { codeExamples: [{ title: 'Create indexes', code: `CREATE INDEX idx_emp_dept ON Employee(dept_id);
CREATE UNIQUE INDEX idx_emp_email ON Employee(email);
-- Query using index:
SELECT * FROM Employee WHERE dept_id = 5;`, explanation: 'Index on dept_id speeds up WHERE dept_id = 5.' }] }),

  buildTopic('triggers', 'Triggers',
    `A trigger is a stored procedure automatically executed on INSERT, UPDATE, or DELETE (BEFORE or AFTER).

Uses: audit logging, validation, cascading updates, maintaining derived data.

Example: log every salary change to an audit table.`,
    'Auto-execute on DML; BEFORE/AFTER; auditing.',
    [['Trigger', 'Procedure automatically fired when specified table event occurs']],
    [['Trigger vs stored procedure?', 'Trigger is event-driven and automatic. Stored procedure is called explicitly with CALL.', 'medium']],
    [],
    { codeExamples: [{ title: 'Audit trigger (concept)', code: `CREATE TRIGGER salary_audit
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    INSERT INTO SalaryLog(emp_id, old_sal, new_sal, changed_at)
    VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
END;`, explanation: 'Every salary update is logged automatically.' }] }),

  buildTopic('stored-procedures', 'Stored Procedures',
    `Stored procedures are precompiled SQL logic stored in the database. Called with CALL procedure_name(params).

Benefits: reduced network traffic, plan caching, security (grant execute not table access), business logic centralization.

Parameters: IN (input), OUT (output), INOUT.`,
    'Precompiled SQL; CALL to execute; IN/OUT parameters.',
    [['Stored Procedure', 'Prepared SQL code stored and executed on the database server']],
    [['Advantages of stored procedures?', 'Performance (compiled plan), security, reduced network round trips, centralized business rules.', 'medium']],
    [],
    { codeExamples: [{ title: 'Simple stored procedure', code: `CREATE PROCEDURE GetEmployeesByDept(IN dept INT)
BEGIN
    SELECT * FROM Employee WHERE dept_id = dept;
END;

CALL GetEmployeesByDept(10);`, explanation: 'Client sends one CALL instead of raw SQL each time.' }] }),

  buildTopic('joins-dbms', 'Joins',
    `Joins combine rows from two or more tables based on related columns.

INNER JOIN: only matching rows.
LEFT JOIN: all left rows + matches from right (NULL if no match).
RIGHT JOIN: all right rows.
FULL OUTER JOIN: all rows from both.
CROSS JOIN: Cartesian product.
SELF JOIN: table joined with itself.`,
    'INNER, LEFT, RIGHT, FULL, CROSS, SELF joins.',
    [['INNER JOIN', 'Returns rows where join condition matches in both tables']],
    [['LEFT JOIN use case?', 'Find all students and their courses — include students with no enrollment (course columns NULL).', 'easy']],
    [],
    { codeExamples: [{ title: 'INNER and LEFT JOIN', code: `SELECT e.name, d.dept_name
FROM Employee e
INNER JOIN Department d ON e.dept_id = d.dept_id;

SELECT d.dept_name, COUNT(e.emp_id) AS emp_count
FROM Department d
LEFT JOIN Employee e ON d.dept_id = e.dept_id
GROUP BY d.dept_name;`, explanation: 'LEFT JOIN includes departments with zero employees.' }] }),

  buildTopic('concurrency', 'Concurrency Control',
    `Multiple users access the database simultaneously. Concurrency control prevents lost updates, dirty reads, and inconsistent states.

Techniques: locking (pessimistic), timestamps, optimistic concurrency (version check on update).

Isolation levels balance consistency vs performance.`,
    'Locking, timestamps, optimistic concurrency.',
    [['Concurrency Control', 'Mechanisms ensuring correct results with simultaneous access']],
    [['What is lost update problem?', 'Two transactions read same value, both update, one update overwrites the other.', 'medium']],
    [],
    { codeExamples: [{ title: 'Optimistic locking pattern', code: `-- Table has version column
UPDATE Account
SET balance = 900, version = version + 1
WHERE id = 1 AND version = 5;
-- If 0 rows updated, another transaction changed version — retry`, explanation: 'Version check detects concurrent modification.' }] }),

  buildTopic('locking', 'Locking',
    `Shared (S) lock: for read — multiple transactions can hold S-lock on same data.
Exclusive (X) lock: for write — only one X-lock allowed.

Two-phase locking (2PL): growing phase (acquire locks), shrinking phase (release locks) — ensures serializability.

Granularity: row-level, page-level, table-level.`,
    'S-lock read, X-lock write; two-phase locking.',
    [['Shared Lock', 'Allows concurrent reads; blocks writes'],
     ['Exclusive Lock', 'Allows no other locks on the same data']],
    [['Mutex vs semaphore in OS vs DB locks?', 'DB uses S/X locks on data items. Mutex is binary lock with ownership.', 'medium']],
    []),

  buildTopic('deadlocks', 'Deadlocks',
    `Deadlock: circular wait — T1 holds A waits B, T2 holds B waits A.

Coffman conditions (all must hold): mutual exclusion, hold and wait, no preemption, circular wait.

Detection: wait-for graph cycle. Recovery: choose victim, rollback.
Prevention: lock ordering, timeout.`,
    'Circular wait; Coffman conditions; detect and recover.',
    [['Deadlock', 'Situation where transactions wait for each other in a cycle']],
    [['Four deadlock conditions?', 'Mutual exclusion, hold and wait, no preemption, circular wait.', 'medium']],
    [],
    { realLifeExamples: ['Two trains waiting for each other on single-track section — neither can move'] }),

  buildTopic('recovery', 'Recovery',
    `After crash, DBMS recovers using logs.

Write-Ahead Logging (WAL): log record written to disk before data page change.

UNDO: rollback uncommitted transactions.
REDO: replay committed transactions not yet on disk.
Checkpoint: reduces recovery time by marking consistent point.`,
    'WAL, undo/redo logs, checkpoint.',
    [['WAL', 'Log must be written to stable storage before data modification']],
    [['Purpose of checkpoint?', 'Flushes dirty pages and marks log position — shorter recovery scan.', 'medium']],
    []),

  buildTopic('distributed-db', 'Distributed Database',
    `Data spread across multiple sites connected by network. Goals: transparency, replication, fragmentation.

Replication: master-slave (read scaling), master-master (write both).
CAP theorem: Consistency, Availability, Partition tolerance — pick two under network partition.

Two-phase commit (2PC) coordinates distributed transactions.`,
    'Multi-site data; replication; CAP theorem.',
    [['CAP Theorem', 'Under partition, choose consistency or availability'],
     ['Fragmentation', 'Splitting table horizontally or vertically across sites']],
    [['Replication types?', 'Synchronous (strong consistency, slower) vs asynchronous (eventual consistency, faster).', 'hard']],
    [],
    { realLifeExamples: ['Global bank: account data replicated across regions for disaster recovery'] }),
]
