import type { CodingProblem } from '@/types/content'

function pattern(
  id: string,
  title: string,
  statement: string,
  input: string,
  output: string,
  explanation: string,
  c: string,
  java: string,
  python: string,
  tags: string[] = []
): CodingProblem {
  return {
    id,
    title,
    difficulty: 'easy',
    category: 'Patterns',
    statement,
    input,
    output,
    explanation,
    solution: c,
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    tags: ['pattern', ...tags],
    solutionsInLanguages: [
      { language: 'C', code: c },
      { language: 'Java', code: java },
      { language: 'Python', code: python },
    ],
  }
}

export const patternPrograms: CodingProblem[] = [
  pattern(
    'star-right-triangle',
    'Right Triangle Star Pattern',
    'Print a right-angled triangle of stars with n rows. Row i contains i stars.',
    'n = 5',
    `*
**
***
****
*****`,
    'Outer loop controls rows (1 to n). Inner loop prints stars equal to row number. Formula: row i prints i stars, or inner loop j from 1 to i.',
    `#include <stdio.h>
int main() {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++)
            printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `public class Main {
    public static void main(String[] args) {
        int n = 5;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++)
                System.out.print("*");
            System.out.println();
        }
    }
}`,
    `n = 5
for i in range(1, n + 1):
    print("*" * i)`
  ),
  pattern(
    'star-inverted-triangle',
    'Inverted Right Triangle Star',
    'Print inverted right triangle of stars with n rows.',
    'n = 5',
    `*****
****
***
**
*`,
    'Row i prints (n - i + 1) stars. Outer loop i from n down to 1, inner loop prints i stars.',
    `#include <stdio.h>
int main() {
    int n = 5;
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++)
            printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = n; i >= 1; i--) {
    for (int j = 1; j <= i; j++)
        System.out.print("*");
    System.out.println();
}`,
    `n = 5
for i in range(n, 0, -1):
    print("*" * i)`
  ),
  pattern(
    'star-pyramid',
    'Pyramid Star Pattern',
    'Print a centered pyramid of stars with n rows.',
    'n = 5',
    `    *
   ***
  *****
 *******
*********`,
    'Row i has (2*i - 1) stars with (n - i) leading spaces. Spaces decrease, stars increase by 2 each row.',
    `#include <stdio.h>
int main() {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    for (int s = 0; s < n - i; s++) System.out.print(" ");
    for (int j = 0; j < 2 * i - 1; j++) System.out.print("*");
    System.out.println();
}`,
    `n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))`
  ),
  pattern(
    'star-inverted-pyramid',
    'Inverted Pyramid Star Pattern',
    'Print inverted centered pyramid of stars.',
    'n = 5',
    `*********
 *******
  *****
   ***
    *`,
    'Start from n stars (2*n-1) and decrease by 2 each row. Spaces increase each row.',
    `#include <stdio.h>
int main() {
    int n = 5;
    for (int i = n; i >= 1; i--) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = n; i >= 1; i--) {
    for (int s = 0; s < n - i; s++) System.out.print(" ");
    for (int j = 0; j < 2 * i - 1; j++) System.out.print("*");
    System.out.println();
}`,
    `n = 5
for i in range(n, 0, -1):
    print(" " * (n - i) + "*" * (2 * i - 1))`
  ),
  pattern(
    'star-diamond',
    'Diamond Star Pattern',
    'Print a full diamond of stars with n rows in upper half (n=5 gives 9 total rows).',
    'n = 5',
    `    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *`,
    'Upper half: same as pyramid (i=1 to n). Lower half: inverted pyramid (i=n-1 down to 1). Total rows = 2*n - 1.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    for (i = n - 1; i >= 1; i--) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    System.out.println("*".repeat(2 * i - 1));
}
for (int i = n - 1; i >= 1; i--) {
    System.out.print(" ".repeat(n - i));
    System.out.println("*".repeat(2 * i - 1));
}`,
    `n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
for i in range(n - 1, 0, -1):
    print(" " * (n - i) + "*" * (2 * i - 1))`
  ),
  pattern(
    'hollow-diamond',
    'Hollow Diamond Pattern',
    'Print hollow diamond — only boundary stars, interior spaces.',
    'n = 5',
    'Hollow diamond with empty interior rows except first and last star of each line.',
    'For each row, print star only at boundaries. Upper half: first and last position of (2*i-1) width. Middle rows of lower half similar.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) {
            if (j == 1 || j == 2 * i - 1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    for (i = n - 1; i >= 1; i--) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) {
            if (j == 1 || j == 2 * i - 1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    for (int j = 1; j <= 2*i-1; j++)
        System.out.print((j==1 || j==2*i-1) ? "*" : " ");
    System.out.println();
}
for (int i = n-1; i >= 1; i--) {
    System.out.print(" ".repeat(n - i));
    for (int j = 1; j <= 2*i-1; j++)
        System.out.print((j==1 || j==2*i-1) ? "*" : " ");
    System.out.println();
}`,
    `n = 5
for i in range(1, n + 1):
    line = " " * (n - i)
    line += "*" if i == 1 else "*" + " " * (2*i - 3) + "*"
    print(line)
for i in range(n - 1, 0, -1):
    line = " " * (n - i)
    line += "*" if i == 1 else "*" + " " * (2*i - 3) + "*"
    print(line)`
  ),
  pattern(
    'hollow-pyramid',
    'Hollow Pyramid Pattern',
    'Print hollow pyramid — only edge stars filled.',
    'n = 5',
    `    *
   * *
  *   *
 *     *
*********`,
    'Last row is fully filled. Other rows: star at first and last column only, spaces between.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) {
            if (i == n || j == 1 || j == 2 * i - 1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    for (int j = 1; j <= 2*i-1; j++)
        System.out.print((i==n || j==1 || j==2*i-1) ? "*" : " ");
    System.out.println();
}`,
    `n = 5
for i in range(1, n + 1):
    row = " " * (n - i)
    for j in range(1, 2 * i):
        row += "*" if (i == n or j == 1 or j == 2*i - 1) else " "
    print(row)`
  ),
  pattern(
    'number-pyramid',
    'Number Pyramid Pattern',
    'Print pyramid with row numbers: row i contains 1 to i.',
    'n = 5',
    `    1
   1 2
  1 2 3
 1 2 3 4
1 2 3 4 5`,
    'Same structure as star pyramid but print numbers 1 to i instead of stars. Leading spaces for centering.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    for (int j = 1; j <= i; j++)
        System.out.print(j + " ");
    System.out.println();
}`,
    `n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + " ".join(str(j) for j in range(1, i + 1)))`
  ),
  pattern(
    'floyd-triangle',
    "Floyd's Triangle",
    'Print Floyd\'s triangle — consecutive numbers starting from 1, row i has i numbers.',
    'n = 5',
    `1
2 3
4 5 6
7 8 9 10
11 12 13 14 15`,
    'Use a counter variable starting at 1. Increment after each print. Row i prints i numbers.',
    `#include <stdio.h>
int main() {
    int n = 5, num = 1, i, j;
    for (i = 1; i <= n; i++) {
        for (j = 1; j <= i; j++)
            printf("%d ", num++);
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5, num = 1;
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++)
        System.out.print(num++ + " ");
    System.out.println();
}`,
    `n = 5
num = 1
for i in range(1, n + 1):
    print(" ".join(str(num + j) for j in range(i)))
    num += i`
  ),
  pattern(
    'pascal-triangle',
    "Pascal's Triangle",
    'Print Pascal\'s triangle with n rows. Each number is sum of two numbers above it.',
    'n = 5',
    `    1
   1 1
  1 2 1
 1 3 3 1
1 4 6 4 1`,
    'Use combinatorics C(i,j) or dynamic building: triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j]. Edge values are always 1.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 0; i < n; i++) {
        for (s = 0; s < n - i - 1; s++) printf(" ");
        int val = 1;
        for (j = 0; j <= i; j++) {
            printf("%d ", val);
            val = val * (i - j) / (j + 1);
        }
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 0; i < n; i++) {
    System.out.print(" ".repeat(n - i - 1));
    int val = 1;
    for (int j = 0; j <= i; j++) {
        System.out.print(val + " ");
        val = val * (i - j) / (j + 1);
    }
    System.out.println();
}`,
    `n = 5
prev = []
for i in range(n):
    row = [1] * (i + 1)
    for j in range(1, i):
        row[j] = prev[j-1] + prev[j]
    print(" " * (n - i - 1) + " ".join(map(str, row)))
    prev = row`
  ),
  pattern(
    'alphabet-pyramid',
    'Alphabet Pyramid Pattern',
    'Print pyramid with alphabets: row i contains A to ith letter.',
    'n = 5',
    `    A
   A B
  A B C
 A B C D
A B C D E`,
    'Use char ch = \'A\' + j - 1 for column j. Same pyramid structure with characters.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= i; j++)
            printf("%c ", 'A' + j - 1);
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    for (int j = 0; j < i; j++)
        System.out.print((char)('A' + j) + " ");
    System.out.println();
}`,
    `n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + " ".join(chr(64 + j) for j in range(1, i + 1)))`
  ),
  pattern(
    'square-star',
    'Square Star Pattern',
    'Print n×n square filled with stars.',
    'n = 5',
    `*****
*****
*****
*****
*****`,
    'Nested loops: n rows, n stars each row.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j;
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) System.out.print("*");
    System.out.println();
}`,
    `n = 5
for _ in range(n):
    print("*" * n)`
  ),
  pattern(
    'hollow-square',
    'Hollow Square Pattern',
    'Print hollow square — stars only on boundary.',
    'n = 5',
    `*****
*   *
*   *
*   *
*****`,
    'Star if first/last row OR first/last column, else space.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j;
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
            if (i == 0 || i == n-1 || j == 0 || j == n-1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++)
        System.out.print((i==0||i==n-1||j==0||j==n-1) ? "*" : " ");
    System.out.println();
}`,
    `n = 5
for i in range(n):
    print("".join("*" if i in (0, n-1) or j in (0, n-1) else " " for j in range(n)))`
  ),
  pattern(
    'cross-pattern',
    'Cross / Plus Pattern',
    'Print a plus/cross pattern in odd-sized grid (n=5).',
    'n = 5',
    `  *  
  *  
*****
  *  
  *  `,
    'Middle row is fully stars. Other rows have star only at center column (n/2).',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, mid = n / 2;
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) {
            if (i == mid || j == mid) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5, mid = n / 2;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++)
        System.out.print((i == mid || j == mid) ? "*" : " ");
    System.out.println();
}`,
    `n = 5
mid = n // 2
for i in range(n):
    print("".join("*" if i == mid or j == mid else " " for j in range(n)))`
  ),
  pattern(
    'zigzag-pattern',
    'Zigzag / Mirror Right Triangle',
    'Print mirror right triangle (stars on right side).',
    'n = 5',
    `    *
   **
  ***
 ****
*****`,
    'Row i has i stars aligned to the right with (n-i) leading spaces.',
    `#include <stdio.h>
int main() {
    int n = 5, i, j, s;
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= i; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    `int n = 5;
for (int i = 1; i <= n; i++) {
    System.out.print(" ".repeat(n - i));
    System.out.println("*".repeat(i));
}`,
    `n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * i)`
  ),
]

// Important logic programs for interviews
export const logicPrograms: CodingProblem[] = [
  {
    id: 'fibonacci',
    title: 'Fibonacci Series',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Print first n Fibonacci numbers. Series: 0, 1, 1, 2, 3, 5, 8, 13... each number is sum of previous two.',
    input: 'n = 10',
    output: '0 1 1 2 3 5 8 13 21 34',
    explanation: 'Initialize a=0, b=1. Print a, then update: next=a+b, a=b, b=next. Repeat n times.',
    solution: `#include <stdio.h>
int main() {
    int n = 10, a = 0, b = 1, next;
    printf("%d %d ", a, b);
    for (int i = 3; i <= n; i++) {
        next = a + b;
        printf("%d ", next);
        a = b; b = next;
    }
    return 0;
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'loop', 'series'],
    solutionsInLanguages: [
      { language: 'C', code: `int n=10, a=0, b=1, next;
printf("%d %d ", a, b);
for(int i=3;i<=n;i++){ next=a+b; printf("%d ",next); a=b; b=next; }` },
      { language: 'Java', code: `int n=10, a=0, b=1;
System.out.print(a+" "+b+" ");
for(int i=3;i<=n;i++){ int next=a+b; System.out.print(next+" "); a=b; b=next; }` },
      { language: 'Python', code: `a, b = 0, 1
print(a, b, end=' ')
for _ in range(2, 10):
    a, b = b, a + b
    print(b, end=' ')` },
    ],
  },
  {
    id: 'prime-check',
    title: 'Check Prime Number',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Check whether a given positive integer n is prime. A prime has exactly two divisors: 1 and itself.',
    input: 'n = 17',
    output: '17 is prime',
    explanation: 'Prime if no divisor from 2 to sqrt(n). Check i=2 to i*i<=n. If n%i==0, not prime. 0 and 1 are not prime.',
    solution: `#include <stdio.h>
#include <math.h>
int main() {
    int n = 17, prime = 1;
    if (n <= 1) prime = 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) { prime = 0; break; }
    printf(prime ? "%d is prime\\n" : "%d is not prime\\n", n);
    return 0;
}`,
    timeComplexity: 'O(√n)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'prime', 'math'],
    solutionsInLanguages: [
      { language: 'C', code: `int n=17, prime=1;
if(n<=1) prime=0;
for(int i=2;i*i<=n;i++) if(n%i==0){prime=0;break;}` },
      { language: 'Java', code: `int n=17; boolean prime=n>1;
for(int i=2;i*i<=n;i++) if(n%i==0){prime=false;break;}` },
      { language: 'Python', code: `n = 17
prime = n > 1 and all(n % i != 0 for i in range(2, int(n**0.5)+1))` },
    ],
  },
  {
    id: 'armstrong-number',
    title: 'Armstrong Number',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Check if a number is Armstrong (Narcissistic). Sum of each digit raised to power of digit count equals the number. Example: 153 = 1³+5³+3³.',
    input: 'n = 153',
    output: '153 is Armstrong',
    explanation: 'Count digits, then sum digit^count. 153: digits=3, 1³+5³+3³=1+125+27=153.',
    solution: `#include <stdio.h>
#include <math.h>
int main() {
    int n = 153, temp = n, sum = 0, digits = 0;
    while (temp) { digits++; temp /= 10; }
    temp = n;
    while (temp) {
        sum += pow(temp % 10, digits);
        temp /= 10;
    }
    printf(sum == n ? "%d is Armstrong\\n" : "Not Armstrong\\n", n);
    return 0;
}`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'number'],
    solutionsInLanguages: [
      { language: 'Java', code: `int n=153, temp=n, sum=0, d=0;
while(temp>0){d++;temp/=10;}
temp=n; while(temp>0){sum+=Math.pow(temp%10,d);temp/=10;}
boolean arm=sum==n;` },
      { language: 'Python', code: `n = 153
s = str(n)
arm = n == sum(int(d)**len(s) for d in s)` },
    ],
  },
  {
    id: 'palindrome-number',
    title: 'Palindrome Number',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Check if a number reads same forwards and backwards. Example: 121, 1331.',
    input: 'n = 12321',
    output: 'Palindrome',
    explanation: 'Reverse the number and compare with original. Extract digits: rev = rev*10 + n%10; n/=10.',
    solution: `#include <stdio.h>
int main() {
    int n = 12321, orig = n, rev = 0;
    while (n) { rev = rev * 10 + n % 10; n /= 10; }
    printf(orig == rev ? "Palindrome\\n" : "Not Palindrome\\n");
    return 0;
}`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'palindrome'],
    solutionsInLanguages: [
      { language: 'Java', code: `int n=12321, orig=n, rev=0;
while(n>0){rev=rev*10+n%10;n/=10;}
boolean pal=orig==rev;` },
      { language: 'Python', code: `n = 12321
pal = str(n) == str(n)[::-1]` },
    ],
  },
  {
    id: 'factorial',
    title: 'Factorial',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Calculate factorial of n (n!). 5! = 5×4×3×2×1 = 120. Define 0! = 1.',
    input: 'n = 5',
    output: '120',
    explanation: 'Iterative: multiply 1 to n. Recursive: fact(n) = n * fact(n-1), base case fact(0)=1.',
    solution: `#include <stdio.h>
long long factorial(int n) {
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}
int main() {
    printf("%lld\\n", factorial(5));
    return 0;
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) iterative, O(n) recursive',
    tags: ['logic', 'recursion'],
    solutionsInLanguages: [
      { language: 'Java', code: `long fact=1;
for(int i=2;i<=5;i++) fact*=i;` },
      { language: 'Python', code: `import math
print(math.factorial(5))  # 120` },
    ],
  },
  {
    id: 'gcd-lcm',
    title: 'GCD and LCM',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Find GCD (Greatest Common Divisor) and LCM (Least Common Multiple) of two numbers.',
    input: 'a = 12, b = 18',
    output: 'GCD = 6, LCM = 36',
    explanation: 'Euclidean algorithm for GCD: while(b!=0) { temp=b; b=a%b; a=temp; }. LCM = (a*b)/GCD.',
    solution: `#include <stdio.h>
int gcd(int a, int b) {
    while (b) { int t = b; b = a % b; a = t; }
    return a;
}
int main() {
    int a = 12, b = 18, g = gcd(a, b);
    printf("GCD=%d, LCM=%d\\n", g, (a*b)/g);
    return 0;
}`,
    timeComplexity: 'O(log min(a,b))',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'math', 'euclidean'],
    solutionsInLanguages: [
      { language: 'Java', code: `int a=12,b=18;
while(b!=0){int t=b;b=a%b;a=t;}
int gcd=a, lcm=(12*18)/gcd;` },
      { language: 'Python', code: `import math
a, b = 12, 18
g = math.gcd(a, b)
lcm = a * b // g` },
    ],
  },
  {
    id: 'reverse-number',
    title: 'Reverse a Number',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Reverse the digits of a number. Input 12345 → Output 54321.',
    input: 'n = 12345',
    output: '54321',
    explanation: 'Extract last digit: rev=rev*10+n%10; n/=10 until n becomes 0.',
    solution: `#include <stdio.h>
int main() {
    int n = 12345, rev = 0;
    while (n) { rev = rev * 10 + n % 10; n /= 10; }
    printf("%d\\n", rev);
    return 0;
}`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'digits'],
    solutionsInLanguages: [
      { language: 'Python', code: `n = 12345
rev = int(str(n)[::-1])` },
    ],
  },
  {
    id: 'swap-without-temp',
    title: 'Swap Without Third Variable',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Swap two integers without using a temporary variable.',
    input: 'a = 5, b = 10',
    output: 'a = 10, b = 5',
    explanation: 'Arithmetic: a=a+b, b=a-b, a=a-b. XOR method: a=a^b, b=a^b, a=a^b. Python: a,b=b,a.',
    solution: `#include <stdio.h>
int main() {
    int a = 5, b = 10;
    a = a + b;
    b = a - b;
    a = a - b;
    printf("a=%d, b=%d\\n", a, b);
    return 0;
}`,
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    tags: ['logic', 'bit-manipulation'],
    solutionsInLanguages: [
      { language: 'C', code: `a=a^b; b=a^b; a=a^b;  // XOR swap` },
      { language: 'Python', code: `a, b = 5, 10
a, b = b, a` },
    ],
  },
  {
    id: 'decimal-to-binary',
    title: 'Decimal to Binary',
    difficulty: 'easy',
    category: 'Logic',
    statement: 'Convert a decimal number to its binary representation.',
    input: 'n = 13',
    output: '1101',
    explanation: 'Repeatedly divide by 2, collect remainders in reverse. 13/2=6 r1, 6/2=3 r0, 3/2=1 r1, 1/2=0 r1 → 1101.',
    solution: `#include <stdio.h>
int main() {
    int n = 13, bin[32], i = 0;
    while (n) { bin[i++] = n % 2; n /= 2; }
    for (int j = i-1; j >= 0; j--) printf("%d", bin[j]);
    return 0;
}`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(log n)',
    tags: ['logic', 'binary'],
    solutionsInLanguages: [
      { language: 'Java', code: `System.out.println(Integer.toBinaryString(13));` },
      { language: 'Python', code: `print(bin(13)[2:])  # 1101` },
    ],
  },
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    difficulty: 'easy',
    category: 'Sorting',
    statement: 'Sort an array in ascending order using bubble sort. Compare adjacent elements and swap if out of order.',
    input: 'arr = [64, 34, 25, 12, 22, 11, 90]',
    output: '[11, 12, 22, 25, 34, 64, 90]',
    explanation: 'n-1 passes. In pass i, largest element bubbles to position n-i. Optimize: stop if no swap in a pass.',
    solution: `#include <stdio.h>
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (arr[j] > arr[j+1]) {
                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;
            }
}`,
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    tags: ['sorting', 'array'],
    solutionsInLanguages: [
      { language: 'Java', code: `for(int i=0;i<n-1;i++)
  for(int j=0;j<n-i-1;j++)
    if(arr[j]>arr[j+1]){int t=arr[j];arr[j]=arr[j+1];arr[j+1]=t;}` },
      { language: 'Python', code: `arr = [64,34,25,12,22,11,90]
for i in range(len(arr)):
    for j in range(len(arr)-i-1):
        if arr[j] > arr[j+1]:
            arr[j], arr[j+1] = arr[j+1], arr[j]` },
    ],
  },
]
