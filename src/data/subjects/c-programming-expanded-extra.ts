import { eliteTopic } from '../elite-topic'
import type { Topic } from '@/types/content'

export const cProgrammingExtraTopics: Topic[] = [
  eliteTopic({
    id: 'tokens-keywords',
    title: 'Tokens and Keywords',
    theory: `C source code is broken into tokens by the compiler — the smallest units it recognizes.

Token types:
• Keywords (reserved words): int, if, while, return — cannot use as identifiers.
• Identifiers: variable/function names.
• Constants: 42, 3.14, 'A', "hello".
• Strings: "text" in double quotes.
• Operators: +, -, ==, &&, etc.
• Punctuation: ; , ( ) { }

C89 has 32 keywords. C99 added inline, restrict, _Bool, _Complex. Using keyword as variable name causes compile error.`,
    summary: 'Tokens = smallest compiler units. Keywords reserved — int, if, while, return, etc.',
    definitions: [
      ['Token', 'Smallest individual unit recognized by the C compiler'],
      ['Keyword', 'Reserved word with predefined meaning — cannot be used as identifier'],
      ['Reserved Word', 'Same as keyword — part of language syntax'],
    ],
    interview: [
      ['List C keywords.', 'auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while (C89). C99 adds inline, restrict, _Bool.', 'easy'],
      ['Difference between keyword and identifier?', 'Keyword has fixed meaning reserved by language — int, if. Identifier is user-defined name — count, sum. Identifiers cannot match keywords.', 'easy'],
    ],
    viva: [
      ['How many keywords in C89?', '32 keywords.'],
      ['Is main a keyword?', 'No — main is special function name by convention, not reserved keyword.'],
    ],
    commonMistakes: ['Using int as variable name', 'Confusing sizeof (operator) with function call — no parentheses required for type: sizeof(int)'],
    mcqs: [['Which is a C keyword?', ['count', 'integer', 'typedef', 'number'], 2, 'typedef is reserved. Others are valid identifiers.']],
    revisionNotes: '32 C89 keywords. Tokens: keywords, identifiers, constants, operators, punctuation.',
  }),

  eliteTopic({
    id: 'identifiers',
    title: 'Identifiers',
    theory: `Identifiers are names given to variables, functions, arrays, structures, and other user-defined items.

Rules in C:
• Must start with letter (a-z, A-Z) or underscore (_).
• Subsequent characters: letters, digits, or underscore.
• Case sensitive: count ≠ Count ≠ COUNT.
• Cannot be keyword.
• No spaces or special characters (@, #, $).
• Length limit implementation-defined (compiler allows long names).`,
    summary: 'Names for variables/functions. Letter or _ start. Case sensitive. No keywords.',
    definitions: [
      ['Identifier', 'User-defined name for variable, function, or other program element'],
      ['Case Sensitivity', 'C distinguishes uppercase from lowercase in identifiers'],
    ],
    codeExamples: [{
      title: 'Valid and invalid identifiers',
      code: `int count;        // valid
int _temp;        // valid
int student_id;   // valid
int 2value;       // INVALID — starts with digit
int int;          // INVALID — keyword
int my-var;       // INVALID — hyphen not allowed`,
      explanation: 'Only letters, digits, underscore. Must start with letter or underscore.',
    }],
    interview: [
      ['Valid identifiers in C?', 'count, _temp, student_name, MAX_VALUE valid. 2value (starts with digit), int (keyword), my-var (hyphen) invalid.', 'easy'],
      ['Is _count valid identifier?', 'Yes — underscore allowed at start. Convention: leading underscore often reserved for system/library identifiers.', 'easy'],
    ],
    viva: [['Are C identifiers case sensitive?', 'Yes — sum, Sum, SUM are three different identifiers.']],
    mcqs: [['Valid C identifier?', ['2nd_value', 'return', '_index', 'my-var'], 2, '_index is valid.']],
    revisionNotes: 'Start with letter/_. No keywords. Case sensitive.',
  }),

  eliteTopic({
    id: 'constants',
    title: 'Constants',
    theory: `Constants are fixed values that do not change during program execution.

Ways to define constants in C:
1. Literal constants: 100, 3.14, 'A', "hello" directly in code.
2. const keyword: const int MAX = 100; — typed, scope rules apply, compiler may enforce immutability.
3. #define macro: #define MAX 100 — preprocessor text replacement before compilation.
4. enum: enum Days {MON, TUE, WED}; — integer constants with names.

const vs #define:
• const: typed, scoped, debugger sees variable, type-safe.
• #define: text substitution, no type check, no scope, traditional for macros and conditional compilation.`,
    summary: 'Literals, const, #define, enum. Prefer const for typed constants.',
    definitions: [
      ['Literal', 'Fixed value written directly in source code'],
      ['const', 'Type qualifier making variable read-only after initialization'],
      ['#define', 'Preprocessor directive for macro substitution'],
    ],
    codeExamples: [{
      title: 'const vs #define',
      code: `#define PI 3.14159
const double pi = 3.14159;

int main(void) {
    const int MAX = 100;
    // MAX = 200;  // ERROR — cannot modify const
    int size = MAX * 2;
    return 0;
}`,
      explanation: 'const is typed variable. #define is preprocessor text replace before compile.',
    }],
    interview: [
      ['const vs #define?', 'const: typed variable, scope, type checking, preferred for constants. #define: preprocessor macro, no type, replaces text before compile. Use #define for conditional compilation (#ifdef) and parameterized macros.', 'medium'],
      ['What is enum?', 'User-defined type assigning names to integer constants. enum Color {RED, GREEN, BLUE}; — RED=0, GREEN=1 by default.', 'easy'],
    ],
    viva: [['Can const variable be modified?', 'No after initialization. const int x = 5; x = 10; is compile error.']],
    mcqs: [['Best for typed constant in modern C?', ['#define', 'const', 'goto', 'extern'], 1, 'const provides type safety.']],
    revisionNotes: 'const=typed. #define=macro. enum=named integers.',
  }),

  eliteTopic({
    id: 'input-output',
    title: 'Input and Output',
    theory: `C uses stdio.h for console I/O.

printf(format, args...) — formatted output to stdout.
scanf(format, &args...) — formatted input from stdin. CRITICAL: use & for variables (except strings).

Format specifiers:
%d int, %u unsigned, %f float, %lf double, %c char, %s string, %p pointer, %x hex.

getchar()/putchar() — single character I/O.
fgets(buffer, size, stdin) — safe line input (use instead of deprecated gets()).

Common scanf pitfall: scanf("%d", x) without & — undefined behavior. Correct: scanf("%d", &x).`,
    summary: 'printf/scanf with format specifiers. Always & with scanf for non-string variables.',
    definitions: [
      ['printf', 'Formatted output function from stdio.h'],
      ['scanf', 'Formatted input function — requires address of variables'],
      ['Format Specifier', 'Conversion code like %d, %f telling printf/scanf the data type'],
    ],
    codeExamples: [{
      title: 'printf and scanf',
      code: `#include <stdio.h>
int main(void) {
    int age;
    float gpa;
    char name[50];

    printf("Enter name, age, GPA: ");
    scanf("%49s %d %f", name, &age, &gpa);
    printf("Hello %s, age=%d, GPA=%.2f\\n", name, age, gpa);
    return 0;
}`,
      explanation: '& required for age and gpa. %49s limits string length to prevent overflow.',
    }],
    interview: [
      ['scanf cautions?', 'Always use & for variables except strings (array name is address). Wrong: scanf("%d", x). Right: scanf("%d", &x). Buffer overflow risk with %s — use width: %49s. Never use gets().', 'medium'],
      ['Difference %f and %lf in printf?', 'printf promotes float to double — %f works for both float and double in printf. scanf: %f for float, %lf for double.', 'medium'],
    ],
    viva: [['Why & in scanf?', 'scanf needs memory address to write value. &x gives address of variable x.']],
    commonMistakes: ['Missing & in scanf', 'Using gets() — buffer overflow', 'Format mismatch: scanf("%d", &f) for float'],
    mcqs: [['Correct scanf for int x?', ['scanf("%d", x)', 'scanf("%d", &x)', 'scanf("%d", *x)', 'read(x)'], 1, 'Must pass address with &.']],
    revisionNotes: 'printf=out. scanf=in with &. %d int %f float %lf double %s string. fgets not gets.',
  }),

  eliteTopic({
    id: 'decision-making',
    title: 'Decision Making',
    theory: `Control program flow based on conditions.

if-else: single or multi-branch.
else-if ladder: multiple conditions checked in order.
switch-case: multi-way branch on integer/char/enum expression. break prevents fall-through.
Ternary operator: condition ? expr1 : expr2 — compact if-else.

switch notes:
• Expression must be integral (int, char, short, enum) — not float or string.
• default handles unmatched cases.
• Fall-through without break executes next case (usually bug unless intentional).`,
    summary: 'if-else, switch-case with break, ternary ?: operator.',
    definitions: [
      ['switch', 'Multi-way branch selecting among many code paths'],
      ['Fall-through', 'Execution continuing into next case when break is omitted'],
      ['Ternary Operator', '?: shorthand for simple if-else expression'],
    ],
    codeExamples: [{
      title: 'if-else and switch',
      code: `int marks = 75;
if (marks >= 90) printf("A");
else if (marks >= 75) printf("B");
else printf("C");

char grade = 'B';
switch (grade) {
    case 'A': printf("Excellent"); break;
    case 'B': printf("Good"); break;
    default: printf("Other");
}`,
      explanation: 'else-if checks range. switch matches exact value — break exits switch.',
    }],
    interview: [
      ['switch only int?', 'Integral types: int, char, short, enum. Not float, double, or string. C does not switch on strings.', 'easy'],
      ['What is fall-through?', 'Missing break causes execution to continue into next case. Sometimes intentional for multiple labels sharing code.', 'medium'],
    ],
    viva: [['Can switch use string in C?', 'No — C switch requires integer expression. Use if-else chain for strings.']],
    mcqs: [['Missing break in switch causes:', ['Compile error', 'Fall-through to next case', 'Loop', 'Exit program'], 1, 'Fall-through executes subsequent cases.']],
    revisionNotes: 'switch needs integral expr. Always break unless intentional fall-through. ?: for ternary.',
  }),

  eliteTopic({
    id: 'preprocessor',
    title: 'Preprocessor Directives',
    theory: `Preprocessor runs before compiler. Handles lines starting with #.

Common directives:
#include <stdio.h> — include system header.
#include "myfile.h" — include local header.
#define MAX 100 — macro substitution.
#define SQUARE(x) ((x)*(x)) — parameterized macro (parentheses important!).
#ifdef, #ifndef, #endif — conditional compilation.
#pragma — compiler-specific directives.

Include guards prevent double inclusion:
#ifndef HEADER_H
#define HEADER_H
// content
#endif`,
    summary: '#include #define #ifdef. Include guards prevent double include.',
    definitions: [
      ['Preprocessor', 'Program processing source before actual compilation'],
      ['Macro', 'Name defined with #define replaced as text before compilation'],
      ['Include Guard', '#ifndef/#define/#endif pattern preventing duplicate header inclusion'],
    ],
    codeExamples: [{
      title: 'Macro and include guard',
      code: `#define MAX 100
#define SQUARE(x) ((x) * (x))
// Wrong: #define SQUARE(x) x*x  → SQUARE(1+2) = 1+2*1+2 = 5!

// header.h
#ifndef MY_HEADER_H
#define MY_HEADER_H
void myFunction(void);
#endif`,
      explanation: 'Parentheses in macro prevent operator precedence bugs. Include guard prevents redefinition.',
    }],
    interview: [
      ['Include guards?', '#ifndef HEADER_H #define HEADER_H ... #endif — if already included, skip content. Prevents duplicate definition errors.', 'medium'],
      ['Macro vs function?', 'Macro: text substitution, no type check, no stack overhead, side effects risk (SQUARE(i++)). Function: type safe, stack overhead, evaluated once.', 'medium'],
    ],
    viva: [['When does preprocessor run?', 'Before compilation — produces translation unit for compiler.']],
    mcqs: [['#include <stdio.h> searches:', ['Current directory only', 'System include paths', 'Internet', 'RAM'], 1, 'Angle brackets = system paths.']],
    revisionNotes: '#define=text replace. Include guards essential. Parenthesize macro parameters.',
  }),

  eliteTopic({
    id: 'header-files',
    title: 'Header Files',
    theory: `C programs split into header (.h) and source (.c) files.

Header (.h): declarations — function prototypes, struct definitions, macros, extern variables.
Source (.c): definitions — actual function bodies, global variable definitions.

#include copies header content into source before compilation.

#include <file.h> — system directories (standard library).
#include "file.h" — current directory first, then system paths.

One .c file can include multiple headers. One public class per header is good practice for organization.`,
    summary: 'Declarations in .h, definitions in .c. #include shares declarations.',
    definitions: [
      ['Header File', '.h file with declarations and macros for sharing across source files'],
      ['Declaration', 'Tells compiler about existence — no memory allocated'],
      ['Definition', 'Actual implementation — allocates memory for variables/functions'],
    ],
    interview: [
      ['Why separate .h and .c?', 'Declarations shared across files. Implementation hidden. Faster compilation — change .c does not recompile all includers if .h unchanged. Modular design.', 'medium'],
      ['Declaration vs definition?', 'Declaration: int add(int, int); — no body. Definition: int add(int a, int b) { return a+b; } — has body. Definition is also declaration.', 'easy'],
    ],
    viva: [['What happens with duplicate function definitions?', 'Linker error — multiple definition. Declarations in header OK; definition only once in one .c file.']],
    revisionNotes: '.h=declare. .c=define. <> system, "" local. One definition rule.',
  }),

  eliteTopic({
    id: 'command-line-args',
    title: 'Command Line Arguments',
    theory: `Programs can receive arguments from command line when launched.

int main(int argc, char *argv[])

argc (argument count): number of arguments including program name.
argv (argument vector): array of strings. argv[0] is program name. argv[1] is first argument.

Access: argv[i] returns char* to string. Convert to int: atoi(argv[1]), strtol for safer parsing.

Useful for: filename arguments, configuration flags, batch processing.`,
    summary: 'argc = count, argv = string array. argv[0] = program name.',
    definitions: [
      ['argc', 'Argument count — integer including program name as argv[0]'],
      ['argv', 'Array of pointers to command-line argument strings'],
    ],
    codeExamples: [{
      title: 'Command line arguments',
      code: `#include <stdio.h>
#include <stdlib.h>
int main(int argc, char *argv[]) {
    if (argc < 2) {
        printf("Usage: %s <number>\\n", argv[0]);
        return 1;
    }
    int n = atoi(argv[1]);
    printf("You passed: %d\\n", n);
    return 0;
}
// Run: ./program 42`,
      explanation: 'argc checks argument count. argv[1] is first user argument.',
    }],
    interview: [
      ['How access command line args?', 'argv[1] first argument as string. atoi(argv[1]) for integer. Always validate argc before accessing argv[1].', 'easy'],
    ],
    viva: [['What is argv[0]?', 'Program name as invoked — e.g., ./a.out or program.exe.']],
    mcqs: [['argc for: ./app 10 20', ['1', '2', '3', '4'], 2, 'argv[0]=app, argv[1]=10, argv[2]=20 → argc=3.']],
    revisionNotes: 'argc=count. argv[0]=name. Check argc before argv[1]. atoi for conversion.',
  }),

  eliteTopic({
    id: 'pointer-arithmetic',
    title: 'Pointer Arithmetic',
    theory: `Pointers can be incremented, decremented, and subtracted — but scale by sizeof(pointed type).

ptr + 1 moves sizeof(*ptr) bytes forward, not 1 byte.
int *p; p+1 advances 4 bytes (typically).

Valid operations:
• ptr + n, ptr - n
• ptr2 - ptr1 (distance in elements, same array)
• ptr1 == ptr2, <, > (same array only)

Array indexing a[i] is equivalent to *(a + i).

Invalid: comparing pointers from different arrays.`,
    summary: 'ptr+n moves by sizeof(type). a[i] = *(a+i). Same array only for compare/subtract.',
    definitions: [
      ['Pointer Arithmetic', 'Adding/subtracting integers from pointers scaling by type size'],
      ['Pointer Difference', 'ptr2-ptr1 gives number of elements between them in same array'],
    ],
    codeExamples: [{
      title: 'Pointer arithmetic',
      code: `int arr[] = {10, 20, 30, 40};
int *p = arr;
printf("%d\\n", *p);     // 10
printf("%d\\n", *(p+2)); // 30
printf("%d\\n", p[2]);   // 30 — same as *(p+2)
printf("%ld\\n", &arr[3] - &arr[0]); // 3 elements apart`,
      explanation: 'p+2 skips 2 int elements. Pointer subtraction gives element count.',
    }],
    interview: [
      ['ptr+1 for int* moves how many bytes?', 'sizeof(int) bytes — typically 4. Not 1 byte. Scaling is automatic based on type.', 'medium'],
    ],
    viva: [['Is a[i] same as *(a+i)?', 'Yes — by definition in C. Array name decays to pointer.']],
    mcqs: [['int *p; p+1 advances:', ['1 byte', 'sizeof(int) bytes', '4 arrays', '0 bytes'], 1, 'Pointer arithmetic scales by pointed type size.']],
    revisionNotes: 'ptr+n = n * sizeof(type) bytes. a[i]=*(a+i). Compare only same array.',
  }),

  eliteTopic({
    id: 'function-pointers',
    title: 'Function Pointers',
    theory: `A function pointer stores address of a function — enables callbacks and dynamic dispatch.

Declaration: return_type (*ptr_name)(param_types);

Example: int (*cmp)(int, int); — pointer to function taking two ints, returning int.

Assign: cmp = &add; or cmp = add; (function name decays to pointer).
Call: (*cmp)(3, 5); or cmp(3, 5);

Uses: qsort/bsearch comparators, event handlers, state machines, plugin architectures.`,
    summary: 'Syntax: return_type (*ptr)(params). Used for callbacks like qsort.',
    definitions: [
      ['Function Pointer', 'Pointer variable storing address of a function'],
      ['Callback', 'Function passed as argument to be called later — e.g., qsort comparator'],
    ],
    codeExamples: [{
      title: 'Function pointer with qsort',
      code: `#include <stdlib.h>
int compare(const void *a, const void *b) {
    return (*(int*)a - *(int*)b);
}
int main(void) {
    int arr[] = {5, 2, 8, 1};
    qsort(arr, 4, sizeof(int), compare);
    // arr is now {1, 2, 5, 8}
    return 0;
}`,
      explanation: 'compare is callback — qsort calls it to compare pairs of elements.',
    }],
    interview: [
      ['Use case for function pointers?', 'qsort/bsearch comparators, callback in async code, virtual function simulation in C, event-driven programming.', 'hard'],
    ],
    viva: [['Declare pointer to function int f(int)?', 'int (*fp)(int); — parentheses around *fp because function call binds tighter.']],
    mcqs: [['Function pointer syntax:', ['int *f()', 'int (*f)()', 'int &f()', 'function int*()'], 1, '(*f) indicates pointer to function.']],
    revisionNotes: 'int (*fp)(int,int). qsort needs comparator callback. fp(3,5) calls function.',
  }),
]
