import { eliteTopic } from '../elite-topic'
import type { Topic } from '@/types/content'

/** Interview-grade depth for core Java OOP topics */
export const javaOopEliteUpgrades: Topic[] = [
  eliteTopic({
    id: 'class-object',
    title: 'Class and Object',
    theory: `A class is a blueprint that defines what data (fields/attributes) and behavior (methods) objects of that type will have. It exists at compile time as a template in the source code.

An object is a runtime instance of a class — a concrete entity with actual values stored in memory. You create objects using the new keyword, which allocates heap memory and calls the constructor.

Key concepts for interviews:
• Class variables (fields) hold state — each object has its own copy (unless static).
• Methods define behavior — operate on object's fields.
• Reference variable vs object: Car c1 stores reference (address) on stack; actual Car object lives on heap.
• Multiple objects can be created from one class — each independent.

Analogy: Class = architectural plan of a house. Object = actual built house you can live in. Many houses can be built from one plan.`,
    summary: 'Class = blueprint at compile time. Object = heap instance via new. Reference on stack points to object on heap.',
    definitions: [
      ['Class', 'User-defined type describing fields and methods — template for creating objects'],
      ['Object', 'Runtime instance of a class with specific state values in heap memory'],
      ['Instantiation', 'Process of creating an object from a class using new keyword'],
      ['Reference Variable', 'Variable storing memory address of an object, not the object itself'],
    ],
    realLifeExamples: [
      'WhatsApp: User class → crores of User objects (Amit, Priya) each with own phone, chats.',
      'Banking: Account class → each customer account is separate object with own balance.',
      'University ERP: Student class → thousands of student objects with unique roll numbers.',
    ],
    codeExamples: [{
      title: 'Class, Object, and multiple instances',
      language: 'java',
      code: `class Student {
    String name;
    int roll;
    void display() {
        System.out.println(roll + ": " + name);
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s1 = new Student();  // object 1 on heap
        s1.name = "Amit"; s1.roll = 101;

        Student s2 = new Student();  // separate object
        s2.name = "Priya"; s2.roll = 102;

        s1.display();  // 101: Amit
        s2.display();  // 102: Priya
        // s1 and s2 are independent — different memory locations
    }
}`,
      explanation: 'new Student() creates a new heap object each time. s1 and s2 are references pointing to different objects.',
    }],
    interview: [
      ['Difference between class and object?', 'Class is compile-time blueprint — one definition per class. Object is runtime instance with actual field values — unlimited objects per class. Class defines structure; object has state. Analogy: class=cookie cutter, object=actual cookie.', 'easy'],
      ['What happens when you write Student s = new Student();?', '(1) Memory allocated on heap for Student object. (2) Constructor called to initialize. (3) Reference s on stack stores address of heap object. (4) s is not the object — it points to it. If s = null, no object reference but object may still exist if other references point to it.', 'medium'],
      ['Can we have class without main method?', 'Yes. main is required only for standalone application entry. A class used as helper/bean/model does not need main. JVM needs main only in the class specified at launch.', 'easy'],
    ],
    viva: [
      ['Where is object stored in JVM?', 'Heap memory. Reference variable typically on stack (local) or heap (instance field).'],
      ['What is null reference?', 'Reference that points to no object. Calling method on null causes NullPointerException.'],
    ],
    commonMistakes: [
      'Confusing reference with object — s1 = s2 copies reference, not object (both point to same object).',
      'Using class name without new for objects — Student s; declares reference only, no object created.',
      'Comparing objects with == instead of equals() — == compares references, not content.',
    ],
    mcqs: [
      ['How many objects does this create? Student a = new Student(); Student b = new Student();', ['0', '1', '2', '3'], 2, 'Two new keywords → two separate heap objects.'],
      ['Where does new allocate memory?', ['Stack', 'Heap', 'Method area', 'Register'], 1, 'Objects always created on heap in Java.'],
    ],
    revisionNotes: 'Class=template. Object=instance via new. Reference≠object. Heap=objects, stack=references/frames.',
  }),

  eliteTopic({
    id: 'this-super',
    title: 'this and super Keywords',
    theory: `this keyword refers to the current object instance — the object whose method or constructor is currently executing.

Uses of this:
1. Resolve naming conflict: this.name = name when parameter and field have same name.
2. Constructor chaining: this() calls another constructor in same class — must be first statement.
3. Pass current object: someMethod(this) sends current object as argument.
4. Return current object: return this for method chaining (builder pattern).

super keyword refers to the immediate parent class instance.

Uses of super:
1. Access parent field hidden by child: super.display().
2. Call parent method overridden in child: super.show().
3. Call parent constructor: super() or super(args) — must be first line in child constructor if used.

Important rules:
• Cannot use this() and super() together in same constructor — both must be first statement.
• If no super() written, compiler inserts super() (parent no-arg constructor) automatically.
• super() chain goes up to Object class.`,
    summary: 'this = current object. super = parent class. Both used for chaining, hidden members, and constructor calls.',
    definitions: [
      ['this', 'Reference to the current class instance — the object executing the current method'],
      ['super', 'Reference to the immediate superclass instance — used to access parent members'],
      ['Constructor Chaining', 'Calling one constructor from another using this() or super()'],
    ],
    codeExamples: [{
      title: 'this for field assignment and super for parent',
      language: 'java',
      code: `class Person {
    String name;
    Person(String name) { this.name = name; }
    void greet() { System.out.println("Hello, " + name); }
}

class Employee extends Person {
    int empId;
    Employee(String name, int empId) {
        super(name);           // MUST be first — calls Person(String)
        this.empId = empId;    // this distinguishes field from parameter
    }
    @Override
    void greet() {
        super.greet();         // call parent version first
        System.out.println("Employee ID: " + empId);
    }
}`,
      explanation: 'super(name) initializes parent part. this.empId sets child field. super.greet() invokes parent method before extending behavior.',
    }],
    interview: [
      ['List all uses of this keyword.', '(1) this.field = param when names clash. (2) this() constructor chaining. (3) Pass this to another method. (4) return this for chaining. (5) this as synchronized lock in synchronized(this).', 'medium'],
      ['Why must super() be first statement in constructor?', 'Parent must be fully initialized before child constructor body runs — Java enforces proper object construction order. Child inherits parent state; parent constructor sets up that state first.', 'medium'],
      ['Can we use this() and super() together?', 'No. Both must be first statement — only one can be first. Use super() to call parent constructor OR this() to call sibling constructor in same class.', 'easy'],
    ],
    viva: [
      ['What if parent has no no-arg constructor?', 'Child must explicitly call super(args) with matching parameters — compiler error otherwise.'],
      ['Is super a reference like this?', 'Yes — conceptually refers to parent part of current object. Cannot use super outside non-static context.'],
    ],
    commonMistakes: [
      'Forgetting super() when parent has only parameterized constructor — compile error.',
      'Using this() after other statements in constructor — must be first line.',
      'Calling super.method() from static context — super requires object instance.',
    ],
    trickyQuestions: [
      ['What does this() do in constructor?', 'Calls another constructor of the SAME class. Used for default values delegation: this("Unknown", 0) from no-arg constructor.', 'medium'],
    ],
    mcqs: [
      ['super() in child constructor calls:', ['Child constructor', 'Parent constructor', 'Object.clone()', 'Static block'], 1, 'super() invokes parent class constructor.'],
      ['this() is used for:', ['Calling parent method', 'Constructor chaining in same class', 'Creating new thread', 'Garbage collection'], 1, 'this() delegates to another constructor in same class.'],
    ],
    revisionNotes: 'this=current object. super=parent. super()/this() must be first in constructor. Never both together.',
  }),

  eliteTopic({
    id: 'abstraction',
    title: 'Abstraction',
    theory: `Abstraction means hiding complex implementation details and showing only essential features to the user.

In Java, abstraction is achieved through:
1. Abstract classes — can have abstract methods (no body) and concrete methods. Cannot instantiate. Subclass must implement abstract methods (unless subclass is also abstract).
2. Interfaces — pure contract defining what a class must do. Class implements interface.

Real-life: You use ATM by pressing buttons (abstraction) — you don't see vault mechanics, network protocols, or database updates inside.

Levels of abstraction:
• 0% abstraction: concrete class with all methods implemented.
• Partial: abstract class — mix of abstract and concrete.
• Full contract: interface (traditional) — methods without implementation.

Interview panel often asks abstraction vs encapsulation:
• Abstraction = WHAT to expose (design decision).
• Encapsulation = HOW to hide (implementation technique using private fields).`,
    summary: 'Hide complexity; show essentials. Abstract classes and interfaces achieve abstraction in Java.',
    definitions: [
      ['Abstraction', 'Hiding implementation complexity and exposing only necessary functionality'],
      ['Abstract Class', 'Class declared abstract — cannot be instantiated; may contain abstract and concrete methods'],
      ['Abstract Method', 'Method declared without body — subclass must provide implementation'],
    ],
    realLifeExamples: [
      'Car driver uses steering/brake (interface) without knowing engine ECU programming (hidden).',
      'Java List interface — you use add(), get() without knowing ArrayList vs LinkedList internal structure.',
    ],
    codeExamples: [{
      title: 'Abstract class with abstract and concrete methods',
      language: 'java',
      code: `abstract class Shape {
    String color;
    Shape(String color) { this.color = color; }  // concrete constructor OK

    abstract double area();  // no body — subclass MUST implement

    void displayColor() {     // concrete method — inherited as-is
        System.out.println("Color: " + color);
    }
}

class Circle extends Shape {
    double radius;
    Circle(String color, double r) { super(color); this.radius = r; }
    @Override
    double area() { return Math.PI * radius * radius; }
}

// Shape s = new Shape("red");  // COMPILE ERROR — cannot instantiate abstract class
Shape s = new Circle("red", 5);
System.out.println(s.area());  // 78.54...`,
      explanation: 'Abstract class can have constructor and concrete methods. area() must be implemented by Circle. Reference type Shape, object Circle — polymorphism.',
    }],
    interview: [
      ['Can abstract class have constructor?', 'Yes. Called when subclass object is created via super(). Cannot instantiate abstract class directly but constructor initializes inherited fields.', 'medium'],
      ['Can abstract class be final?', 'No — abstract class must be extended. final prevents extension. Contradictory modifiers cause compile error.', 'easy'],
      ['Abstract class vs interface — when to use which?', 'Abstract class: IS-A relationship, shared code/state, constructors needed, single inheritance. Interface: CAN-DO capability, multiple inheritance of type, loose coupling. Java 8+ interfaces have default methods — use interface for capability, abstract class for shared base implementation.', 'medium'],
    ],
    viva: [
      ['Can abstract method be private?', 'No — private methods not inherited. Abstract methods must be accessible to subclass — public or protected.'],
      ['Can we declare abstract method in concrete class?', 'No — class must be declared abstract if it has any abstract method.'],
    ],
    commonMistakes: [
      'Trying to instantiate abstract class — compile error.',
      'Forgetting @Override on abstract method implementation — works but bad practice.',
      'Leaving abstract method unimplemented in concrete subclass — compile error.',
    ],
    mcqs: [
      ['Abstract class can have:', ['Only abstract methods', 'Only concrete methods', 'Both abstract and concrete methods', 'No constructor'], 2, 'Abstract class mixes abstract and concrete; can have constructor.'],
      ['Which is true?', ['abstract class can be final', 'abstract method has body', 'abstract class cannot be instantiated', 'all methods must be abstract'], 2, 'Cannot create object of abstract class directly.'],
    ],
    revisionNotes: 'Abstract class: 0-100% abstraction. abstract method = no body. implements in subclass. Cannot new abstract class.',
  }),

  eliteTopic({
    id: 'encapsulation',
    title: 'Encapsulation',
    theory: `Encapsulation bundles data (fields) and methods that operate on that data into a single unit (class), and restricts direct access to internal state using access modifiers.

Core idea: Make fields private, provide public getter/setter methods for controlled access. Setters can validate input (reject negative age, invalid email).

Benefits:
• Data hiding — internal representation can change without breaking client code.
• Validation — setBalance(-100) rejected in setter.
• Read-only access — provide getter without setter.
• Maintenance — change internal logic in one place.

JavaBean convention: private fields + public getX()/setX() — used in Spring, Hibernate.

Encapsulation vs Abstraction:
• Encapsulation = HOW (private fields, public API).
• Abstraction = WHAT (hiding complexity, showing essentials).`,
    summary: 'Bundle data+methods; private fields; public getters/setters with validation.',
    definitions: [
      ['Encapsulation', 'Bundling data and methods while restricting direct access to internal state'],
      ['Data Hiding', 'Preventing external code from accessing internal fields directly'],
      ['Getter/Setter', 'Public methods providing controlled read/write access to private fields'],
    ],
    codeExamples: [{
      title: 'Full encapsulation with validation',
      language: 'java',
      code: `class BankAccount {
    private String accountNo;
    private double balance;

    public BankAccount(String accountNo, double initial) {
        this.accountNo = accountNo;
        if (initial >= 0) this.balance = initial;
    }

    public double getBalance() { return balance; }  // read-only balance

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
        else System.out.println("Invalid deposit");
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            return true;
        }
        return false;
    }
}
// External code cannot do: account.balance = -500;`,
      explanation: 'Private balance — only deposit/withdraw can modify with validation rules.',
    }],
    interview: [
      ['Why is encapsulation important in OOP?', 'Protects object integrity through validation, hides implementation, reduces coupling between classes, enables changing internal representation (array to list) without affecting clients.', 'easy'],
      ['Is encapsulation only about private fields?', 'No — also bundling related data and behavior in one class, exposing minimal interface. package-private and protected also control access levels.', 'medium'],
      ['Give real-life example.', 'ATM: user sees deposit/withdraw buttons. Cash mechanism, network, database hidden. User cannot directly set balance — must go through validated operations.', 'easy'],
    ],
    viva: [
      ['Can we achieve encapsulation without private?', 'Technically yes via package-private or convention, but private is standard for true data hiding in Java.'],
    ],
    commonMistakes: [
      'Making fields public "for convenience" — breaks encapsulation.',
      'Getter returning mutable object reference (Date, List) — caller can modify internal state. Return copy or unmodifiable view.',
      'Empty setter with no validation — allows invalid state.',
    ],
    mcqs: [
      ['Encapsulation is achieved primarily by:', ['inheritance', 'private fields + public methods', 'multiple interfaces', 'static methods'], 1, 'Private data with controlled public access.'],
    ],
    revisionNotes: 'private fields + getters/setters. Validate in setters. Never expose mutable internals directly.',
  }),

  eliteTopic({
    id: 'inheritance',
    title: 'Inheritance',
    theory: `Inheritance allows a child class (subclass/derived) to acquire fields and methods of parent class (superclass/base). Keyword: extends. Models IS-A relationship.

Types:
• Single inheritance: one parent (Java class inheritance).
• Multilevel: A → B → C.
• Hierarchical: one parent, many children.
• Multiple inheritance of classes: NOT supported in Java (diamond problem). Solved via interfaces.

Child can: inherit members, override methods, add new methods/fields, call parent via super.

IS-A vs HAS-A:
• IS-A: inheritance (Dog IS-A Animal).
• HAS-A: composition (Car HAS-A Engine).`,
    summary: 'extends for IS-A; code reuse; single class inheritance; super for parent access.',
    definitions: [
      ['Inheritance', 'Mechanism where subclass acquires properties and behaviors of superclass'],
      ['extends', 'Java keyword to inherit from a parent class'],
      ['Method Overriding', 'Subclass provides specific implementation of parent method with same signature'],
    ],
    codeExamples: [{
      title: 'Inheritance with override and super',
      language: 'java',
      code: `class Animal {
    void eat() { System.out.println("Animal eating"); }
}
class Dog extends Animal {
    void bark() { System.out.println("Woof!"); }
    @Override
    void eat() {
        super.eat();  // call parent version
        System.out.println("Dog eating pedigree");
    }
}
Dog d = new Dog();
d.eat();   // Animal eating + Dog eating pedigree
d.bark();  // Woof!`,
      explanation: 'Dog inherits eat() and adds bark(). Override customizes eat() but can call super.eat().',
    }],
    interview: [
      ['Why Java does not support multiple class inheritance?', 'Diamond problem: if two parents have same method, child gets ambiguity about which to inherit. Interfaces solve multiple inheritance of type.', 'medium'],
      ['Can private methods be overridden?', 'No — private not visible to subclass. Same signature in child is a new method, not override. @Override annotation would cause error.', 'medium'],
      ['Difference between IS-A and HAS-A?', 'IS-A: inheritance (Professor IS-A Person). HAS-A: composition/aggregation (Department HAS-A Professor). Prefer HAS-A for flexibility — favor composition over inheritance.', 'easy'],
    ],
    viva: [
      ['Does child inherit parent private members?', 'Yes, they exist in object but not directly accessible — accessible via public/protected methods if provided.'],
    ],
    commonMistakes: [
      'Deep inheritance hierarchies — fragile base class problem.',
      'Using inheritance for code reuse only — should be IS-A relationship.',
      'Forgetting @Override — typo in method name creates overload instead of override.',
    ],
    mcqs: [
      ['Java supports which inheritance for classes?', ['Multiple', 'Single', 'None', 'Triple'], 1, 'Java allows single class inheritance via extends.'],
    ],
    revisionNotes: 'extends = IS-A. super = parent. No multiple class inheritance. Override needs same signature.',
  }),

  eliteTopic({
    id: 'polymorphism',
    title: 'Polymorphism',
    theory: `Polymorphism = "many forms" — same operation behaves differently based on context.

Compile-time (static) polymorphism: Method overloading — same method name, different parameter lists. Resolved at compile time.

Runtime (dynamic) polymorphism: Method overriding — parent reference holds child object, JVM calls child's version. Resolved at runtime via dynamic method dispatch (vtable).

Upcasting: Child to parent — automatic and safe. Animal a = new Dog();
Downcasting: Parent to child — explicit cast required. Dog d = (Dog) a; use instanceof first.

Polymorphism enables extensible design: write code against parent type, behavior depends on actual object.`,
    summary: 'Overloading=compile-time. Overriding=runtime. Parent ref + child object = dynamic dispatch.',
    definitions: [
      ['Compile-time Polymorphism', 'Method overloading — compiler selects method based on arguments'],
      ['Runtime Polymorphism', 'Method overriding — JVM selects method based on actual object type'],
      ['Dynamic Method Dispatch', 'JVM mechanism resolving overridden method at runtime'],
    ],
    codeExamples: [{
      title: 'Runtime polymorphism',
      language: 'java',
      code: `class Animal { void sound() { System.out.println("Some sound"); } }
class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }
class Cat extends Animal { @Override void sound() { System.out.println("Meow"); } }

Animal a;
a = new Dog(); a.sound();  // Bark
a = new Cat(); a.sound();  // Meow
// JVM calls method based on actual object type, not reference type`,
      explanation: 'Reference type Animal, object types Dog/Cat — JVM dispatches to correct sound() at runtime.',
    }],
    interview: [
      ['Explain runtime polymorphism with example.', 'Animal a = new Dog(); a.sound(); — compile-time type Animal, runtime object Dog. JVM looks up actual object type in method table and calls Dog.sound(). Enables plug-in architecture: add new Animal subclass without changing client code.', 'medium'],
      ['Upcasting vs downcasting?', 'Upcasting (child→parent): implicit, always safe. Downcasting (parent→child): explicit (Child)c required, ClassCastException if wrong type. Always use instanceof before downcast.', 'medium'],
    ],
    viva: [
      ['Can static methods be overridden?', 'No — method hiding occurs. Call depends on reference type at compile time.'],
    ],
    commonMistakes: [
      'Assuming overloaded method is polymorphism — overloading is compile-time, not runtime.',
      'Downcasting without instanceof check.',
    ],
    mcqs: [
      ['Runtime polymorphism achieved by:', ['Overloading', 'Overriding', 'Macros', 'typedef'], 1, 'Overriding + dynamic dispatch = runtime polymorphism.'],
    ],
    revisionNotes: 'Overload=compile time. Override=runtime. Animal a=new Dog(); a.method() calls Dog version.',
  }),

  eliteTopic({
    id: 'interfaces',
    title: 'Interfaces',
    theory: `An interface defines a contract — a list of methods that implementing classes must provide. Keyword: interface to define, implements to implement.

Rules:
• All methods implicitly public abstract (before Java 8).
• Variables implicitly public static final (constants only).
• A class can implement multiple interfaces.
• Interface cannot have constructor — cannot instantiate.
• Java 8+: default methods (with body), static methods.
• Java 9+: private methods in interface.

Use when: defining capability (Serializable, Runnable, Comparable), multiple inheritance of type, loose coupling, API design.`,
    summary: 'interface=contract; implements; multiple interfaces; default methods Java 8+.',
    definitions: [
      ['Interface', 'Reference type defining method signatures implementing classes must fulfill'],
      ['implements', 'Keyword indicating class provides implementations for interface methods'],
      ['Default Method', 'Interface method with body (Java 8+) for backward compatibility'],
    ],
    codeExamples: [{
      title: 'Interface implementation',
      language: 'java',
      code: `interface Drawable {
    void draw();  // public abstract implicitly
    default void outline() {
        System.out.println("--- Drawing outline ---");
    }
}

class Rectangle implements Drawable {
    @Override
    public void draw() {
        System.out.println("Drawing rectangle");
    }
}

Drawable d = new Rectangle();
d.draw();     // Drawing rectangle
d.outline();  // default method inherited`,
      explanation: 'Rectangle must implement draw(). outline() inherited from default method.',
    }],
    interview: [
      ['Can interface have constructor?', 'No — interfaces cannot be instantiated. No constructor allowed.', 'easy'],
      ['Abstract class vs interface?', 'Abstract: single inheritance, constructors, instance fields, abstract+concrete. Interface: multiple implementation, constants only, abstract/default/static methods. Prefer interface for capability contract.', 'medium'],
      ['What are default methods?', 'Java 8+ methods with implementation in interface. Allows adding new methods without breaking existing implementers.', 'medium'],
    ],
    viva: [
      ['Can interface extend interface?', 'Yes — interface inheritance allowed. Class implements, interface extends.'],
    ],
    commonMistakes: [
      'Forgetting public on implementing method — must be public (not package-private).',
      'Trying to instantiate interface — use anonymous class or lambda (functional interface).',
    ],
    mcqs: [
      ['A class can implement how many interfaces?', ['Only 1', 'Only 2', 'Multiple', 'None'], 2, 'Java allows multiple interface implementation.'],
    ],
    revisionNotes: 'interface + implements. Multiple OK. No constructor. default/static methods Java 8+.',
  }),
]
