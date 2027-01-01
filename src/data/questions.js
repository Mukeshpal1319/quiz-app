export const questions = [
  {
    id: 1,
    question: "What is the output of the following code?",
    code: `int a = 5;
printf("%d %d %d", a++, ++a, a);`,
    options: [
      "5 7 7",
      "5 6 7",
      "Undefined behavior",
      "5 7 8",
    ],
    correctAnswer: 2,
    explanation:
      "In C, the order of evaluation of function arguments is unspecified. The modifications and accesses to a without a sequencing relationship result in undefined behavior.",
  },
  {
    id: 2,
    question: "What does the following declaration represent?",
    code: `int (*ptr)[10];`,
    options: [
      "An array of 10 integer pointers",
      "A pointer to an array of 10 integers",
      "A pointer to an integer",
      "A function returning an integer pointer",
    ],
    correctAnswer: 1,
    explanation:
      "The parentheses make ptr a pointer first. It points to an array containing 10 integers.",
  },
  {
    id: 3,
    question: "What is the output?",
    code: `int x = 10;
int *p = &x;
*p += 5;
printf("%d", x);`,
    options: ["10", "15", "5", "Address of x"],
    correctAnswer: 1,
    explanation:
      "The pointer p stores the address of x. Updating *p also updates x, so its value becomes 15.",
  },
  {
    id: 4,
    question: "Which statement about static local variables is correct?",
    code: `void test() {
    static int x = 0;
    x++;
    printf("%d ", x);
}`,
    options: [
      "x is recreated on every function call",
      "x retains its value between function calls",
      "x is accessible from every file",
      "x is automatically destroyed after each call",
    ],
    correctAnswer: 1,
    explanation:
      "A static local variable has static storage duration. It retains its value between calls, while its scope remains local to the function.",
  },
  {
    id: 5,
    question: "What is the output?",
    code: `char str[] = "HELLO";
printf("%zu", sizeof(str));`,
    options: ["5", "6", "4", "Depends on compiler"],
    correctAnswer: 1,
    explanation:
      "The array contains five characters plus the terminating null character '\\0', so its size is 6 bytes.",
  },
  {
    id: 6,
    question: "Which is the correct way to dynamically allocate memory for 10 integers?",
    code: `int *p = ?;`,
    options: [
      "malloc(10)",
      "malloc(10 * sizeof(int))",
      "malloc(sizeof(10 * int))",
      "alloc(10 * sizeof(int))",
    ],
    correctAnswer: 1,
    explanation:
      "malloc needs the total number of bytes. Multiplying 10 by sizeof(int) allocates enough space for 10 integers.",
  },
  {
    id: 7,
    question: "What is the output?",
    code: `int arr[] = {10, 20, 30, 40};
int *p = arr;
printf("%d", *(p + 2));`,
    options: ["10", "20", "30", "40"],
    correctAnswer: 2,
    explanation:
      "Array indexing starts at zero. p + 2 points to the third element, which is 30.",
  },
  {
    id: 8,
    question: "Which statement about a union in C is correct?",
    options: [
      "Every member has separate memory",
      "All members share the same memory location",
      "A union cannot contain different data types",
      "A union always occupies the sum of member sizes",
    ],
    correctAnswer: 1,
    explanation:
      "Union members share the same memory region. The union's size is sufficient for its largest member, including any required padding.",
  },
  {
    id: 9,
    question: "What is the output?",
    code: `int x = 10;
int y = 20;
int *p = &x;
p = &y;
printf("%d", *p);`,
    options: ["10", "20", "Address of y", "Garbage value"],
    correctAnswer: 1,
    explanation:
      "After p = &y, the pointer points to y. Dereferencing p gives the value stored in y, which is 20.",
  },
  {
    id: 10,
    question: "Which function is used to release dynamically allocated memory?",
    options: ["delete()", "remove()", "free()", "clear()"],
    correctAnswer: 2,
    explanation:
      "free() releases memory previously allocated dynamically using functions such as malloc(), calloc(), or realloc().",
  },
];