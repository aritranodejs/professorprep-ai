import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const sqlTopics: Topic[] = [
  buildTopic('ddl', 'DDL Commands',
    `DDL (Data Definition Language) defines database structure.

CREATE — create table, database, index.
ALTER — modify structure (add column, rename).
DROP — delete table/database permanently.
TRUNCATE — delete all rows fast, keeps structure (usually cannot rollback).

TRUNCATE vs DELETE: TRUNCATE is faster, resets identity, no WHERE clause.`,
    'CREATE, ALTER, DROP, TRUNCATE — structure commands.',
    [['DDL', 'Data Definition Language — defines schema']],
    [['TRUNCATE vs DELETE?', 'TRUNCATE removes all rows fast, minimal logging, usually no rollback. DELETE removes row-by-row, can use WHERE, can rollback.', 'medium'],
     ['TRUNCATE vs DROP?', 'TRUNCATE keeps table structure. DROP removes table entirely.', 'easy']],
    [],
    { codeExamples: [{ title: 'DDL examples', code: `CREATE TABLE Student (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    age INT CHECK (age >= 17)
);

ALTER TABLE Student ADD email VARCHAR(100);
ALTER TABLE Student DROP COLUMN age;

TRUNCATE TABLE Student;  -- all rows gone, structure remains
DROP TABLE Student;      -- table removed`, explanation: 'CREATE defines schema; ALTER modifies; TRUNCATE clears data; DROP removes table.' }] }),

  buildTopic('dml', 'DML Commands',
    `DML (Data Manipulation Language) works with data inside tables.

SELECT — retrieve rows.
INSERT — add new rows.
UPDATE — modify existing rows.
DELETE — remove rows.

Always use WHERE with UPDATE/DELETE unless you intend to affect all rows.`,
    'SELECT, INSERT, UPDATE, DELETE.',
    [['DML', 'Data Manipulation Language — manipulates data']],
    [['INSERT vs UPDATE?', 'INSERT adds new rows. UPDATE modifies existing rows matching WHERE.', 'easy']],
    [],
    { codeExamples: [{ title: 'DML examples', code: `INSERT INTO Student (name, email) VALUES ('Amit', 'a@college.edu');
INSERT INTO Student (name, email) VALUES ('Priya', 'p@college.edu'), ('Ravi', 'r@college.edu');

UPDATE Student SET email = 'new@college.edu' WHERE name = 'Amit';
DELETE FROM Student WHERE id = 3;

SELECT * FROM Student;`, explanation: 'INSERT adds; UPDATE changes; DELETE removes; SELECT reads.' }] }),

  buildTopic('dcl-tcl', 'DCL and TCL',
    `DCL (Data Control Language): GRANT gives permissions; REVOKE removes them.

TCL (Transaction Control Language): COMMIT saves changes; ROLLBACK undoes; SAVEPOINT creates rollback point within transaction.`,
    'GRANT/REVOKE; COMMIT/ROLLBACK/SAVEPOINT.',
    [['TCL', 'Transaction Control Language — manages transactions']],
    [['COMMIT vs ROLLBACK?', 'COMMIT makes changes permanent. ROLLBACK undoes changes since last COMMIT or SAVEPOINT.', 'easy']],
    [],
    { codeExamples: [{ title: 'TCL with SAVEPOINT', code: `BEGIN;
INSERT INTO Account VALUES (1, 5000);
SAVEPOINT sp1;
UPDATE Account SET balance = 4000 WHERE id = 1;
ROLLBACK TO sp1;  -- undo UPDATE only
COMMIT;           -- INSERT still committed`, explanation: 'SAVEPOINT allows partial rollback within a transaction.' }] }),

  buildTopic('select-where', 'SELECT and WHERE',
    `SELECT chooses columns; FROM specifies table; WHERE filters rows before display.

Operators: =, <>, <, >, <=, >=, AND, OR, NOT.
LIKE for patterns: % (any chars), _ (one char).
IN (value list), BETWEEN range, IS NULL / IS NOT NULL.`,
    'Filter rows with WHERE, LIKE, IN, BETWEEN.',
    [['WHERE', 'Filters rows based on condition']],
    [['LIKE wildcards?', '% matches any sequence of characters. _ matches exactly one character.', 'easy']],
    [],
    { codeExamples: [{ title: 'SELECT with WHERE', code: `SELECT name, marks FROM Student WHERE marks >= 60;
SELECT * FROM Student WHERE name LIKE 'A%';      -- names starting with A
SELECT * FROM Student WHERE dept IN ('CS', 'IT');
SELECT * FROM Student WHERE marks BETWEEN 50 AND 80;
SELECT * FROM Student WHERE phone IS NULL;`, explanation: 'WHERE filters before result is returned.' }] }),

  buildTopic('group-by-having', 'GROUP BY and HAVING',
    `GROUP BY groups rows with same values for aggregation: COUNT, SUM, AVG, MIN, MAX.

HAVING filters groups after aggregation (like WHERE but for groups).

Rule: every column in SELECT must be in GROUP BY or inside an aggregate function.`,
    'GROUP BY aggregates; HAVING filters groups.',
    [['HAVING', 'Filters groups after GROUP BY aggregation']],
    [['WHERE vs HAVING?', 'WHERE filters rows before grouping. HAVING filters groups after aggregation.', 'easy']],
    [],
    { codeExamples: [{ title: 'GROUP BY and HAVING', code: `SELECT dept, COUNT(*) AS total, AVG(marks) AS avg_marks
FROM Student
GROUP BY dept
HAVING AVG(marks) > 70;

-- Departments with more than 5 students
SELECT dept, COUNT(*) FROM Student GROUP BY dept HAVING COUNT(*) > 5;`, explanation: 'HAVING applies to aggregated results, not individual rows.' }] }),

  buildTopic('order-by', 'ORDER BY and DISTINCT',
    `ORDER BY sorts results ASC (default) or DESC. Multiple columns: ORDER BY dept ASC, marks DESC.

DISTINCT removes duplicate rows from result.

LIMIT (MySQL/PostgreSQL) or TOP (SQL Server) restricts row count for pagination.`,
    'Sort with ORDER BY; remove duplicates with DISTINCT.',
    [['DISTINCT', 'Returns only unique rows in result set']],
    [['ORDER BY default?', 'ASC — ascending order. Use DESC for descending.', 'easy']],
    [],
    { codeExamples: [{ title: 'ORDER BY and DISTINCT', code: `SELECT DISTINCT dept FROM Student;
SELECT name, marks FROM Student ORDER BY marks DESC;
SELECT * FROM Student ORDER BY dept ASC, marks DESC LIMIT 10;`, explanation: 'DISTINCT unique depts; ORDER BY sorts; LIMIT top 10.' }] }),

  buildTopic('joins-sql', 'SQL Joins',
    `Joins combine data from multiple tables.

INNER JOIN — only matching rows.
LEFT JOIN — all from left + matches (NULL if no match).
RIGHT JOIN — all from right.
FULL OUTER JOIN — all from both.
CROSS JOIN — every row paired with every row.
SELF JOIN — table joined with alias of itself.`,
    'All join types with ON condition.',
    [['INNER JOIN', 'Returns rows where join condition is true in both tables']],
    [['Find orphans with LEFT JOIN?', 'LEFT JOIN child ON parent.id = child.parent_id WHERE child.id IS NULL', 'medium']],
    [],
    { codeExamples: [{ title: 'Join examples', code: `SELECT s.name, c.title, e.grade
FROM Student s
INNER JOIN Enrollment e ON s.id = e.student_id
INNER JOIN Course c ON c.id = e.course_id;

-- Students with no enrollments
SELECT s.name FROM Student s
LEFT JOIN Enrollment e ON s.id = e.student_id
WHERE e.student_id IS NULL;

-- Employee and manager (self join)
SELECT e.name AS emp, m.name AS manager
FROM Employee e
LEFT JOIN Employee m ON e.manager_id = m.id;`, explanation: 'INNER for matches; LEFT for optional; SELF for hierarchy.' }] }),

  buildTopic('subqueries', 'Subqueries',
    `Subquery is SELECT nested inside another query — in WHERE, FROM, or SELECT.

Correlated subquery references outer query — runs per outer row.
EXISTS checks if subquery returns any row (often faster than IN for large sets).
IN checks membership in subquery result.`,
    'Nested queries; correlated subqueries; IN vs EXISTS.',
    [['Correlated Subquery', 'Inner query references columns from outer query']],
    [['IN vs EXISTS?', 'EXISTS stops at first match — often faster for existence checks on large tables.', 'medium']],
    [],
    { codeExamples: [{ title: 'Subquery examples', code: `-- Second highest salary
SELECT MAX(salary) FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);

-- Correlated: above department average
SELECT e.name, e.salary FROM Employee e
WHERE e.salary > (SELECT AVG(salary) FROM Employee WHERE dept = e.dept);

-- EXISTS
SELECT d.dept_name FROM Department d
WHERE EXISTS (SELECT 1 FROM Employee e WHERE e.dept_id = d.dept_id);`, explanation: 'Scalar, correlated, and EXISTS subqueries.' }] }),

  buildTopic('cte', 'CTE and Recursive CTE',
    `WITH clause defines Common Table Expression — named temporary result for readability.

Recursive CTE: anchor member (base) UNION ALL recursive member — used for hierarchies (org chart, bill of materials).`,
    'WITH clause; recursive CTE for trees.',
    [['CTE', 'Named temporary result set defined with WITH clause']],
    [['Recursive CTE use?', 'Employee-manager hierarchy, category trees, graph traversal.', 'hard']],
    [],
    { codeExamples: [{ title: 'CTE and recursive hierarchy', code: `WITH DeptAvg AS (
    SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept
)
SELECT e.name, e.salary, d.avg_sal
FROM Employee e JOIN DeptAvg d ON e.dept = d.dept;

-- Recursive: employee hierarchy
WITH RECURSIVE EmpTree AS (
    SELECT id, name, manager_id, 1 AS level FROM Employee WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.name, e.manager_id, t.level + 1
    FROM Employee e JOIN EmpTree t ON e.manager_id = t.id
)
SELECT * FROM EmpTree;`, explanation: 'CTE simplifies complex queries; recursive for org hierarchy.' }] }),

  buildTopic('views-sql', 'Views in SQL',
    `CREATE VIEW defines virtual table from query. Data computed at query time.

Materialized view stores physical result — faster reads, must refresh.

Updatable views: single table, no DISTINCT/GROUP BY/aggregate typically.`,
    'Virtual tables; materialized views.',
    [['Materialized View', 'View that stores query result physically on disk']],
    [['View vs table?', 'View has no stored data of its own — computed when queried. Table stores data physically.', 'easy']],
    [],
    { codeExamples: [{ title: 'Create and query view', code: `CREATE VIEW HighScorers AS
SELECT name, marks, dept FROM Student WHERE marks >= 90;

SELECT * FROM HighScorers WHERE dept = 'CS';

CREATE VIEW DeptSummary AS
SELECT dept, COUNT(*) AS cnt, AVG(marks) AS avg_marks
FROM Student GROUP BY dept;`, explanation: 'Views simplify repeated queries and hide complexity.' }] }),

  buildTopic('indexes-sql', 'SQL Indexes',
    `CREATE INDEX speeds up WHERE, JOIN, ORDER BY on indexed columns.

UNIQUE INDEX enforces uniqueness.
Composite index: multiple columns — column order matters (leftmost prefix rule).

Too many indexes slow writes.`,
    'CREATE INDEX; composite index column order.',
    [['Composite Index', 'Index on multiple columns — order affects usage']],
    [['Index column order?', 'Put most selective (filtering) column first. Index (dept, salary) helps WHERE dept=? but not always WHERE salary=? alone.', 'medium']],
    [],
    { codeExamples: [{ title: 'Create indexes', code: `CREATE INDEX idx_student_dept ON Student(dept);
CREATE UNIQUE INDEX idx_student_email ON Student(email);
CREATE INDEX idx_dept_marks ON Student(dept, marks);

EXPLAIN SELECT * FROM Student WHERE dept = 'CS' AND marks > 80;`, explanation: 'Composite index (dept, marks) helps both columns together.' }] }),

  buildTopic('window-functions', 'Window Functions',
    `Window functions compute over a set of rows related to current row without collapsing groups.

OVER (PARTITION BY col ORDER BY col)

ROW_NUMBER — unique rank.
RANK — ties get same rank, gaps after.
DENSE_RANK — ties same rank, no gaps.
LEAD/LAG — next/previous row value.
SUM/AVG OVER — running total or moving average.`,
    'OVER(PARTITION BY ORDER BY); ROW_NUMBER, RANK, DENSE_RANK.',
    [['Window Function', 'Calculates across related rows without GROUP BY collapse']],
    [['RANK vs DENSE_RANK?', 'RANK leaves gaps after ties (1,2,2,4). DENSE_RANK has no gaps (1,2,2,3).', 'medium']],
    [],
    { codeExamples: [{ title: 'Window function examples', code: `SELECT name, dept, salary,
    RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dept_rank,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS overall_rank
FROM Employee;

SELECT name, salary,
    SUM(salary) OVER (PARTITION BY dept) AS dept_total,
  salary * 100.0 / SUM(salary) OVER (PARTITION BY dept) AS pct_of_dept
FROM Employee;`, explanation: 'PARTITION BY dept computes rank within each department.' }] }),

  buildTopic('stored-procedures-sql', 'Stored Procedures in SQL',
    `CREATE PROCEDURE stores reusable SQL logic with parameters.

IN — input parameter.
OUT — output parameter.
INOUT — both.

Called with CALL procedure_name(args).`,
    'CREATE PROCEDURE with IN/OUT parameters.',
    [['Stored Procedure', 'SQL code block stored in database server']],
    [['SP vs function?', 'Procedure may return multiple result sets; function must return single value. Syntax varies by DB.', 'medium']],
    [],
    { codeExamples: [{ title: 'Stored procedure', code: `DELIMITER //
CREATE PROCEDURE GetTopStudents(IN min_marks INT)
BEGIN
    SELECT name, marks FROM Student
    WHERE marks >= min_marks
    ORDER BY marks DESC;
END //
DELIMITER ;

CALL GetTopStudents(85);`, explanation: 'Parameter min_marks filters results dynamically.' }] }),

  buildTopic('triggers-sql', 'Triggers in SQL',
    `Trigger fires automatically BEFORE or AFTER INSERT, UPDATE, DELETE.

NEW — new row values (INSERT/UPDATE).
OLD — old row values (UPDATE/DELETE).

BEFORE can modify NEW values; AFTER used for audit logs.`,
    'BEFORE/AFTER triggers; NEW and OLD.',
    [['Trigger', 'SQL block auto-executed on table event']],
    [['BEFORE vs AFTER trigger?', 'BEFORE runs before row change — can modify NEW. AFTER runs after — good for logging.', 'medium']],
    [],
    { codeExamples: [{ title: 'Audit trigger', code: `CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF OLD.salary <> NEW.salary THEN
        INSERT INTO SalaryAudit(emp_id, old_sal, new_sal, changed_at)
        VALUES (NEW.id, OLD.salary, NEW.salary, NOW());
    END IF;
END;`, explanation: 'Logs every salary change to audit table.' }] }),

  buildTopic('interview-queries', '50+ Interview SQL Queries',
    `Essential patterns for faculty and industry interviews:

Second/nth highest salary, department top earner, duplicate removal, running total, employees above dept average, manager hierarchy, cumulative sum, gap-nth record.

Master these patterns — they appear repeatedly in viva and written tests.`,
    'Top interview SQL patterns with solutions.',
    [['Top-N Pattern', 'RANK() OVER or correlated subquery with LIMIT']],
    [['Second highest salary?', 'SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp);', 'easy'],
     ['Department-wise top salary?', 'RANK() OVER (PARTITION BY dept ORDER BY salary DESC) = 1', 'medium'],
     ['Delete duplicates keeping one?', 'DELETE WHERE id NOT IN (SELECT MIN(id) FROM t GROUP BY email)', 'medium'],
     ['Nth highest salary?', 'Use DENSE_RANK or LIMIT OFFSET on ordered subquery.', 'medium']],
    [],
    { codeExamples: [
      { title: 'Second highest salary', code: `SELECT MAX(salary) AS second_highest
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);`, explanation: 'Classic subquery pattern.' },
      { title: 'Employees above department average', code: `SELECT e.name, e.salary, e.dept
FROM Employee e
WHERE e.salary > (
    SELECT AVG(salary) FROM Employee WHERE dept = e.dept
);`, explanation: 'Correlated subquery compares to dept average.' },
      { title: 'Delete duplicate emails keep lowest id', code: `DELETE FROM Student
WHERE id NOT IN (
    SELECT MIN(id) FROM Student GROUP BY email
);`, explanation: 'Keeps one row per email.' },
      { title: 'Running total with window function', code: `SELECT order_date, amount,
    SUM(amount) OVER (ORDER BY order_date) AS running_total
FROM Orders;`, explanation: 'Cumulative sum without GROUP BY.' },
      { title: 'Department top 3 salaries', code: `SELECT * FROM (
    SELECT name, dept, salary,
        DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
    FROM Employee
) t WHERE rnk <= 3;`, explanation: 'Top-N per group using DENSE_RANK.' },
    ] }),
]
