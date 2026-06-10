import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const javaTopics: Topic[] = [
  buildTopic('history-features', 'History and Features of Java', `Java was created by James Gosling at Sun Microsystems (1991, released 1995) originally named "Oak" for embedded systems. Renamed Java (coffee-inspired). Oracle acquired Sun in 2010.

Key features: (1) Platform independent (WORA via bytecode/JVM), (2) Object-oriented, (3) Simple (no pointers arithmetic, automatic memory), (4) Secure (bytecode verifier, sandbox), (5) Robust (strong typing, exception handling, GC), (6) Multithreaded, (7) Distributed (RMI, networking built-in), (8) High performance (JIT compiler), (9) Dynamic (runtime class loading, reflection).`, 'Java by Gosling 1995; WORA, OOP, secure, multithreaded, GC.', [
    ['Java', 'High-level, object-oriented, platform-independent language running on JVM'],
    ['WORA', 'Write Once Run Anywhere — compile to bytecode, run on any JVM'],
  ], [
    ['Who created Java and when?', 'James Gosling at Sun Microsystems. Development started 1991 (Project Green/Oak), publicly released 1995. Designed for interactive TV, pivoted to internet applets and enterprise.', 'easy'],
    ['List 8 features of Java.', 'Platform independent, object-oriented, simple (no explicit pointers), secure, robust (exceptions+GC), multithreaded, distributed, high performance (JIT), dynamic (reflection).', 'medium'],
    ['Why is Java called platform independent?', 'Source compiles to bytecode (.class), not machine code. JVM on each OS interprets/JIT-compiles bytecode to native code. Same .class runs on Windows, Linux, Mac without recompilation.', 'easy'],
  ], [
    ['What was Java originally named?', 'Oak — renamed to Java before public release.'],
  ], { revisionNotes: 'Gosling 1995 Sun→Oracle 2010. Features: WORA, OOP, GC, threads, secure.' }),

  buildTopic('class-object', 'Class and Object', `Class is a blueprint/template defining attributes (fields) and behaviors (methods). Object is an instance of a class created at runtime using new keyword.

Example: class Car { String brand; void drive() {} } — Car is class. Car myCar = new Car(); — myCar is object.

Memory: object created on heap, reference variable on stack. new allocates memory and calls constructor.`, 'Class=blueprint. Object=instance via new. Fields+methods.', [
    ['Class', 'Blueprint defining structure and behavior that objects are created from'],
    ['Object', 'Runtime instance of a class with actual state values'],
    ['Instantiation', 'Process of creating object from class using new keyword'],
  ], [
    ['Difference between class and object?', 'Class: compile-time template, one definition. Object: runtime instance with actual values, many objects per class. Analogy: class=car design, object=your specific red Maruti.', 'easy'],
    ['What does new keyword do?', 'Allocates heap memory for object, calls constructor to initialize, returns reference. Without new, only reference declared — no object exists.', 'medium'],
    ['How many objects can one class create?', 'Unlimited — each new allocates separate heap memory. Objects independent unless static members shared.', 'easy'],
  ], {
    codeExamples: [{ title: 'Class and Object', code: `class Car {
    String brand;
    int speed;
    void accelerate() { speed += 10; }
}
Car c1 = new Car();  // object created
c1.brand = "Maruti";
c1.accelerate();
System.out.println(c1.brand + " " + c1.speed);`, explanation: 'Car is class (blueprint); c1 is object (instance) with its own field values.' }],
  }),

  buildTopic('constructor', 'Constructor', `Constructor is special method with same name as class, no return type, called automatically when object created. Initializes object state.

Types: Default (no-arg, provided if none defined), Parameterized (accepts arguments), Copy (creates from another object — must be written manually in Java).

Rules: Same name as class, no return type, can be overloaded, if no constructor defined compiler adds default no-arg.`, 'Constructor initializes object; same name as class; no return type.', [
    ['Constructor', 'Special method invoked when object is created to initialize instance variables'],
    ['Constructor Overloading', 'Multiple constructors with different parameter lists in same class'],
  ], [
    ['Rules for constructors in Java?', 'Same name as class, no return type (not even void), called automatically on new, can overload, cannot be inherited/overridden (only called via super()).', 'medium'],
    ['Difference between constructor and method?', 'Constructor: same name as class, no return type, called once at creation, cannot be final/static. Method: any name, has return type, called anytime, can be static/final.', 'medium'],
    ['What is constructor chaining?', 'Calling another constructor from constructor using this() (same class) or super() (parent class). this() or super() must be first statement.', 'hard'],
  ], {
    codeExamples: [{ title: 'Parameterized Constructor', code: `class Student {
    String name; int roll;
    Student(String n, int r) { name = n; roll = r; }
    Student() { this("Unknown", 0); } // chaining
}`, explanation: 'Parameterized sets fields. Default delegates via this().' }],
  }),

  buildTopic('this-super', 'this and super Keywords', `this: refers to current object instance. Uses: (1) distinguish instance variable from parameter (this.name = name), (2) call another constructor this(), (3) pass current object as argument, (4) return current object.

super: refers to immediate parent class. Uses: (1) access parent field/method hidden by child, (2) call parent constructor super() — must be first line in constructor.`, 'this=current object. super=parent class. Constructor chaining.', [
    ['this', 'Reference to current class instance'],
    ['super', 'Reference to immediate parent class instance'],
  ], [
    ['Uses of this keyword?', 'Resolve naming conflicts (this.x = x), constructor chaining this(), pass current object, return this for method chaining.', 'easy'],
    ['When is super() called?', 'Implicitly as first line of every constructor if not written. Explicit super(args) must be first statement to call parent constructor.', 'medium'],
    ['Can we use this() and super() together?', 'No — both must be first statement. Choose one: this() calls sibling constructor, super() calls parent constructor.', 'medium'],
  ], {
    codeExamples: [{ title: 'this and super', code: `class Parent {
    String name = "Parent";
    Parent() { System.out.println("Parent ctor"); }
}
class Child extends Parent {
    String name = "Child";
    Child() {
        super();              // calls Parent() — must be first line
        System.out.println(super.name); // Parent
        System.out.println(this.name);  // Child
    }
    void setName(String name) {
        this.name = name;     // this distinguishes field from parameter
    }
}`, explanation: 'super() calls parent constructor; this refers to current object.' }],
  }),

  buildTopic('static-final', 'static and final Keywords', `static: belongs to class not instance. static variable — one copy shared by all objects. static method — called without object, cannot access non-static members directly. static block — runs once when class loaded.

final: variable — constant (must initialize, cannot reassign). method — cannot be overridden. class — cannot be inherited (e.g., String, Integer).

static final together: class constants like Math.PI.`, 'static=class level. final=constant/cannot override/cannot inherit.', [
    ['static', 'Belongs to class rather than any instance — shared across all objects'],
    ['final', 'Restricts modification — constant variable, non-overridable method, non-inheritable class'],
  ], [
    ['Can static method access non-static variable?', 'No directly — needs object reference because non-static belongs to instance. static method can only access static members without object.', 'medium'],
    ['Difference between static and instance variable?', 'static: one copy in method area, shared, accessed via ClassName.var. Instance: per object on heap, accessed via object.var.', 'medium'],
    ['Can we override static method?', 'No — method hiding occurs, not overriding. Call depends on reference type, not object type. @Override does not apply.', 'medium'],
  ], {
    comparisonTable: { headers: ['Keyword', 'Variable', 'Method', 'Class'], rows: [
      ['static', 'Shared by all objects', 'Call without object', 'Nested static class'],
      ['final', 'Constant', 'Cannot override', 'Cannot extend'],
    ]},
  }),

  buildTopic('packages-access', 'Packages and Access Modifiers', `Package groups related classes (java.util, java.io). import brings classes into scope. default package has no name.

Access modifiers: public (everywhere), protected (same package + subclasses), default/package (same package only), private (same class only).

Java file name must match public class name. One public class per file.`, 'Packages organize classes. public > protected > default > private.', [
    ['Package', 'Namespace mechanism grouping related classes and preventing naming conflicts'],
    ['public', 'Accessible from any class in any package'],
    ['private', 'Accessible only within declaring class'],
  ], [
    ['Order of access modifier restrictiveness?', 'private (most restrictive) < default < protected < public (least restrictive).', 'easy'],
    ['What is default access?', 'No modifier — accessible only within same package. Also called package-private.', 'easy'],
    ['Why use packages?', 'Organize code, avoid name collisions (java.util.Date vs java.sql.Date), control access, easier maintenance.', 'medium'],
  ]),

  buildTopic('inheritance', 'Inheritance', `Inheritance: child class (subclass) acquires fields and methods of parent (superclass). extends keyword. IS-A relationship. Dog extends Animal.

Types: Single (one parent — Java supports), Multilevel (A→B→C), Hierarchical (one parent many children). Multiple inheritance of classes NOT supported (diamond problem) — use interfaces.

Child can override methods, add new methods, call parent via super.`, 'extends for inheritance; single inheritance; IS-A relationship.', [
    ['Inheritance', 'Mechanism where child class acquires properties and behaviors of parent class'],
    ['extends', 'Keyword used to inherit from a parent class in Java'],
    ['Method Overriding', 'Subclass provides specific implementation of parent method with same signature'],
  ], [
    ['Why Java does not support multiple inheritance?', 'Diamond problem: if two parents have same method, child inherits ambiguity. Interfaces solve this — multiple inheritance of type.', 'medium'],
    ['Difference between IS-A and HAS-A?', 'IS-A: inheritance (Dog IS-A Animal). HAS-A: composition/aggregation (Car HAS-A Engine). Inheritance models IS-A.', 'easy'],
    ['Can private methods be overridden?', 'No — private methods not visible to subclass. Subclass can define same signature but it is new method, not override.', 'medium'],
  ], {
    codeExamples: [{ title: 'Inheritance with extends', code: `class Animal {
    void eat() { System.out.println("eating"); }
}
class Dog extends Animal {
    void bark() { System.out.println("woof"); }
    @Override
    void eat() { System.out.println("dog eating"); }
}
Dog d = new Dog();
d.eat();   // dog eating — overridden
d.bark();  // woof — own method`, explanation: 'Dog inherits eat() and overrides it; adds bark().' }],
  }),

  buildTopic('polymorphism', 'Polymorphism', `Polymorphism = many forms. Compile-time (static): method overloading — same name, different parameters. Runtime (dynamic): method overriding — JVM calls method based on actual object type.

Upcasting: Parent p = new Child(); — allowed. Downcasting: Child c = (Child) p; — requires instanceof check.

Dynamic dispatch: JVM uses method table (vtable) to resolve overridden methods at runtime.`, 'Overloading=compile-time. Overriding=runtime dynamic dispatch.', [
    ['Compile-time Polymorphism', 'Method overloading — compiler selects method based on arguments at compile time'],
    ['Runtime Polymorphism', 'Method overriding — JVM selects method based on actual object type at runtime'],
  ], [
    ['Explain runtime polymorphism with example.', 'Animal a = new Dog(); a.speak(); — reference type Animal, object type Dog. JVM calls Dog.speak() at runtime. Enables flexible, extensible code — work with parent reference, behavior depends on actual object.', 'medium'],
    ['What is dynamic method dispatch?', 'Mechanism where JVM resolves overridden method call at runtime based on actual object type, not reference type. Core of runtime polymorphism.', 'hard'],
    ['Difference between upcasting and downcasting?', 'Upcasting: child to parent — implicit, always safe. Downcasting: parent to child — explicit cast required, ClassCastException if wrong type. Use instanceof first.', 'medium'],
  ], {
    codeExamples: [{ title: 'Runtime Polymorphism', code: `class Animal { void speak() { System.out.println("..."); } }
class Dog extends Animal { void speak() { System.out.println("Bark"); } }
Animal a = new Dog();
a.speak(); // Bark — runtime dispatch`, explanation: 'JVM calls Dog.speak() despite Animal reference.' }],
  }),

  buildTopic('abstraction', 'Abstraction', `Abstraction hides implementation complexity, shows essential features. Achieved via abstract classes (0-100% abstraction) and interfaces (100% abstraction traditionally).

Abstract class: can have abstract methods (no body) and concrete methods, constructors, instance variables. Cannot instantiate — must extend.

Use when: IS-A relationship with shared code. Template for subclasses.`, 'Abstraction via abstract classes and interfaces; hide complexity.', [
    ['Abstraction', 'Hiding complex implementation details and exposing only essential functionality'],
    ['Abstract Class', 'Class that cannot be instantiated; may contain abstract and concrete methods'],
    ['Abstract Method', 'Method declared without body; subclass must provide implementation'],
  ], [
    ['Can abstract class have constructor?', 'Yes — called when subclass object created via super(). Cannot instantiate abstract class directly.', 'medium'],
    ['Can abstract class be final?', 'No — abstract class must be extended. final class cannot be extended. Contradiction.', 'easy'],
    ['When to use abstract class vs interface?', 'Abstract class: IS-A with shared code, constructors, state. Interface: CAN-DO capability, multiple inheritance of type, loose coupling. Java 8+ interfaces have default methods blurring distinction.', 'medium'],
  ], {
    codeExamples: [{ title: 'Abstract class', code: `abstract class Shape {
    abstract double area();  // no body — subclass must implement
    void display() { System.out.println("Shape"); }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    @Override double area() { return 3.14 * r * r; }
}
Shape s = new Circle(5);  // cannot: new Shape()
System.out.println(s.area());`, explanation: 'Abstract class cannot be instantiated; subclass implements area().' }],
  }),

  buildTopic('encapsulation', 'Encapsulation', `Encapsulation bundles data and methods, restricts direct field access via private modifier, exposes controlled access through public getters/setters.

Benefits: data hiding, validation in setters, flexibility to change implementation, reduces coupling.

JavaBean convention: private fields, public getX()/setX() methods.`, 'private fields + public getters/setters = encapsulation.', [
    ['Encapsulation', 'Bundling data and methods together while restricting direct access to internal state'],
    ['Getter/Setter', 'Public methods providing controlled read/write access to private fields'],
  ], [
    ['Why encapsulation important?', 'Protects data integrity (validation in setters), hides implementation, allows changing internal representation without affecting clients, enables maintenance and testing.', 'easy'],
    ['Is encapsulation only about private fields?', 'No — also about bundling related data and behavior in class, exposing minimal interface. package-private and protected also control access levels.', 'medium'],
  ], {
    codeExamples: [{ title: 'Encapsulation', code: `class Account {
    private double balance;
    public double getBalance() { return balance; }
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
}`, explanation: 'balance private — external code cannot set negative balance directly.' }],
  }),

  buildTopic('interfaces', 'Interfaces', `Interface defines contract — methods that implementing class must provide. interface keyword. implements keyword. All methods public abstract (implicit) before Java 8.

Java 8+: default methods (with body), static methods. Java 9+: private methods in interface.

Multiple interfaces: class A implements B, C. No constructor. Variables implicitly public static final.`, 'Interface=contract; multiple implementation; default methods Java 8+.', [
    ['Interface', 'Reference type defining method signatures that implementing classes must fulfill'],
    ['implements', 'Keyword indicating class provides implementations for interface methods'],
    ['Default Method', 'Interface method with body (Java 8+) — provides backward compatibility'],
  ], [
    ['Can interface have constructor?', 'No — interfaces cannot be instantiated. No constructor allowed.', 'easy'],
    ['Difference between abstract class and interface?', 'Abstract: single inheritance, constructors, instance fields, abstract+concrete methods. Interface: multiple inheritance, constants only, abstract/default/static methods, no constructors. Use interface for capability contracts.', 'medium'],
    ['What are default methods in interface?', 'Java 8+ methods with implementation in interface. Allows adding new methods without breaking existing implementers. Implementing class inherits default unless overrides.', 'medium'],
  ], {
    codeExamples: [{ title: 'Interface implementation', code: `interface Printable {
    void print();
    default void header() { System.out.println("---"); }
}
class Report implements Printable {
    public void print() { System.out.println("Report content"); }
}
Printable p = new Report();
p.header(); p.print();`, explanation: 'implements provides contract; default method inherited.' }],
  }),

  buildTopic('exception-handling', 'Exception Handling', `Exception is runtime error disrupting normal flow. Hierarchy: Throwable → Error (JVM serious, don't catch) and Exception → RuntimeException (unchecked) and checked exceptions (IOException, SQLException).

try-catch-finally: try risky code, catch handles exception, finally always executes. try-with-resources (Java 7): auto-closes AutoCloseable.

throw: explicitly throw exception. throws: declare checked exceptions on method signature.`, 'Checked vs unchecked exceptions; try-catch-finally; try-with-resources.', [
    ['Checked Exception', 'Exception that compiler requires handling — IOException, SQLException'],
    ['Unchecked Exception', 'RuntimeException subclasses — compiler does not enforce handling'],
    ['try-with-resources', 'Try block that automatically closes resources implementing AutoCloseable'],
  ], [
    ['Difference between throw and throws?', 'throw: explicitly throws exception object inside method. throws: declares exceptions method may throw — caller must handle. throw is statement, throws is clause in signature.', 'easy'],
    ['What is finally block?', 'Executes regardless of exception — cleanup code. If try returns and finally also returns, finally wins. With try-with-resources, prefer auto-close over finally for Closeable.', 'medium'],
    ['Checked vs unchecked exception debate?', 'Checked: forces handling but adds verbosity. Unchecked: cleaner code, errors surface at runtime. Modern frameworks (Spring) favor unchecked. SQLException, IOException remain checked.', 'hard'],
  ]),

  buildTopic('multithreading', 'Multithreading', `Thread enables concurrent execution. Create: extend Thread or implement Runnable (preferred). start() begins new thread; run() contains task — do not call run() directly.

Lifecycle: NEW, RUNNABLE, RUNNING, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.

synchronized prevents race conditions. wait()/notify() for inter-thread communication. java.util.concurrent: ExecutorService, locks, concurrent collections.`, 'Runnable preferred; synchronized; java.util.concurrent.', [
    ['Thread', 'Lightweight subprocess sharing process memory space'],
    ['synchronized', 'Keyword ensuring only one thread executes block/method at a time'],
    ['Runnable', 'Functional interface with run() — preferred way to define thread task'],
  ], [
    ['Difference between Thread and Runnable?', 'Thread is class — wastes inheritance. Runnable is interface — task separated from execution, works with thread pools, can extend other class.', 'easy'],
    ['What is deadlock?', 'Two threads circular wait for locks each holds. Prevention: lock ordering, timeout, avoid nested locks.', 'hard'],
    ['Difference between wait() and sleep()?', 'wait(): on object, releases lock, needs synchronized, notify wakes. sleep(): on Thread, keeps lock, time-based wake.', 'medium'],
  ]),

  buildTopic('arraylist', 'ArrayList', `ArrayList: resizable array implementation of List. Dynamic array — doubles capacity when full. O(1) get by index, O(1) amortized add at end, O(n) insert/delete in middle.

Not synchronized — use Collections.synchronizedList() or CopyOnWriteArrayList for threads. Initial capacity 10, grows 50% or 100% depending on version.

Better than array when size unknown or changes. Default choice for List.`, 'ArrayList: dynamic array, O(1) get, fast iteration.', [
    ['ArrayList', 'Resizable array implementation of List interface — fast random access'],
    ['Capacity', 'Internal array size — grows automatically when elements exceed capacity'],
  ], [
    ['ArrayList vs Array?', 'Array: fixed size. ArrayList: dynamic, built-in methods (add, remove, contains), cannot store primitives (use Integer). ArrayList preferred for collections.', 'easy'],
    ['How ArrayList grows internally?', 'When full, creates new larger array (typically 1.5x capacity), copies elements. Amortized O(1) append. Initial capacity 10 if not specified.', 'medium'],
    ['ArrayList vs Vector?', 'ArrayList: not synchronized, faster. Vector: synchronized (legacy), slower. Use ArrayList; use Collections.synchronizedList if thread safety needed.', 'medium'],
  ]),

  buildTopic('linkedlist', 'LinkedList', `LinkedList: doubly linked list implementing List and Deque. Node with prev, next, data. O(1) add/remove at head/tail, O(n) access by index.

More memory per element (pointers). No random access — must traverse. Good as queue/deque. Rarely faster than ArrayList for general List use.

Methods: addFirst, addLast, removeFirst, getFirst — Deque operations.`, 'LinkedList: doubly linked; O(1) head/tail ops; O(n) index access.', [
    ['LinkedList', 'Doubly linked list implementation of List and Deque interfaces'],
    ['Node', 'Element containing data and references to previous and next nodes'],
  ], [
    ['When to use LinkedList over ArrayList?', 'Frequent insertions/deletions at beginning or when using as Deque/Queue. ArrayList better for random access and iteration due to cache locality.', 'medium'],
    ['LinkedList vs ArrayList performance?', 'ArrayList usually faster for most operations due to CPU cache (contiguous memory). LinkedList only wins for specific head/tail operations.', 'medium'],
  ]),

  buildTopic('hashmap', 'HashMap', `HashMap: hash table based Map. Key-value pairs. O(1) average get/put. Not synchronized. Allows one null key, multiple null values. No ordering guarantee.

Internal: array of buckets, hashCode() for index, equals() for collision resolution. Java 8+: linked list → red-black tree when bucket > 8 elements.

Load factor 0.75 — resize doubles capacity. Key must implement hashCode() and equals() correctly.`, 'HashMap: O(1) avg; hashCode+equals; Java 8 treeify buckets.', [
    ['HashMap', 'Hash table based implementation of Map interface'],
    ['hashCode', 'Integer returned by object — determines bucket index in HashMap'],
    ['Collision', 'When two keys hash to same bucket — resolved by chaining or tree'],
  ], [
    ['How HashMap works internally?', 'hash(key) % capacity = bucket index. Store in bucket. Collision: linked list (tree if >8). get: hash, find bucket, equals() to find key. Resize when size > loadFactor * capacity.', 'hard'],
    ['Why override hashCode with equals?', 'Contract: equal objects must have same hashCode. Violation breaks HashMap — equal keys may land in different buckets, duplicates possible.', 'hard'],
    ['HashMap vs Hashtable?', 'HashMap: not synchronized, allows null key. Hashtable: synchronized, no nulls, legacy. Use ConcurrentHashMap for thread-safe map.', 'medium'],
  ]),

  buildTopic('hashset-treeset', 'HashSet and TreeSet', `HashSet: backed by HashMap (value is constant dummy). Unique elements, no order, O(1) add/contains. add() returns false if duplicate.

TreeSet: Red-Black tree. Sorted order (natural or Comparator). O(log n) operations. No null (NullPointerException). implements NavigableSet.

LinkedHashSet: maintains insertion order. Choose: HashSet (speed), TreeSet (sorted), LinkedHashSet (order).`, 'HashSet=unique O(1). TreeSet=sorted O(log n).', [
    ['HashSet', 'Set implementation using hash table — no duplicates, unordered'],
    ['TreeSet', 'Set implementation using Red-Black tree — sorted order'],
  ], [
    ['How HashSet stores unique elements?', 'Uses HashMap internally — element is key, dummy PRESENT object is value. add() uses HashMap.put — returns false if key exists.', 'medium'],
    ['HashSet vs TreeSet?', 'HashSet: O(1), unordered, allows one null. TreeSet: O(log n), sorted, no null. Choose based on need for ordering.', 'easy'],
  ]),

  buildTopic('treemap', 'TreeMap', `TreeMap: Red-Black tree based Map. Keys sorted (natural ordering or Comparator). O(log n) get/put/remove. NavigableMap — floorKey, ceilingKey, subMap.

No null keys. Slower than HashMap but provides sorted key iteration. Use when need range queries or sorted keys.`, 'TreeMap: sorted keys, Red-Black tree, O(log n).', [
    ['TreeMap', 'Map implementation maintaining keys in sorted order using Red-Black tree'],
    ['Comparator', 'Interface for custom sorting order — passed to TreeMap constructor'],
  ], [
    ['TreeMap vs HashMap?', 'TreeMap: sorted keys O(log n), no null key. HashMap: no order O(1) average, allows null key. TreeMap for sorted iteration; HashMap for speed.', 'medium'],
  ]),

  buildTopic('generics', 'Generics', `Generics provide type safety at compile time. List<String> only accepts Strings — compile error if add Integer. Type erasure: generic info removed at runtime (List<String> becomes List).

Syntax: class Box<T> {}, interface Comparable<T>. Bounded: <? extends Number>, <? super Integer>. Wildcards for flexibility.

Eliminates casting, catches type errors at compile time.`, 'Generics: compile-time type safety; type erasure at runtime.', [
    ['Generics', 'Feature allowing types to be parameters to classes, interfaces, and methods'],
    ['Type Erasure', 'Process removing generic type information at compile time for runtime compatibility'],
    ['Wildcard', '? extends T (upper bound), ? super T (lower bound) for flexible APIs'],
  ], [
    ['What is type erasure?', 'Compiler removes generic type info at runtime. List<String> and List<Integer> both become List. Enables backward compatibility. instanceof List<String> not allowed.', 'hard'],
    ['Difference between List<?> and List<Object>?', 'List<?> unknown type — can only add null. List<Object> can add any object but not subtypes like List<String>. ? extends Number accepts Number and subclasses for reading.', 'hard'],
  ]),

  buildTopic('wrapper-classes', 'Wrapper Classes', `Primitive wrappers: byte→Byte, short→Short, int→Integer, long→Long, float→Float, double→Double, char→Character, boolean→Boolean.

Autoboxing: primitive to wrapper automatically (int → Integer). Unboxing: wrapper to primitive (Integer → int).

Useful for collections (no primitives in generics). Methods: Integer.parseInt("123"), Integer.valueOf(123).`, 'Wrapper classes box primitives; autoboxing/unboxing.', [
    ['Autoboxing', 'Automatic conversion from primitive to wrapper object by compiler'],
    ['Unboxing', 'Automatic conversion from wrapper object to primitive'],
  ], [
    ['Why wrapper classes needed?', 'Collections cannot hold primitives (generics need objects). Utility methods (parseInt, toString). Null representation for primitives in some APIs.', 'easy'],
    ['Difference between == and equals for Integer?', '== compares references. For Integer cache -128 to 127, == may work for same value. Outside cache, == fails for equal values. Always use equals() for value comparison.', 'medium'],
  ]),

  buildTopic('streams', 'Java Streams', `Stream API (Java 8): functional-style processing of collections. chain operations: filter, map, reduce, collect, sorted, distinct.

Lazy evaluation — intermediate ops (filter, map) build pipeline; terminal op (collect, forEach) triggers execution. Does not store data — pipeline over source.

Parallel streams for multi-core. Immutable — does not modify source collection.`, 'Streams: filter, map, reduce; lazy; Java 8+ functional API.', [
    ['Stream', 'Sequence of elements supporting sequential and parallel aggregate operations'],
    ['Intermediate Operation', 'Returns new stream — filter, map, sorted — lazy'],
    ['Terminal Operation', 'Produces result — collect, forEach, reduce — triggers pipeline'],
  ], [
    ['Difference between Stream and Collection?', 'Collection stores data. Stream does not store — computes on demand from source. Stream consumable once. Collection can iterate multiple times.', 'medium'],
    ['Explain map and filter?', 'filter(Predicate): keeps elements matching condition. map(Function): transforms each element. Example: list.stream().filter(x->x>0).map(x->x*2).collect(Collectors.toList()).', 'medium'],
  ], {
    codeExamples: [{ title: 'Stream pipeline', code: `List<Integer> nums = Arrays.asList(1,2,3,4,5);
int sum = nums.stream()
    .filter(n -> n % 2 == 0)
    .mapToInt(n -> n * n)
    .sum(); // 4 + 16 = 20`, explanation: 'filter evens, square, sum.' }],
  }),

  buildTopic('file-handling-java', 'File Handling in Java', `java.io: File class (legacy path), FileInputStream/FileOutputStream (bytes), FileReader/FileWriter (characters), BufferedReader for efficient reading.

java.nio.file (Java 7+): Paths, Files.readAllLines(), Files.write() — preferred modern API.

try-with-resources: try (BufferedReader br = new BufferedReader(new FileReader("f.txt"))) { } — auto close.`, 'java.io and java.nio.file; try-with-resources for auto-close.', [
    ['InputStream', 'Byte-oriented source for reading binary data'],
    ['Reader', 'Character-oriented source for reading text'],
    ['BufferedReader', 'Wraps Reader, reads in chunks, provides readLine()'],
  ], [
    ['Difference between InputStream and Reader?', 'InputStream: byte stream for binary data. Reader: character stream for text (handles encoding). Use Reader for text files.', 'easy'],
    ['What is try-with-resources?', 'Java 7+ try (Resource r = ...) — automatically calls close() at end. Resource must implement AutoCloseable. Prevents resource leaks.', 'medium'],
  ]),

  buildTopic('jdbc', 'JDBC Basics', `JDBC (Java Database Connectivity) connects Java to databases. Steps: (1) Load driver Class.forName(), (2) Connection conn = DriverManager.getConnection(url, user, pass), (3) Statement/PreparedStatement, (4) executeQuery/executeUpdate, (5) ResultSet, (6) close connections.

PreparedStatement: parameterized queries — prevents SQL injection, better performance for repeated queries.`, 'JDBC: Connection, Statement, ResultSet; use PreparedStatement.', [
    ['JDBC', 'Java API for connecting and executing queries on relational databases'],
    ['PreparedStatement', 'Precompiled SQL statement with parameter placeholders (? —) preventing SQL injection'],
    ['ResultSet', 'Table of data returned from SELECT query'],
  ], [
    ['Why PreparedStatement over Statement?', 'Prevents SQL injection (parameters escaped), precompiled (faster for repeated execution), type-safe parameter binding.', 'medium'],
    ['Steps to connect Java to MySQL?', 'Load driver, get Connection via DriverManager, create PreparedStatement, executeQuery for SELECT or executeUpdate for INSERT/UPDATE/DELETE, process ResultSet, close in finally or try-with-resources.', 'medium'],
  ]),

  buildTopic('serialization', 'Serialization', `Serialization converts object to byte stream for storage/transmission. implements Serializable (marker interface). ObjectOutputStream.writeObject().

Deserialization: ObjectInputStream.readObject() reconstructs object. serialVersionUID for version compatibility.

transient keyword excludes field from serialization. Not serializing sensitive data (passwords).`, 'Serializable interface; ObjectOutputStream; transient excludes fields.', [
    ['Serialization', 'Converting object state to byte stream for persistence or network transfer'],
    ['serialVersionUID', 'Unique ID ensuring compatibility between serialized and deserialized class versions'],
    ['transient', 'Modifier excluding field from serialization'],
  ], [
    ['What is Serializable?', 'Marker interface (no methods) indicating class can be serialized. JVM handles serialization mechanism.', 'easy'],
    ['Why transient keyword?', 'Exclude sensitive or non-serializable fields (password, Thread) from byte stream. Field gets default value on deserialization.', 'medium'],
  ]),

  buildTopic('garbage-collection-java', 'Garbage Collection', `GC reclaims heap memory of unreachable objects. Generational: Young (Eden, Survivor) — Minor GC, Old — Major GC. Objects surviving several Minor GCs promoted to Old.

Collectors: Serial, Parallel, G1 (default Java 9+), ZGC, Shenandoah. Tuning: -Xms, -Xmx, -XX:NewRatio.

Eligible when no GC root reference path. finalize() deprecated — use try-with-resources.`, 'Generational GC; G1 default; unreachable objects collected.', [
    ['Heap', 'Memory area where all Java objects allocated — divided into Young and Old generations'],
    ['Minor GC', 'Garbage collection of Young generation — frequent, fast'],
    ['GC Root', 'Starting point for reachability — stack variables, static fields, JNI references'],
  ], [
    ['When is object eligible for GC?', 'No live reference path from GC roots. Setting reference null, out of scope, island of isolation. System.gc() suggests but does not guarantee collection.', 'medium'],
    ['Explain generational GC.', 'Most objects die young. Young gen: Eden + Survivors, Minor GC copies survivors. Promoted to Old after threshold. Old gen: Major GC, slower. G1 divides heap into regions.', 'hard'],
  ]),

  buildTopic('memory-management-java', 'Memory Management in JVM', `JVM memory: Method Area (class metadata, constants), Heap (objects — shared), Stack (per-thread frames, local variables), PC Register, Native Method Stack.

Stack: method calls, local primitives and references. StackOverflowError if too deep recursion. Heap: OutOfMemoryError if exhausted.

Heap tuning critical for production. Stack size -Xss.`, 'JVM: Heap (objects), Stack (frames), Method Area (metadata).', [
    ['Heap', 'Shared memory for all objects — divided into generations'],
    ['Stack', 'Per-thread memory for method calls and local variables'],
    ['Method Area', 'Stores class structures, constant pool, static variables — part of heap since Java 8'],
  ], [
    ['Stack vs Heap in Java?', 'Stack: per-thread, stores frames and locals, fast, limited size, automatic cleanup. Heap: shared, all objects, GC managed, larger, slower allocation.', 'medium'],
    ['What causes StackOverflowError?', 'Typically infinite or very deep recursion exhausting stack space. Fix: convert to iteration or increase -Xss (not always recommended).', 'medium'],
  ]),

  buildTopic('arrays-java', 'Arrays in Java', `Array is fixed-size homogeneous container. Declare: int[] arr = new int[5]; or int[] arr = {1,2,3}. Length arr.length (not method). Multi-dimensional: int[][] matrix. Arrays class utilities: sort, binarySearch, equals, fill.`, 'Fixed-size arrays, declaration, multidimensional, Arrays utility class.', [
    ['Array', 'Fixed-length container storing elements of same type'],
    ['ArrayIndexOutOfBoundsException', 'Thrown when index < 0 or >= length'],
  ], [
    ['Array vs ArrayList?', 'Array: fixed size, primitives allowed, faster. ArrayList: dynamic, objects only (wrappers for primitives), rich API.', 'easy'],
    ['How to copy array?', 'System.arraycopy, Arrays.copyOf, or clone() for shallow copy of object arrays.', 'medium'],
  ], [], { codeExamples: [{ title: 'Array basics', code: `int[] marks = {85, 90, 78};
for (int m : marks) System.out.println(m);
System.out.println(marks.length);`, explanation: 'Enhanced for-loop iterates arrays.' }] }),

  buildTopic('strings-java', 'Strings in Java', `String is immutable sequence of characters. String pool for literal reuse. StringBuilder mutable, not thread-safe. StringBuffer mutable, synchronized. Methods: length, charAt, substring, equals, compareTo, concat, split, trim, toLowerCase.`, 'Immutable String, StringBuilder vs StringBuffer, common methods.', [
    ['String Pool', 'Heap area storing unique string literals for reuse'],
    ['Immutability', 'String object cannot change after creation — operations return new String'],
  ], [
    ['Why String immutable?', 'Security (passwords), thread safety, hash cache for HashMap keys, string pool efficiency.', 'medium'],
    ['String vs StringBuilder?', 'String immutable — concatenation creates new objects. StringBuilder mutable — efficient in loops.', 'easy'],
  ], [], { codeExamples: [{ title: 'String comparison', code: `String a = "hello";
String b = new String("hello");
System.out.println(a == b);       // false (different objects)
System.out.println(a.equals(b));  // true (content same)`, explanation: 'Always use equals() for content comparison.' }] }),

  buildTopic('collection-framework', 'Java Collection Framework', `Hierarchy: Iterable → Collection (List, Set, Queue) and Map (separate). List: ordered, allows duplicates (ArrayList, LinkedList). Set: unique (HashSet, TreeSet). Map: key-value (HashMap, TreeMap). Queue: FIFO (LinkedList, PriorityQueue).`, 'Collection hierarchy: List, Set, Map, Queue interfaces and implementations.', [
    ['Collection Framework', 'Unified architecture for storing and manipulating groups of objects'],
    ['Iterator', 'Interface to traverse collection without exposing internal structure'],
  ], [
    ['List vs Set?', 'List maintains order and duplicates. Set unique elements, may be unordered (HashSet) or sorted (TreeSet).', 'easy'],
    ['When use Map?', 'Key-value lookup — dictionary, cache, counting frequencies. O(1) average with HashMap.', 'easy'],
  ]),

  buildTopic('inner-classes', 'Inner and Nested Classes', `Member inner class: non-static, holds reference to outer. Static nested class: no outer instance needed. Local class: inside method. Anonymous class: inline implementation of interface/class. Used in listeners, callbacks.`, 'Member, static nested, local, anonymous inner classes.', [
    ['Inner Class', 'Class defined inside another class — can access outer private members'],
    ['Anonymous Class', 'Nameless class declared and instantiated in one expression'],
  ], [
    ['Inner vs static nested?', 'Inner needs outer object, can access instance fields. Static nested independent like top-level nested in outer.', 'medium'],
    ['Why anonymous class?', 'Quick one-off implementation — e.g. Runnable, Comparator, event handlers. Often replaced by lambdas in Java 8+.', 'medium'],
  ]),

  buildTopic('design-patterns', 'Design Patterns', `Common solutions to recurring design problems:

Singleton: one instance only — private constructor, static getInstance(). Factory: create objects without specifying exact class. Observer: one-to-many dependency — subject notifies observers on change. MVC: Model (data), View (UI), Controller (logic) separation.

Benefits: proven solutions, shared vocabulary, maintainability.`, 'Singleton, Factory, Observer, MVC — proven design solutions.', [
    ['Singleton', 'Ensures class has only one instance with global access point'],
    ['Factory Pattern', 'Creates objects without exposing instantiation logic to client'],
    ['MVC', 'Model-View-Controller — separates data, presentation, and business logic'],
    ['Observer', 'Subject maintains list of observers, notifies them of state changes'],
  ], [
    ['Explain Singleton pattern.', 'Private constructor prevents external instantiation. Static getInstance() returns single instance (lazy or eager). Use for database connections, config, logging. Thread-safe lazy init needs synchronized or enum.', 'medium'],
    ['What is Factory pattern?', 'Interface for creating objects. Subclasses or factory method decide which class to instantiate. Decouples client from concrete classes. Example: Calendar.getInstance() returns appropriate Calendar.', 'medium'],
    ['Explain MVC in web applications.', 'Model: data and business logic (Java classes, database). View: presentation (JSP, HTML, Thymeleaf). Controller: handles requests, updates model, selects view (Spring MVC @Controller). Separation enables independent testing and modification.', 'medium'],
  ], {
    codeExamples: [{ title: 'Singleton (enum — best practice)', code: `public enum Database {
    INSTANCE;
    public void connect() { /* ... */ }
}
// Usage: Database.INSTANCE.connect();`, explanation: 'Enum singleton is thread-safe and serialization-safe.' }],
  }),
]
