import type { CodingProblem, Quiz, Subject, Topic } from "../types";

export const subjects: Subject[] = [
  { id: "java", title: "Java", category: "Programming", description: "Learn Java fundamentals and object-oriented design from beginner to advanced practice.", icon: "coffee", color: "violet" },
  { id: "python", title: "Python", category: "Programming", description: "Build problem-solving confidence with Python from syntax basics to real-world automation.", icon: "terminal", color: "blue" },
  { id: "c", title: "C Programming", category: "Programming", description: "Understand low-level logic, pointers, memory management, and structured programming.", icon: "cpu", color: "orange" },
  { id: "cpp", title: "C++ Programming", category: "Programming", description: "Master modern C++ concepts, OOP, STL, and performance-oriented programming.", icon: "binary", color: "pink" },
  { id: "dsa", title: "Data Structures & Algorithms", category: "Data Structures", description: "Strengthen algorithmic thinking with arrays, graphs, trees, and optimization patterns.", icon: "binary", color: "indigo" },
  { id: "sql", title: "SQL & Database Programming", category: "Programming", description: "Design clean queries, schema logic, and database-driven application thinking.", icon: "database", color: "teal" },
];

const topic = (
  id: string,
  subjectId: string,
  title: string,
  description: string,
  difficulty: Topic["difficulty"],
  minutes: number,
  prerequisites: string[] = [],
  notesUrl = "https://developer.mozilla.org/en-US/docs/Learn",
  practiceUrl = "https://www.geeksforgeeks.org/",
): Topic => ({
  id,
  subjectId,
  title,
  description,
  difficulty,
  minutes,
  prerequisites,
  videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} ${subjectId} tutorial`)}`,
  notesUrl,
  practiceUrl,
});

const javaRoadmap: Topic[] = [
  topic("java-intro", "java", "Introduction to Java", "Understand what Java is, why it is used, and how it powers enterprise and backend applications.", "Beginner", 35),
  topic("java-features", "java", "Features of Java", "Review platform independence, memory management, security, and object-oriented design fundamentals.", "Beginner", 30, ["java-intro"], "https://docs.oracle.com/javase/tutorial/"),
  topic("java-jdk-jre-jvm", "java", "JDK, JRE, and JVM", "Compare the Java toolchain and runtime model to understand how code is compiled and executed.", "Beginner", 35, ["java-features"], "https://docs.oracle.com/javase/specs/"),
  topic("java-installation", "java", "Installing Java and setting up the IDE", "Install JDK, configure the IDE, and create a working Java development environment.", "Beginner", 40, ["java-jdk-jre-jvm"], "https://www.oracle.com/java/technologies/downloads/"),
  topic("java-first-program", "java", "First Java Program", "Write, compile, and run your first Java class and understand the program lifecycle.", "Beginner", 45, ["java-installation"], "https://docs.oracle.com/javase/tutorial/getStarted/index.html"),
  topic("java-structure", "java", "Java Program Structure", "Understand packages, classes, methods, statements, and class-based organization.", "Beginner", 35, ["java-first-program"], "https://docs.oracle.com/javase/tutorial/java/javaOO/"),
  topic("java-variables", "java", "Variables and Data Types", "Learn primitive data types, variable declarations, assignment, and type safety.", "Beginner", 45, ["java-structure"], "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html"),
  topic("java-casting", "java", "Type Casting", "Practice implicit and explicit conversion with numeric and reference types.", "Beginner", 35, ["java-variables"], "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/conversion.html"),
  topic("java-operators", "java", "Operators", "Use arithmetic, relational, logical, assignment, and unary operators confidently.", "Beginner", 40, ["java-casting"], "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html"),
  topic("java-input-output", "java", "Input and Output with Scanner", "Read values from users and format output with print, println, and printf.", "Beginner", 40, ["java-operators"], "https://docs.oracle.com/javase/tutorial/essential/io/"),
  topic("java-control", "java", "Control Statements", "Apply if, switch, loops, and decision structure to solve everyday logic problems.", "Intermediate", 60, ["java-input-output"], "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html"),
  topic("java-arrays", "java", "Arrays and Strings", "Work with fixed-length collections and text processing using String and array techniques.", "Intermediate", 55, ["java-control"], "https://docs.oracle.com/javase/tutorial/java/data/"),
  topic("java-oop-core", "java", "Classes, Objects, and OOP", "Use classes, constructors, methods, and instances to model real-world problems.", "Intermediate", 65, ["java-arrays"], "https://docs.oracle.com/javase/tutorial/java/javaOO/"),
  topic("java-encapsulation", "java", "Encapsulation, Inheritance, and Polymorphism", "Apply access modifiers, inheritance, overriding, and dynamic method dispatch.", "Intermediate", 70, ["java-oop-core"], "https://docs.oracle.com/javase/tutorial/java/IandI/"),
  topic("java-exception", "java", "Exception Handling", "Read exceptions, handle errors with try-catch, and create clean failure paths.", "Intermediate", 50, ["java-encapsulation"], "https://docs.oracle.com/javase/tutorial/essential/exceptions/"),
  topic("java-collections-framework", "java", "Collections Framework", "Choose list, set, and map implementations for practical Java programs.", "Intermediate", 60, ["java-exception"], "https://docs.oracle.com/javase/tutorial/collections/"),
  topic("java-generics", "java", "Generics and Streams", "Write reusable code with type safety and process data using the Stream API.", "Advanced", 55, ["java-collections-framework"], "https://docs.oracle.com/javase/tutorial/java/generics/"),
  topic("java-threads", "java", "Multithreading and Concurrency", "Create threads, manage lifecycle, and understand synchronization basics.", "Advanced", 65, ["java-generics"], "https://docs.oracle.com/javase/tutorial/essential/concurrency/"),
  topic("java-jdbc", "java", "JDBC and Databases", "Connect Java applications to databases and perform CRUD operations using JDBC.", "Advanced", 70, ["java-threads"], "https://docs.oracle.com/javase/tutorial/jdbc/"),
  topic("java-spring", "java", "Spring Boot Fundamentals", "Practice enterprise Java with dependency injection, REST APIs, and modern backend flow.", "Advanced", 80, ["java-jdbc"], "https://spring.io/projects/spring-boot"),
];

const pythonRoadmap: Topic[] = [
  topic("python-intro", "python", "Introduction to Python", "Understand why Python is loved for readability, automation, and rapid development.", "Beginner", 30),
  topic("python-installation", "python", "Installation and IDE Setup", "Install Python, configure a code editor, and verify your environment works.", "Beginner", 30, ["python-intro"], "https://www.python.org/about/gettingstarted/"),
  topic("python-syntax", "python", "First Python Program", "Write a working script, print output, and understand Python syntax basics.", "Beginner", 35, ["python-installation"], "https://docs.python.org/3/tutorial/introduction.html"),
  topic("python-variables", "python", "Variables, Types, and Operators", "Explore strings, integers, floats, booleans, and operator precedence.", "Beginner", 45, ["python-syntax"], "https://docs.python.org/3/library/stdtypes.html"),
  topic("python-control", "python", "Control Flow", "Check conditions with if statements and repeat tasks with loops.", "Beginner", 50, ["python-variables"], "https://docs.python.org/3/tutorial/controlflow.html"),
  topic("python-functions", "python", "Functions and Modules", "Create reusable functions, understand scope, and organize code with modules.", "Intermediate", 55, ["python-control"], "https://docs.python.org/3/tutorial/modules.html"),
  topic("python-data-structures", "python", "Lists, Tuples, and Dictionaries", "Store and process data with Python’s built-in collections.", "Intermediate", 60, ["python-functions"], "https://docs.python.org/3/tutorial/datastructures.html"),
  topic("python-strings", "python", "String Methods and Manipulation", "Solve real-world text problems with slicing, methods, and pattern matching.", "Intermediate", 50, ["python-data-structures"], "https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str"),
  topic("python-oop", "python", "Object-Oriented Python", "Use classes, objects, constructors, inheritance, and encapsulation.", "Intermediate", 65, ["python-strings"], "https://docs.python.org/3/tutorial/classes.html"),
  topic("python-file-handling", "python", "File Handling", "Read and write files, process CSVs, and work with JSON data.", "Intermediate", 45, ["python-oop"], "https://docs.python.org/3/tutorial/inputoutput.html"),
  topic("python-exceptions", "python", "Exceptions and Debugging", "Handle runtime issues gracefully and debug Python programs effectively.", "Intermediate", 40, ["python-file-handling"], "https://docs.python.org/3/tutorial/errors.html"),
  topic("python-libraries", "python", "Libraries and APIs", "Use packages like requests, pandas, and standard library modules in practice.", "Advanced", 60, ["python-exceptions"], "https://pypi.org/"),
  topic("python-automation", "python", "Automation and Scripting", "Apply Python to everyday tasks like scraping, file processing, and automation.", "Advanced", 70, ["python-libraries"], "https://www.python.org/doc/"),
];

const cRoadmap: Topic[] = [
  topic("c-intro", "c", "Introduction to C Programming", "Learn what C is, why it matters, and where it is used in system and embedded development.", "Beginner", 35),
  topic("c-setup", "c", "Setup and First Program", "Install the compiler, configure your environment, and run your first C program.", "Beginner", 35, ["c-intro"], "https://en.wikipedia.org/wiki/C_(programming_language)"),
  topic("c-syntax", "c", "C Syntax and Structure", "Understand headers, statements, functions, and the structure of a C program.", "Beginner", 40, ["c-setup"], "https://www.tutorialspoint.com/cprogramming/index.htm"),
  topic("c-operators", "c", "Variables, Operators, and Expressions", "Use arithmetic, relational, logical, and bitwise operators in C.", "Beginner", 45, ["c-syntax"], "https://www.geeksforgeeks.org/c-operators/"),
  topic("c-control", "c", "Control Statements", "Apply if, switch, loops, and branching logic to build decision-based programs.", "Beginner", 60, ["c-operators"], "https://www.programiz.com/c-programming/c-if-else-switch"),
  topic("c-arrays", "c", "Arrays and Strings", "Work with collections, string manipulation, and indexed data structures.", "Intermediate", 60, ["c-control"], "https://www.geeksforgeeks.org/strings-in-c/"),
  topic("c-functions", "c", "Functions and Recursion", "Break programs into reusable functions and solve recursive problems.", "Intermediate", 60, ["c-arrays"], "https://www.geeksforgeeks.org/functions-in-c/"),
  topic("c-pointers", "c", "Pointers and Memory", "Understand addresses, pointer arithmetic, memory references, and safe usage.", "Intermediate", 75, ["c-functions"], "https://www.geeksforgeeks.org/pointers-in-c-and-c-set-1-introduction/"),
  topic("c-structs", "c", "Structures and Unions", "Group related data with structs and model records effectively.", "Intermediate", 50, ["c-pointers"], "https://www.tutorialspoint.com/cprogramming/c_structures.htm"),
  topic("c-files", "c", "File Handling", "Read and write files, manage text data, and persist program output.", "Intermediate", 45, ["c-structs"], "https://www.geeksforgeeks.org/file-input-output-in-c/"),
  topic("c-memory", "c", "Dynamic Memory Allocation", "Use malloc, calloc, realloc, and free to manage runtime memory correctly.", "Advanced", 65, ["c-files"], "https://www.geeksforgeeks.org/dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc/"),
  topic("c-project", "c", "Mini Project and Debugging", "Build a small C project and practice debugging memory, logic, and I/O issues.", "Advanced", 80, ["c-memory"], "https://www.learn-c.org/"),
];

const cppRoadmap: Topic[] = [
  topic("cpp-intro", "cpp", "Introduction to C++", "Learn the goals of C++, why it is used in performance-critical systems, and its syntax roots.", "Beginner", 35),
  topic("cpp-setup", "cpp", "Installation and IDE Setup", "Install a modern C++ toolchain and configure a working editor or IDE.", "Beginner", 30, ["cpp-intro"], "https://isocpp.org/get-started"),
  topic("cpp-basics", "cpp", "Variables, Types, and Operators", "Review type system fundamentals and common expressions in C++.", "Beginner", 45, ["cpp-setup"], "https://en.cppreference.com/w/cpp/language"),
  topic("cpp-control", "cpp", "Control Statements", "Use decision statements and loops to model essential logic in C++.", "Beginner", 55, ["cpp-basics"], "https://www.geeksforgeeks.org/cpp-control-structures/"),
  topic("cpp-functions", "cpp", "Functions and References", "Create reusable functions, pass arguments efficiently, and use references carefully.", "Intermediate", 60, ["cpp-control"], "https://www.geeksforgeeks.org/references-in-c/"),
  topic("cpp-oop", "cpp", "Classes and Objects", "Build programs using classes, constructors, access control, and encapsulation.", "Intermediate", 70, ["cpp-functions"], "https://www.learncpp.com/cpp-tutorial/classes-and-class-members/"),
  topic("cpp-inheritance", "cpp", "Inheritance and Composition", "Model is-a and has-a relationships with inheritance, composition, and constructors.", "Intermediate", 65, ["cpp-oop"], "https://www.tutorialspoint.com/cplusplus/cpp_inheritance.htm"),
  topic("cpp-polymorphism", "cpp", "Polymorphism and Virtual Functions", "Use dynamic dispatch, abstract base classes, and runtime behavior.", "Intermediate", 70, ["cpp-inheritance"], "https://www.geeksforgeeks.org/polymorphism-in-c/"),
  topic("cpp-templates", "cpp", "Templates and Generic Programming", "Create reusable generic code for broader type support and cleaner APIs.", "Advanced", 60, ["cpp-polymorphism"], "https://www.learncpp.com/cpp-tutorial/function-templates/"),
  topic("cpp-stl", "cpp", "Standard Template Library", "Use vectors, maps, sets, algorithms, and iterators in real code.", "Advanced", 80, ["cpp-templates"], "https://cplusplus.com/reference/stl/"),
  topic("cpp-exceptions", "cpp", "Exception Handling", "Handle errors cleanly and manage failure states in C++ programs.", "Advanced", 45, ["cpp-stl"], "https://www.tutorialspoint.com/cplusplus/cpp_exceptions_handling.htm"),
  topic("cpp-project", "cpp", "Real-World C++ Project", "Combine OOP, STL, and file handling into a complete mini-project.", "Advanced", 90, ["cpp-exceptions"], "https://www.learncpp.com/"),
];

const dsaRoadmap: Topic[] = [
  topic("complexity", "dsa", "Time and space complexity", "Estimate algorithm efficiency with Big O notation.", "Beginner", 30, []),
  topic("arrays", "dsa", "Arrays", "Solve array traversal, prefix sum, and two-pointer problems.", "Beginner", 45, ["complexity"]),
  topic("strings", "dsa", "Strings", "Practice string traversal, matching, and manipulation.", "Beginner", 35, ["arrays"]),
  topic("search-sort", "dsa", "Searching and sorting", "Apply binary search and foundational sorting algorithms.", "Intermediate", 55, ["arrays"]),
  topic("recursion", "dsa", "Recursion", "Break problems into smaller subproblems and base cases.", "Intermediate", 45, ["search-sort"]),
  topic("linked-lists", "dsa", "Linked lists", "Understand nodes, pointers, and common list operations.", "Intermediate", 45, ["recursion"]),
  topic("stacks-queues", "dsa", "Stacks and queues", "Model ordered operations with stacks and queues.", "Intermediate", 40, ["linked-lists"]),
  topic("hashing", "dsa", "Hashing", "Use hash maps and sets to improve lookup efficiency.", "Intermediate", 35, ["stacks-queues"]),
  topic("trees", "dsa", "Trees and BSTs", "Traverse trees and reason about binary search trees.", "Intermediate", 55, ["hashing"]),
  topic("heaps", "dsa", "Heaps", "Use priority queues to efficiently retrieve extrema.", "Intermediate", 40, ["trees"]),
  topic("graphs", "dsa", "Graphs", "Represent graphs and practice BFS and DFS.", "Advanced", 60, ["heaps"]),
  topic("greedy", "dsa", "Greedy algorithms", "Build solutions through locally optimal choices.", "Advanced", 45, ["graphs"]),
  topic("backtracking", "dsa", "Backtracking", "Explore decision trees and prune invalid choices.", "Advanced", 55, ["greedy"]),
  topic("dynamic-programming", "dsa", "Dynamic programming", "Recognize overlapping subproblems and optimize with memoization.", "Advanced", 70, ["backtracking"]),
];

const sqlRoadmap: Topic[] = [
  topic("sql-intro", "sql", "Introduction to SQL and Databases", "Understand what relational databases are and why SQL is essential for data work.", "Beginner", 35),
  topic("sql-schema", "sql", "Schema Design and Tables", "Create tables, define columns, and model relationships using primary keys and constraints.", "Beginner", 40, ["sql-intro"], "https://www.postgresql.org/docs/current/ddl.html"),
  topic("sql-select", "sql", "SELECT, WHERE, and ORDER BY", "Retrieve rows, filter data, and sort results with confidence.", "Beginner", 45, ["sql-schema"], "https://www.postgresql.org/docs/current/tutorial-select.html"),
  topic("sql-joins", "sql", "Joins and Relationships", "Combine data from multiple tables using inner, left, right, and self joins.", "Intermediate", 55, ["sql-select"], "https://www.postgresql.org/docs/current/tutorial-join.html"),
  topic("sql-aggregation", "sql", "Aggregation and Grouping", "Use COUNT, SUM, AVG, MIN, MAX, and GROUP BY to summarize data.", "Intermediate", 55, ["sql-joins"], "https://www.postgresql.org/docs/current/functions-aggregate.html"),
  topic("sql-subqueries", "sql", "Subqueries and Nested Logic", "Solve advanced filtering and reporting challenges with nested queries.", "Intermediate", 60, ["sql-aggregation"], "https://www.postgresql.org/docs/current/functions-subquery.html"),
  topic("sql-normalization", "sql", "Normalization and Data Design", "Reduce redundancy, improve consistency, and design scalable relational models.", "Intermediate", 50, ["sql-schema"], "https://www.postgresql.org/docs/current/ddl-constraints.html"),
  topic("sql-indexes", "sql", "Indexes and Performance", "Improve lookup speed using indexes and understand how query execution is affected.", "Intermediate", 50, ["sql-normalization"], "https://www.postgresql.org/docs/current/indexes.html"),
  topic("sql-views", "sql", "Views and Transactions", "Create reusable saved queries and manage atomic transactions safely.", "Advanced", 60, ["sql-indexes"], "https://www.postgresql.org/docs/current/tutorial-transactions.html"),
  topic("sql-constraints", "sql", "Constraints and Data Integrity", "Protect data accuracy with NOT NULL, UNIQUE, CHECK, and foreign keys.", "Advanced", 45, ["sql-views"], "https://www.postgresql.org/docs/current/ddl-constraints.html"),
  topic("sql-practice", "sql", "SQL Practice and Real Queries", "Solve end-to-end database questions using filters, joins, grouping, and reporting.", "Advanced", 75, ["sql-constraints"], "https://www.w3schools.com/sql/"),
];

export const topics: Topic[] = [
  ...javaRoadmap,
  ...pythonRoadmap,
  ...cRoadmap,
  ...cppRoadmap,
  ...dsaRoadmap,
  ...sqlRoadmap,
];

export const problems: CodingProblem[] = [
  { id: "two-sum", title: "Two Sum", topicId: "arrays", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/two-sum/" },
  { id: "best-time-stock", title: "Best Time to Buy and Sell Stock", topicId: "arrays", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { id: "valid-parentheses", title: "Valid Parentheses", topicId: "stacks-queues", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/valid-parentheses/" },
  { id: "merge-intervals", title: "Merge Intervals", topicId: "search-sort", difficulty: "Medium", platform: "LeetCode", url: "https://leetcode.com/problems/merge-intervals/" },
  { id: "reverse-list", title: "Reverse Linked List", topicId: "linked-lists", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-linked-list/" },
  { id: "group-anagrams", title: "Group Anagrams", topicId: "hashing", difficulty: "Medium", platform: "LeetCode", url: "https://leetcode.com/problems/group-anagrams/" },
  { id: "max-depth-tree", title: "Maximum Depth of Binary Tree", topicId: "trees", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
  { id: "number-islands", title: "Number of Islands", topicId: "graphs", difficulty: "Medium", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-islands/" },
  { id: "climbing-stairs", title: "Climbing Stairs", topicId: "dynamic-programming", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/climbing-stairs/" },
  { id: "median-arrays", title: "Median of Two Sorted Arrays", topicId: "search-sort", difficulty: "Hard", platform: "LeetCode", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
  { id: "java-palindrome", title: "Palindrome Number", topicId: "java-variables", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/palindrome-number/" },
  { id: "python-anagram", title: "Valid Anagram", topicId: "python-data-structures", difficulty: "Easy", platform: "LeetCode", url: "https://leetcode.com/problems/valid-anagram/" },
  { id: "c-merge-sort", title: "Merge Sort", topicId: "search-sort", difficulty: "Medium", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/merge-sort/" },
  { id: "cpp-vector", title: "Vector Basics", topicId: "cpp-stl", difficulty: "Easy", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/vector-in-cpp-stl/" },
  { id: "sql-join-practice", title: "Join Practice", topicId: "sql-joins", difficulty: "Medium", platform: "LeetCode", url: "https://leetcode.com/problems/department-top-three-salaries/" },
];

export const quizzes: Quiz[] = [
  { id: "java-quiz", title: "Java essentials", subjectId: "java", minutes: 8, questions: [
    { prompt: "Which keyword creates a subclass in Java?", options: ["implements", "extends", "inherits", "super"], answer: 1, explanation: "A class uses `extends` to inherit from another class." },
    { prompt: "Which collection does not allow duplicate elements?", options: ["ArrayList", "LinkedList", "HashSet", "Vector"], answer: 2, explanation: "Set implementations such as HashSet store unique elements." },
    { prompt: "What is the default value of an instance boolean field?", options: ["true", "false", "null", "0"], answer: 1, explanation: "Java initializes boolean instance fields to false." },
  ] },
  { id: "python-quiz", title: "Python fundamentals", subjectId: "python", minutes: 8, questions: [
    { prompt: "Which statement correctly defines a function in Python?", options: ["func add():", "def add():", "function add():", "method add()"], answer: 1, explanation: "Python functions are created using the `def` keyword." },
    { prompt: "What is the output of `len([1, 2, 3])`?", options: ["2", "3", "4", "6"], answer: 1, explanation: "The list has three elements, so its length is 3." },
    { prompt: "Which data type is mutable?", options: ["string", "tuple", "list", "int"], answer: 2, explanation: "Lists are mutable, unlike tuples and strings." },
  ] },
  { id: "c-quiz", title: "C programming basics", subjectId: "c", minutes: 8, questions: [
    { prompt: "Which symbol is used to get the address of a variable in C?", options: ["*", "&", "%", "#"], answer: 1, explanation: "The `&` operator returns the memory address of a variable." },
    { prompt: "What is the correct way to declare a function that returns an integer?", options: ["int sum();", "function int sum();", "return int sum();", "sum() int;"], answer: 0, explanation: "Functions in C are declared with a return type before the name." },
    { prompt: "Which loop guarantees execution at least once?", options: ["for", "while", "do-while", "if"], answer: 2, explanation: "A do-while loop executes the body before checking the condition." },
  ] },
  { id: "cpp-quiz", title: "C++ foundations", subjectId: "cpp", minutes: 8, questions: [
    { prompt: "Which feature supports runtime polymorphism in C++?", options: ["friend function", "virtual function", "static method", "namespace"], answer: 1, explanation: "Virtual functions enable polymorphic behavior at runtime." },
    { prompt: "Which container keeps unique values automatically?", options: ["vector", "queue", "set", "stack"], answer: 2, explanation: "std::set stores unique elements in sorted order." },
    { prompt: "What is the main purpose of a constructor?", options: ["Destroy an object", "Create and initialize an object", "Call a base class method", "Define a namespace"], answer: 1, explanation: "A constructor initializes a newly created object." },
  ] },
  { id: "dsa-quiz", title: "DSA foundations", subjectId: "dsa", minutes: 8, questions: [
    { prompt: "What is the average lookup complexity of a hash table?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 0, explanation: "Hash tables provide average constant-time lookup, assuming a good hash distribution." },
    { prompt: "Which traversal visits a binary search tree in sorted order?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: 1, explanation: "Inorder traversal visits left subtree, node, then right subtree." },
    { prompt: "Which data structure is typically used by BFS?", options: ["Stack", "Queue", "Heap", "Set"], answer: 1, explanation: "A queue processes graph neighbors in breadth-first order." },
  ] },
  { id: "sql-quiz", title: "SQL query basics", subjectId: "sql", minutes: 8, questions: [
    { prompt: "Which clause filters rows before grouping?", options: ["HAVING", "WHERE", "ORDER BY", "LIMIT"], answer: 1, explanation: "WHERE filters individual rows before the GROUP BY operation." },
    { prompt: "Which join keeps all rows from the left table?", options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"], answer: 1, explanation: "A LEFT JOIN preserves every row from its left input." },
    { prompt: "Which function counts rows?", options: ["SUM(*)", "COUNT(*)", "TOTAL(*)", "ROWS(*)"], answer: 1, explanation: "COUNT(*) counts the rows in a result set." },
  ] },
];

export const badges = [
  { id: "first-lesson", title: "First Lesson", icon: "book-open", description: "Complete your first roadmap topic." },
  { id: "first-problem", title: "First Coding Problem", icon: "code-2", description: "Solve your first practice problem." },
  { id: "quiz-champion", title: "Quiz Champion", icon: "trophy", description: "Complete your first quiz." },
  { id: "streak-7", title: "7-Day Streak", icon: "flame", description: "Study on seven consecutive days." },
  { id: "streak-30", title: "30-Day Streak", icon: "flame", description: "Study on thirty consecutive days." },
  { id: "hundred-problems", title: "100 Problems Solved", icon: "target", description: "Solve 100 coding practice problems." },
  { id: "dsa-explorer", title: "DSA Explorer", icon: "binary", description: "Complete five DSA topics." },
  { id: "dbms-master", title: "DBMS Master", icon: "database", description: "Complete every database topic." },
];
