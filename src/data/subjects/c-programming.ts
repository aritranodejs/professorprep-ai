import type { Subject } from '@/types/content'
import { topic } from '../helpers'
import { cProgrammingExtraTopics } from './c-programming-expanded-extra'

export const cProgramming: Subject = {
  id: 'c-programming',
  title: 'C Programming',
  icon: 'terminal',
  color: '#2563eb',
  introduction: 'C is a procedural, general-purpose programming language developed by Dennis Ritchie at Bell Labs (1972). It is the foundation of modern operating systems, compilers, and embedded systems. For Assistant Professor interviews, expect deep questions on pointers, memory management, and low-level concepts.',
  topics: [
    topic('history', 'History of C', `C evolved from B language (Ken Thompson) and BCPL. Dennis Ritchie developed C between 1969-1973 at Bell Labs for rewriting the UNIX operating system. ANSI standardized C in 1989 (C89/C90), followed by C99, C11, and C17/C18. C combines high-level constructs with low-level memory access through pointers, making it ideal for system programming, compilers, and embedded development.`, 'C was created by Dennis Ritchie at Bell Labs to rewrite UNIX. Standardized as ANSI C in 1989.', {
      definitions: [
        { term: 'C Language', definition: 'A general-purpose procedural programming language developed by Dennis Ritchie at Bell Labs for the UNIX operating system' },
        { term: 'ANSI C', definition: 'The 1989 American National Standards Institute standard for C, also known as C89 or C90' },
        { term: 'BCPL', definition: 'Basic Combined Programming Language — ancestor of B and C, developed by Martin Richards' },
      ],
      realLifeExamples: [
        'Linux kernel, Windows kernel, and macOS XNU kernel are written primarily in C.',
        'SQLite database engine, Python interpreter (CPython), and Git are written in C.',
        'Embedded systems in cars, medical devices, and IoT sensors commonly use C.',
      ],
      interviewQuestions: [
        { question: 'Who developed C and why was it created?', answer: 'Dennis Ritchie developed C at Bell Labs (1972). It was created to port and rewrite the UNIX operating system on the PDP-11, providing a higher-level alternative to assembly while retaining hardware access through pointers.', difficulty: 'easy' },
        { question: 'What are the major C standards?', answer: 'K&R C (1978), ANSI C/C89 (1989), C99 (added // comments, inline, variable-length arrays, bool), C11 (atomics, threads), and C17/C18 (bug fixes). Interview panels often ask differences between C89 and C99.', difficulty: 'medium' },
        { question: 'Why is C still relevant today?', answer: 'C remains the lingua franca of systems programming. Linux kernel, Windows kernel components, embedded firmware, databases (SQLite, Redis), interpreters (CPython, Lua), and compilers are written in C. It teaches memory management fundamentals essential for CS education.', difficulty: 'medium' },
      ],
    }),
    topic('variables-data-types', 'Variables and Data Types', `C has fundamental data types: char (1 byte), int (typically 4 bytes), float (4 bytes), double (8 bytes), void (no type). Modifiers: short, long, signed, unsigned.

Variables must be declared before use with type: int age = 25;. Constants: const int MAX = 100; or #define MAX 100.

sizeof() operator returns bytes. printf format specifiers: %d int, %f float, %lf double, %c char, %s string, %p pointer, %u unsigned.

Type conversion: implicit (promotion) and explicit casting (type)value.`, 'C types: char, int, float, double. Variables declared with type. const for constants.', {
      definitions: [
        { term: 'Variable', definition: 'Named memory location storing a value of specific data type that can change during program execution' },
        { term: 'Data Type', definition: 'Classification determining size, range, and operations applicable to a variable' },
        { term: 'Identifier', definition: 'Name given to variables, functions, or other user-defined items — must start with letter or underscore' },
        { term: 'Literal', definition: 'Fixed value in source code — e.g., 42 (int), 3.14 (float), \'A\' (char), "hello" (string)' },
      ],
      codeExamples: [{ title: 'Data types and sizeof', code: `#include <stdio.h>
int main(void) {
    int a = 10;
    float b = 3.14f;
    char c = 'X';
    printf("int: %zu bytes\\n", sizeof(a));    /* typically 4 */
    printf("float: %zu bytes\\n", sizeof(b));  /* typically 4 */
    printf("char: %zu bytes\\n", sizeof(c));   /* 1 */
    return 0;
}`, explanation: 'sizeof returns size in bytes. Use %zu for size_t in printf.' }],
      interviewQuestions: [
        { question: 'What is the difference between signed and unsigned int?', answer: 'Signed int: stores positive and negative values using two\'s complement. Range approximately -2³¹ to 2³¹-1 (for 4-byte int). Unsigned int: stores only non-negative values, range 0 to 2³²-1. Same size but different interpretation of bits. Use unsigned for bit manipulation, sizes, and when negative values impossible.', difficulty: 'easy' },
        { question: 'Difference between #define and const?', answer: '#define MAX 100: preprocessor text replacement before compilation, no type checking, no scope, no memory allocated. const int MAX = 100: typed constant variable, scope rules apply, memory may be allocated, type-safe. Modern C prefers const for type safety. #define useful for conditional compilation (#ifdef) and macros with parameters.', difficulty: 'medium' },
        { question: 'What is type casting? Give example.', answer: 'Converting one data type to another. Implicit: int i = 3; float f = i; (int promoted to float). Explicit: float f = 9.7; int i = (int)f; (truncates to 9). Pointer casting: int *p; char *c = (char*)p;. Dangerous casts can cause data loss or undefined behavior — casting between incompatible pointer types is risky.', difficulty: 'easy' },
      ],
      vivaQuestions: [
        { question: 'What is the range of char?', answer: 'Implementation-defined. Signed char: typically -128 to 127. Unsigned char: 0 to 255. C standard leaves char signed or unsigned as implementation-defined.' },
      ],
      revisionNotes: 'Types: char(1), int(4), float(4), double(8). const=typed constant. #define=macro. sizeof=bytes. %d %f %c %s format specifiers.',
    }),
    topic('operators-loops', 'Operators and Loops', `Operators: Arithmetic (+,-,*,/,%,), Relational (==,!=,<,>,<=,>=), Logical (&&,||,!), Bitwise (&,|,^,~,<<,>>), Assignment (=,+=,-=), Increment/Decrement (++,--), Ternary (?:), sizeof, comma.

Decision: if-else, switch-case (fall-through without break).

Loops: for (init; condition; update), while (condition), do-while (executes at least once). break exits loop; continue skips to next iteration.`, 'Operators: arithmetic, relational, logical, bitwise. Control: if, switch, for, while, do-while.', {
      definitions: [
        { term: 'Modulus Operator (%)', definition: 'Returns remainder of integer division — e.g., 10 % 3 = 1' },
        { term: 'Short-circuit Evaluation', definition: 'Logical && and || stop evaluating once result is determined — prevents unnecessary evaluation and errors' },
        { term: 'Infinite Loop', definition: 'Loop whose condition never becomes false — while(1) or for(;;) — stopped by break or external interruption' },
      ],
      codeExamples: [{ title: 'for loop and break', code: `for (int i = 0; i < 10; i++) {
    if (i == 5) break;      /* exit loop */
    if (i % 2 == 0) continue; /* skip even */
    printf("%d ", i);       /* prints 1 3 */
}`, explanation: 'break exits loop entirely. continue skips rest of iteration body.' }],
      interviewQuestions: [
        { question: 'Difference between while and do-while?', answer: 'while: condition checked BEFORE body — may never execute. do-while: body executed FIRST, condition checked after — executes at least once. Use do-while for menu-driven programs where you want at least one execution: do { show_menu(); } while(choice != 0);', difficulty: 'easy' },
        { question: 'What is fall-through in switch?', answer: 'Without break, execution continues into next case. switch(n) { case 1: doA(); case 2: doB(); } — if n=1, both doA and doB execute. Usually unintended — always use break unless intentional fall-through. default handles unmatched values.', difficulty: 'medium' },
        { question: 'Difference between ++i and i++?', answer: '++i (pre-increment): increment first, then use value. i++ (post-increment): use current value, then increment. In standalone statement i++; both same. In expression: a = ++i; assigns incremented value. a = i++; assigns original value, i incremented after. Can matter in complex expressions — avoid in exam/interview code.', difficulty: 'easy' },
      ],
      vivaQuestions: [
        { question: 'What is the difference between = and ==?', answer: '= is assignment operator. == is equality comparison. if(x=5) assigns 5 to x (always true if non-zero). if(x==5) compares x with 5. Common bug: using = instead of == in conditions.' },
      ],
      revisionNotes: 'Pre-increment ++i before use. Post-increment i++ after use. switch needs break. do-while runs at least once.',
    }),
    topic('strings', 'Strings in C', `C has no built-in string type. Strings are character arrays ending with null character \'\\0\' (ASCII 0).

Declaration: char str[] = "Hello"; or char str[6] = {\'H\',\'e\',\'l\',\'l\',\'o\',\'\\0\'};

<string.h> functions: strlen(), strcpy(), strcat(), strcmp(), strncpy(), strncat(). Always ensure destination buffer is large enough — strcpy is unsafe (use strncpy).

String I/O: scanf("%s"), gets() (deprecated — buffer overflow), fgets() (safe, keeps newline).`, 'C strings are char arrays ending with null character \\0. Use string.h functions.', {
      definitions: [
        { term: 'String', definition: 'In C, a one-dimensional array of characters terminated by null character \\0' },
        { term: 'Null Character', definition: 'Character \\0 (ASCII 0) marking end of string — not the same as character \'0\' (ASCII 48)' },
        { term: 'Buffer Overflow', definition: 'Writing beyond allocated array bounds — strcpy without length check is common cause' },
      ],
      codeExamples: [{ title: 'String operations', code: `#include <string.h>
char src[] = "Hello";
char dest[20];
strcpy(dest, src);          /* copy */
strcat(dest, " World");     /* append */
printf("%s, length=%zu\\n", dest, strlen(dest));
/* Output: Hello World, length=11 */`, explanation: 'strcpy copies including \\0. strcat appends. strlen counts characters before \\0.' }],
      interviewQuestions: [
        { question: 'Why must strings end with \\0?', answer: 'C string functions (strlen, strcpy, printf %s) read characters until encountering \\0. Without null terminator, functions read past array into adjacent memory — undefined behavior, security vulnerability. "Hello" literal automatically adds \\0. char arr[5] = {\'H\',\'e\',\'l\',\'l\',\'o\'}; is NOT a valid string — missing \\0.', difficulty: 'easy' },
        { question: 'Difference between strcpy and strncpy?', answer: 'strcpy(dest, src): copies until \\0, no bounds checking — buffer overflow if dest too small. strncpy(dest, src, n): copies at most n characters, pads with \\0 if src shorter. Safer but does not guarantee \\0 termination if src >= n chars. Modern alternative: snprintf or strlcpy (BSD). Never use gets() — use fgets().', difficulty: 'medium' },
      ],
      vivaQuestions: [
        { question: 'Can you modify string literal?', answer: 'char *s = "hello"; — pointing to read-only memory in most implementations. s[0]=\'H\'; causes undefined behavior/crash. char s[] = "hello"; — array copy in writable memory, modification allowed.' },
      ],
      revisionNotes: 'Strings end with \\0. "text" adds \\0 automatically. Use fgets not gets. strncpy safer than strcpy.',
    }),
    topic('structure', 'Structure of a C Program', `A C program consists of: (1) Documentation section (comments), (2) Preprocessor directives (#include, #define), (3) Global declarations (variables, functions), (4) main() function — program entry point, (5) User-defined functions. Execution always begins at main(). Each statement ends with a semicolon. Blocks are enclosed in curly braces {}.`, 'C programs have preprocessor directives, declarations, main(), and functions. Execution starts at main().', {
      definitions: [
        { term: 'Preprocessor', definition: 'Program that processes source code before compilation — handles #include, #define, #ifdef directives' },
        { term: 'Header File', definition: 'File with .h extension containing function declarations and macros included via #include' },
        { term: 'main()', definition: 'Special function — mandatory entry point where program execution begins' },
      ],
      codeExamples: [{ title: 'Basic C Program Structure', code: `#include <stdio.h>   /* Preprocessor directive */

int globalVar = 10;   /* Global declaration */

int main(void) {      /* Entry point */
    printf("Hello, World!\\n");
    return 0;         /* 0 indicates success */
}`, explanation: 'Every C program must have exactly one main(). return 0 signals successful execution to the OS.' }],
      interviewQuestions: [
        { question: 'What is the entry point of a C program?', answer: 'main() is the entry point. The operating system calls main() after program loading. The signature can be int main(void) or int main(int argc, char *argv[]) for command-line programs. C99 requires an explicit return type; main should return int.', difficulty: 'easy' },
        { question: 'What is the role of #include?', answer: '#include is a preprocessor directive that textually inserts header file contents before compilation. #include <stdio.h> searches system directories; #include "myfile.h" searches current directory first. It enables access to library functions like printf.', difficulty: 'easy' },
        { question: 'Can a C program run without main()?', answer: 'In hosted environments (normal applications), main() is required per the C standard. In freestanding environments (kernels, embedded bootloaders), implementation-defined entry points may exist. For standard C programs, main() is mandatory.', difficulty: 'medium' },
      ],
    }),
    topic('pointers', 'Pointers', `A pointer is a variable that stores the memory address of another variable. Declared as type *ptr. The address-of operator (&) returns a variable's address; the dereference operator (*) accesses the value at an address. Pointers enable dynamic memory, arrays, strings, functions, and data structures. Pointer type matters: int* and char* have different arithmetic behavior. Uninitialized pointers cause undefined behavior.`, 'Pointers store addresses. & gets address, * dereferences. Essential for dynamic memory and data structures.', {
      definitions: [
        { term: 'Pointer', definition: 'A variable holding a memory address of another object' },
        { term: 'Dereference', definition: 'Accessing the value stored at the address held by a pointer using *' },
        { term: 'Null Pointer', definition: 'A pointer that does not point to any valid object; typically NULL or nullptr equivalent (0)' },
      ],
      codeExamples: [{ title: 'Pointer Basics', code: `int x = 42;
int *p = &x;    /* p holds address of x */
printf("%d\\n", *p);  /* prints 42 */
*p = 100;       /* modifies x through pointer */
printf("%d\\n", x);   /* prints 100 */`, explanation: 'p stores the address of x. Dereferencing p reads or writes the value at that address.' }],
      interviewQuestions: [
        { question: 'What is a pointer and why is it used?', answer: 'A pointer stores a memory address. Uses: (1) dynamic memory allocation, (2) efficient array/string passing (avoid copying), (3) implementing data structures (linked lists, trees), (4) call by reference, (5) function pointers for callbacks. Pointers provide direct memory access, which is C\'s key strength.', difficulty: 'easy' },
        { question: 'Difference between *p and &p?', answer: '*p dereferences pointer p — accesses the value at the address stored in p. &p takes the address of pointer p itself (pointer to pointer). If int x=5, int *p=&x: *p is 5, &p is address of variable p (type int**).', difficulty: 'medium' },
        { question: 'What is a dangling pointer?', answer: 'A pointer that references memory that has been freed or gone out of scope. Accessing it causes undefined behavior. Example: returning address of local variable from function. Prevent by setting pointers to NULL after free(), not returning local addresses, and using clear ownership rules.', difficulty: 'hard' },
      ],
      vivaQuestions: [
        { question: 'What is the size of a pointer?', answer: 'On 32-bit systems: 4 bytes. On 64-bit systems: 8 bytes. Size depends on architecture, not on the type it points to. sizeof(int*) == sizeof(char*) on the same machine.' },
        { question: 'What is void pointer?', answer: 'void* is a generic pointer that can point to any type. Cannot be dereferenced without casting. Used in malloc(), memcpy(), and generic functions. Must be cast to appropriate type before use.' },
      ],
      commonMistakes: ['Dereferencing uninitialized pointers', 'Not setting pointer to NULL after free()', 'Returning address of local variable', 'Confusing array name with pointer (similar but not identical)'],
      revisionNotes: 'Pointer: stores address. & = address-of. * = dereference. NULL after free. Never return local variable address.',
    }),
    topic('unions-enums', 'Unions, Enums, and typedef', `union: all members share same memory — size equals largest member. Only one member active at a time. Used for memory-efficient variant types.

enum: named integer constants. enum Color { RED, GREEN, BLUE }; — RED=0, GREEN=1 by default.

typedef: creates alias for existing type. typedef unsigned long ulong; typedef struct Node Node; — simplifies declarations.`, 'union shares memory; enum names constants; typedef creates type alias.', {
      definitions: [
        { term: 'union', definition: 'User-defined type where all members share the same memory location — size equals largest member' },
        { term: 'enum', definition: 'User-defined type of named integer constants — improves code readability' },
        { term: 'typedef', definition: 'Keyword creating alias for existing data type — does not create new type' },
      ],
      codeExamples: [{ title: 'union and enum', code: `union Data {
    int i;
    float f;
    char str[20];
};  /* size = 20 bytes */

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN };
enum Day today = WED;  /* value = 2 */

typedef unsigned int uint;
uint count = 100;`, explanation: 'union members overlap in memory. enum assigns sequential integers from 0. typedef is compile-time alias.' }],
      interviewQuestions: [
        { question: 'Difference between struct and union?', answer: 'struct: each member has separate memory, size = sum of members (+ padding). All members accessible simultaneously. union: all members share same memory address, size = largest member. Writing to one member overwrites others. union used when only one variant needed at a time — saves memory. Example: network packet with different interpretations of same bytes.', difficulty: 'medium' },
        { question: 'What is typedef used for?', answer: 'Creates alias for readability and portability: typedef unsigned long size_t;. With struct: typedef struct Node { int data; struct Node *next; } Node; — then use Node *p instead of struct Node *p. Does not create new type — compiler treats as same type. Common in embedded and systems programming.', difficulty: 'easy' },
      ],
      vivaQuestions: [
        { question: 'What is the size of union with int and char?', answer: 'Size of largest member (typically 4 bytes for int on 32/64-bit systems), not sum of members.' },
      ],
      revisionNotes: 'struct=separate memory. union=shared memory, largest member size. enum=0,1,2... typedef=alias.',
    }),
    topic('dynamic-memory', 'Dynamic Memory Allocation', `C provides malloc(), calloc(), realloc(), and free() from <stdlib.h> for heap memory management. malloc(size) allocates uninitialized bytes. calloc(n, size) allocates and zero-initializes. realloc(ptr, newsize) resizes allocation. free(ptr) releases memory. Always check for NULL return. Every malloc must have matching free to prevent memory leaks.`, 'Heap allocation: malloc, calloc, realloc, free. Always free allocated memory.', {
      definitions: [
        { term: 'Stack', definition: 'Memory for local variables and function calls — automatic allocation/deallocation, limited size' },
        { term: 'Heap', definition: 'Memory for dynamic allocation — manual management via malloc/free, larger but slower' },
        { term: 'Memory Leak', definition: 'Allocated heap memory never freed — program consumes increasing memory over time' },
      ],
      realLifeExamples: [
        'Dynamic array when size unknown at compile time: int *arr = malloc(n * sizeof(int)).',
        'Linked list nodes always allocated on heap via malloc.',
        'Valgrind tool detects memory leaks in C programs during development.',
      ],
      codeExamples: [{ title: 'Dynamic Array', code: `int n = 5;
int *arr = (int*)malloc(n * sizeof(int));
if (arr == NULL) { /* handle error */ }
for (int i = 0; i < n; i++) arr[i] = i * 2;
free(arr);
arr = NULL;`, explanation: 'Always multiply by sizeof for portability. Check NULL. Free and nullify after use.' }],
      interviewQuestions: [
        { question: 'Difference between malloc and calloc?', answer: 'malloc(size) allocates a single block of uninitialized memory. calloc(n, size) allocates n blocks of size bytes each, initialized to zero. calloc is safer when zero-initialization is needed. Both return void* and must be cast. calloc checks for overflow in n*size on modern implementations.', difficulty: 'medium' },
        { question: 'What is memory leak and how to prevent it?', answer: 'Memory leak occurs when allocated heap memory is not freed and the pointer to it is lost. Causes program to consume increasing memory. Prevent by: matching every malloc with free(), using tools like Valgrind, setting pointers to NULL after free, and following clear ownership conventions.', difficulty: 'medium' },
        { question: 'What does realloc do?', answer: 'realloc(ptr, new_size) resizes previously allocated memory block. May move data to new location and return new pointer. If fails, returns NULL and original block remains. Usage pattern: void *tmp = realloc(ptr, newsize); if(tmp) ptr = tmp; Never pass ptr directly to realloc as failure loses original pointer.', difficulty: 'hard' },
      ],
      comparisonTable: { headers: ['Function', 'Initializes', 'Arguments', 'Returns'], rows: [
        ['malloc', 'No', 'size in bytes', 'void* or NULL'],
        ['calloc', 'Yes (zero)', 'count, element size', 'void* or NULL'],
        ['realloc', 'Preserves data', 'ptr, new size', 'void* or NULL'],
        ['free', 'N/A', 'ptr', 'void'],
      ]},
      revisionNotes: 'malloc=uninit, calloc=zero-init, realloc=resize, free=release. Always check NULL. Match alloc with free.',
    }),
    topic('arrays', 'Arrays', `An array is a contiguous collection of elements of the same type. Declared as type name[size]. Index starts at 0. Array name decays to pointer to first element in most contexts. Size must be constant in standard C (VLA in C99). Multi-dimensional arrays are stored row-major. sizeof(arr)/sizeof(arr[0]) gives element count for static arrays.`, 'Arrays store contiguous elements. Index from 0. Name decays to pointer.', {
      codeExamples: [{ title: 'Array Operations', code: `int arr[5] = {1, 2, 3, 4, 5};
int *p = arr;       /* arr decays to &arr[0] */
printf("%d\\n", *(p + 2));  /* prints 3 */
int matrix[2][3] = {{1,2,3},{4,5,6}};`, explanation: 'Array indexing arr[i] is equivalent to *(arr+i). 2D arrays stored row by row in memory.' }],
      interviewQuestions: [
        { question: 'What is array decay?', answer: 'In most expressions, array name converts (decays) to pointer to its first element. Exception: sizeof(array), &array, and array initialization. This is why arrays are passed to functions as pointers and size information is lost — function receives pointer, not array.', difficulty: 'medium' },
        { question: 'How are 2D arrays stored in memory?', answer: 'Row-major order: elements of first row, then second row, etc. arr[i][j] is at offset i*cols+j from base. For int m[2][3], m[1][2] is 5th element (0-indexed: 4th). This affects pointer arithmetic and cache performance.', difficulty: 'medium' },
        { question: 'Can array size be variable in C?', answer: 'C89 requires constant size. C99 introduced Variable Length Arrays (VLAs): int n=10; int arr[n]; — size determined at runtime on stack. VLAs are optional in C11 (can be omitted). Not available in C++.', difficulty: 'medium' },
      ],
    }),
    topic('functions', 'Functions', `Functions modularize code. Consist of return type, name, parameters, and body. C passes arguments by value (copy). To modify originals, pass pointers. Function prototype declares function before use. static functions are limited to file scope. Recursion is supported when function calls itself with base case.`, 'Functions modularize code. C uses pass-by-value; use pointers for modification.', {
      interviewQuestions: [
        { question: 'Explain call by value vs call by reference in C.', answer: 'C only has call by value — a copy of the argument is passed. To simulate call by reference, pass pointer to variable: void swap(int *a, int *b). Arrays automatically decay to pointers when passed. C does not have true call by reference like C++ references.', difficulty: 'easy' },
        { question: 'What is function prototype and why needed?', answer: 'Prototype declares function name, return type, and parameters before definition. Compiler needs it for type checking. Without prototype, compiler assumes int return and int parameters (legacy). Modern practice: declare in header files, define in .c files.', difficulty: 'easy' },
        { question: 'What is a static function?', answer: 'static before function limits visibility to current translation unit (.c file). Prevents name collision with same-named functions in other files. Internal linkage. Used for helper functions not meant to be exported.', difficulty: 'medium' },
      ],
    }),
    topic('recursion', 'Recursion', `Recursion is when a function calls itself. Requires base case (termination) and recursive case (progress toward base). Uses call stack — each call creates new stack frame. Risk: stack overflow for deep recursion. Tail recursion can be optimized by compiler. Examples: factorial, Fibonacci, tree traversal, quicksort.`, 'Function calls itself with base case and recursive case. Uses call stack.', {
      codeExamples: [{ title: 'Factorial', code: `int factorial(int n) {
    if (n <= 1) return 1;       /* base case */
    return n * factorial(n-1); /* recursive case */
}`, explanation: 'Base case n<=1 stops recursion. Each call waits for next to return, building up the result.' }],
      interviewQuestions: [
        { question: 'What are the requirements for recursion?', answer: 'Two requirements: (1) Base case — condition where function returns without recursive call, (2) Recursive case — problem divided into smaller subproblem approaching base case. Without base case: infinite recursion and stack overflow.', difficulty: 'easy' },
        { question: 'Compare recursion vs iteration.', answer: 'Recursion: elegant for tree/graph problems, divide-and-conquer; overhead of stack frames, risk of stack overflow. Iteration: generally faster, constant stack space; may be less intuitive for recursive structures. Tail-recursive functions can match iteration performance with optimization.', difficulty: 'medium' },
        { question: 'What is tail recursion?', answer: 'Recursive call is the last operation in function. Compiler can optimize to iteration (TCO), reusing stack frame. Example: factorial with accumulator. Not all compilers implement TCO in C (unlike functional languages).', difficulty: 'hard' },
      ],
    }),
    topic('structures', 'Structures', `struct groups related variables under one name. Members accessed with dot (.) or arrow (->) for pointers. Memory layout may include padding for alignment. typedef can create alias. Structures can be nested, contain arrays, pointers, and other structs. Key for representing records, nodes, and complex data.`, 'struct groups variables. Use . for direct access, -> for pointer access.', {
      codeExamples: [{ title: 'Student Structure', code: `struct Student {
    int roll;
    char name[50];
    float gpa;
};

struct Student s1 = {101, "Aritra", 8.5};
struct Student *p = &s1;
printf("%s", p->name);`, explanation: 'p->name is shorthand for (*p).name when accessing through pointer.' }],
      interviewQuestions: [
        { question: 'What is structure padding?', answer: 'Compiler inserts unused bytes between struct members for memory alignment. Ensures CPU accesses data at aligned addresses for performance. sizeof(struct) may be larger than sum of members. Order of members affects padding — arrange largest first to minimize waste.', difficulty: 'medium' },
        { question: 'Difference between . and -> operator?', answer: '. accesses member through struct variable directly. -> accesses member through pointer to struct. s.name equivalent to (&s)->name when s is struct. Arrow is syntactic sugar for (*ptr).member.', difficulty: 'easy' },
        { question: 'Can structures be compared with == ?', answer: 'C does not allow struct comparison with == or assignment in older standards in all cases. C99+ allows assignment. For comparison, use memcmp() on entire struct (careful with padding) or compare members individually. Padding bytes make memcmp unreliable.', difficulty: 'medium' },
      ],
    }),
    topic('file-handling', 'File Handling', `C file I/O uses FILE pointer and functions from <stdio.h>: fopen(), fclose(), fprintf(), fscanf(), fgets(), fread(), fwrite(). File modes: "r" read, "w" write, "a" append, "rb"/"wb" binary. Always check fopen() return for NULL. fclose() flushes buffers. Sequential and random access via fseek()/ftell().`, 'File I/O via FILE*. fopen, read/write functions, fclose. Always check for errors.', {
      codeExamples: [{ title: 'Write to File', code: `FILE *fp = fopen("data.txt", "w");
if (fp == NULL) { perror("Error"); return 1; }
fprintf(fp, "Hello File\\n");
fclose(fp);`, explanation: 'Always check fopen return. fclose flushes buffer and releases resources.' }],
      interviewQuestions: [
        { question: 'What is the difference between text and binary mode?', answer: 'Text mode ("r","w"): may translate newline characters between OS conventions (\\n vs \\r\\n). Binary mode ("rb","wb"): raw bytes, no translation. Essential for non-text files (images, serialized data). On Linux, often no difference; on Windows, significant.', difficulty: 'medium' },
        { question: 'What happens if you forget fclose()?', answer: 'Resource leak: FILE structure and buffer remain allocated. Data may remain in buffer unwritten until buffer fills or program exits. OS reclaims resources on exit, but long-running programs should always fclose(). Use fclose in finally-like pattern or at all exit paths.', difficulty: 'easy' },
      ],
    }),
    topic('storage-classes', 'Storage Classes', `C has four storage classes: auto (default for local), register (hint to store in CPU register), static (persists between calls, file scope if at file level), extern (declares global defined elsewhere). Also: thread_local in C11. They control lifetime, scope, and linkage of variables.`, 'auto, register, static, extern control lifetime, scope, and linkage.', {
      interviewQuestions: [
        { question: 'What is the difference between static local and static global?', answer: 'static local variable inside function: retains value between calls, scope limited to function. static global (or function): scope limited to file (internal linkage), not visible to other files. Both have static storage duration (lifetime = program execution).', difficulty: 'medium' },
        { question: 'What does extern do?', answer: 'extern declares a variable or function defined in another translation unit. Does not allocate storage — just tells compiler the symbol exists elsewhere. Used in header files for global variables. extern int count; in header, int count = 0; in one .c file.', difficulty: 'medium' },
      ],
    }),
    topic('bitwise-operators', 'Bitwise Operators', `Bitwise operators work on individual bits: & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (right shift). Used for flags, masking, embedded programming, and optimization. Left shift by n multiplies by 2^n. Right shift divides by 2^n (for unsigned). Apply only to integer types.`, 'Bitwise ops manipulate bits: &, |, ^, ~, <<, >>. Used for flags and low-level ops.', {
      codeExamples: [{ title: 'Check if bit is set', code: `int flags = 0b1010;
if (flags & (1 << 2))  /* check bit 2 */
    printf("Bit 2 is set\\n");
flags |= (1 << 0);     /* set bit 0 */
flags &= ~(1 << 3);    /* clear bit 3 */`, explanation: 'Bit masking uses AND to check/clear, OR to set, XOR to toggle bits.' }],
      interviewQuestions: [
        { question: 'How to check if a number is power of 2?', answer: 'n > 0 && (n & (n-1)) == 0. Powers of 2 have single bit set. n-1 flips all lower bits. AND gives 0 only for powers of 2. Example: 8 (1000) & 7 (0111) = 0.', difficulty: 'medium' },
        { question: 'Difference between logical and bitwise AND?', answer: 'Logical &&: evaluates short-circuit boolean condition, returns 0 or 1. Bitwise &: operates on each bit of integer operands. 5 & 3: 101 & 011 = 001 = 1. 5 && 3: both non-zero, returns 1 (true).', difficulty: 'easy' },
      ],
    }),
    topic('pattern-programs', 'Pattern Programs (Stars, Diamonds, Numbers)', `Pattern programs test nested loop understanding — very common in BCA/MCA lab exams and faculty interviews. Master the formula approach:

**Star patterns:** Row i has i stars (right triangle), or (n-i+1) stars (inverted), or (2*i-1) stars with (n-i) spaces (pyramid).

**Diamond:** Upper pyramid (i=1 to n) + lower inverted pyramid (i=n-1 to 1). Total rows = 2n-1.

**Hollow patterns:** Print star only at boundaries — first/last column or first/last row.

**Number patterns:** Floyd's triangle uses incrementing counter. Pascal's triangle: each value = sum of two above.

**General strategy:** (1) Identify rows and columns. (2) Find pattern formula for spaces and characters. (3) Write outer loop for rows, inner for columns. (4) Use separate loops for spaces and stars if needed.

All pattern solutions with C, Java, and Python are in **Coding Practice → Patterns** category.`, 'Pattern programs use nested loops. Learn formulas for spaces and stars per row. See Coding Practice for full solutions.', {
      definitions: [
        { term: 'Nested Loop', definition: 'Loop inside another loop — outer controls rows, inner controls columns or characters per row' },
        { term: 'Pyramid Pattern', definition: 'Triangle with center alignment — row i has (2i-1) characters and (n-i) leading spaces' },
        { term: "Floyd's Triangle", definition: 'Triangle of consecutive integers starting from 1, row i contains i numbers' },
        { term: "Pascal's Triangle", definition: 'Each number is sum of two numbers directly above it; edges are always 1' },
      ],
      realLifeExamples: [
        'BCA 1st semester C lab exam almost always includes star pyramid or Floyd\'s triangle.',
        'Faculty interviews often ask: "Write a program to print diamond pattern" on whiteboard.',
        'Pattern logic builds foundation for 2D array and graphics programming.',
      ],
      codeExamples: [
        { title: 'Pyramid Star Pattern (n=5)', code: `#include <stdio.h>
int main() {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= 2*i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`, explanation: 'Row i: (n-i) spaces, then (2i-1) stars. This formula works for all centered pyramids.' },
        { title: 'Full Diamond Pattern', code: `/* Upper half */
for (int i = 1; i <= n; i++) {
    for (int s = 0; s < n-i; s++) printf(" ");
    for (int j = 0; j < 2*i-1; j++) printf("*");
    printf("\\n");
}
/* Lower half */
for (int i = n-1; i >= 1; i--) {
    for (int s = 0; s < n-i; s++) printf(" ");
    for (int j = 0; j < 2*i-1; j++) printf("*");
    printf("\\n");
}`, explanation: 'Diamond = pyramid + inverted pyramid (excluding duplicate middle row).' },
        { title: "Floyd's Triangle", code: `int n = 5, num = 1;
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++)
        printf("%d ", num++);
    printf("\\n");
}`, explanation: 'Single counter incremented after each print. Row i prints i numbers.' },
      ],
      interviewQuestions: [
        { question: 'Write a C program to print a diamond star pattern for n=4.', answer: 'Upper half: for i=1 to n, print (n-i) spaces then (2i-1) stars. Lower half: for i=n-1 down to 1, same formula. Key insight: both halves use identical formula — only loop direction changes. For n=4: upper 4 rows, lower 3 rows. Hollow diamond: print star only when j==1 or j==2*i-1 (first or last position in row).', difficulty: 'medium' },
        { question: 'What is the logic behind pyramid pattern?', answer: 'Row i (1-indexed) needs: Spaces = n - i (decreases each row). Stars = 2*i - 1 (odd numbers: 1, 3, 5, 7...). Why 2i-1? Row 1 has 1 star centered, row 2 has 3, row 3 has 5 — always odd count for symmetry. Inverted pyramid: loop i from n down to 1 with same formulas.', difficulty: 'easy' },
        { question: 'How to print hollow pyramid?', answer: 'Print star if: (i == n) meaning last row fully filled, OR (j == 1) first star in row, OR (j == 2*i-1) last star in row. Otherwise print space. For hollow square: star if first/last row OR first/last column. Condition-based printing inside inner loop is the key technique.', difficulty: 'medium' },
        { question: 'Explain Floyd\'s triangle generation.', answer: 'Initialize num=1. Outer loop i from 1 to n. Inner loop j from 1 to i: print num, then increment num. Row 1 prints 1 number, row 2 prints 2 numbers, etc. Total numbers printed = n*(n+1)/2. No formula needed per position — simple counter suffices.', difficulty: 'easy' },
      ],
      vivaQuestions: [
        { question: 'How many rows in diamond pattern for input n?', answer: '2*n - 1 rows. Upper half has n rows, lower half has n-1 rows (middle row shared conceptually).' },
        { question: 'What is time complexity of printing n-row pyramid?', answer: 'O(n²) — outer loop n iterations, inner loops average n/2 iterations. Space O(1) excluding output.' },
      ],
      comparisonTable: { headers: ['Pattern', 'Row i Spaces', 'Row i Characters', 'Loop'], rows: [
        ['Right triangle', '0', 'i stars', 'i=1 to n'],
        ['Pyramid', 'n-i', '2i-1 stars', 'i=1 to n'],
        ['Inverted pyramid', 'n-i', '2i-1 stars', 'i=n to 1'],
        ['Floyd\'s triangle', '0', 'i numbers', 'counter++'],
        ['Hollow square', '0', 'n chars (boundary only)', 'check edges'],
      ]},
      revisionNotes: 'Pyramid: spaces=n-i, stars=2i-1. Diamond=up pyramid+down pyramid. Hollow=print only at edges. Floyd=counter++. All in Coding Practice→Patterns.',
      commonMistakes: ['Off-by-one in loop bounds (using i<n instead of i<=n)', 'Forgetting newline after each row', 'Wrong space count — use n-i not i spaces for pyramid', 'Hollow diamond: printing stars in middle rows instead of only edges'],
    }),
    ...cProgrammingExtraTopics,
  ],
}
