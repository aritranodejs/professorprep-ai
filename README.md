# ProfessorPrep AI

Frontend-only study platform for **Assistant Professor** interviews in Computer Science (BCA, B.Sc. CS, MCA, and related programs).

> **Note:** The old `content/` folder is **not required**. All study material lives inside the app at `src/data/subjects/`.

## Quick Start

```bash
# If folder is still named 'frontend', rename it first:
bash rename-app.sh

cd professorprep-ai
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
professorprep-ai/
  src/
    data/subjects/   ← All accurate interview content (theory, definitions, examples, Q&A)
    pages/           ← Study UI pages
    components/      ← Layout, sidebar, search
```

## Subjects & Topic Coverage

| Subject | Topics | Highlights |
|---------|--------|------------|
| C Programming | 27 | Pointers, memory, structs, file I/O, preprocessor, command-line args, pattern programs |
| Java | 31 | OOP, collections, multithreading, JDBC, streams, JVM memory, design patterns |
| Python | 24 | Data types, control flow, OOP, decorators, generators, GIL, regex |
| OOP | 16 | Pillars, SOLID, UML relationships, real-life examples, whiteboard design |
| DBMS | 20 | ER model, normalization, transactions, indexing, concurrency |
| SQL | 15 | Joins, subqueries, aggregates, views, triggers, interview queries |
| Data Structures | 13 | Arrays, linked lists, stacks, queues, trees, graphs, hashing |
| Algorithms | 11 | Sorting, searching, greedy, DP, graph algorithms |
| Operating System | 11 | Processes, scheduling, memory, deadlocks, paging |
| Computer Networks | 12 | OSI/TCP-IP, routing, DNS, HTTP, security basics |
| Software Engineering | 12 | SDLC, Agile, testing, UML, requirements |
| HR Interview | 25 questions | Teaching philosophy, demo lecture, NEP/CBCS, research |
| Coding Practice | 40+ problems | Star/diamond patterns + logic + DSA (C, Java, Python) |

Each topic follows an **interview-grade structure** (elite tier on core topics):
- **Theory** — multi-paragraph explanations (not one-liners)
- **Definitions** — key terms defined clearly
- **Examples with Explanation** — code/SQL with step-by-step notes
- **Real-life Examples** — where applicable
- **Interview Q&A** — detailed panel-ready answers
- **Viva Questions** — short oral-exam answers
- **MCQs** — practice with explanations (core Java OOP, C extras, DBMS keys)
- **Common Mistakes** — what students get wrong in exams
- **Revision Notes** — quick recap at bottom

Elite-upgraded topics: Java (class/object, this/super, abstract, encapsulation, inheritance, polymorphism, interfaces), OOP pillars, C extras (tokens→function pointers), DBMS (ACID, normalization, keys).
# professorprep-ai
