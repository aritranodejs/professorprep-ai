import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const oopTopics: Topic[] = [
  buildTopic('encapsulation', 'Encapsulation', `Encapsulation bundles data (attributes) and methods operating on data into single unit (class), restricting direct access to internal state.

Achieved via access modifiers: private (internal), protected (subclass), public (interface). Getters/setters provide controlled access with validation.

Benefits: data hiding, flexibility to change implementation, reduced coupling, validation (reject negative age). Real-life: car dashboard exposes speed/fuel, hides engine internals.`, 'Bundle data+methods; hide internals; controlled access via getters/setters.', [
    ['Encapsulation', 'Bundling data and methods while restricting direct access to internal details'],
    ['Data Hiding', 'Concealing implementation details from outside world'],
    ['Information Hiding', 'Design principle exposing only what is necessary'],
  ], [
    ['Why encapsulation important in OOP?', 'Protects object integrity through validation, allows internal changes without affecting clients, reduces dependencies between classes, improves maintainability and security.', 'easy'],
    ['Give real-life example of encapsulation.', 'ATM machine: user interacts with keypad/screen (public interface). Cash dispensing mechanism, network connection, database hidden inside. User cannot directly access vault.', 'easy'],
    ['How achieved in Java vs Python?', 'Java: private/protected/public keywords enforce compile-time. Python: convention _single underscore (protected), __double (name mangling) — not true enforcement but convention.', 'medium'],
  ], {
    codeExamples: [{ title: 'Encapsulation in Java', code: `class Student {
    private int roll;
    private String name;
    public int getRoll() { return roll; }
    public void setRoll(int r) {
        if (r > 0) roll = r;  // validation
    }
}
// roll cannot be accessed directly from outside`, explanation: 'Private data + public getters/setters = encapsulation.' }],
  }),

  buildTopic('inheritance', 'Inheritance', `Inheritance allows child class (derived/subclass) to acquire properties and behaviors of parent (base/superclass). IS-A relationship. Code reuse.

Types: Single (one parent), Multilevel (chain A→B→C), Hierarchical (one parent many children), Multiple (several parents — C++ yes, Java interfaces only), Hybrid (combination).

Child can: inherit members, override methods, add new members, call parent via super.`, 'IS-A relationship; code reuse; extends/implements.', [
    ['Inheritance', 'Mechanism where child class acquires attributes and methods of parent class'],
    ['Superclass', 'Parent class whose members are inherited'],
    ['Subclass', 'Child class that inherits from parent'],
  ], [
    ['Types of inheritance?', 'Single: one parent. Multilevel: A→B→C chain. Hierarchical: one parent, many children. Multiple: many parents (Java via interfaces). Hybrid: mix.', 'medium'],
    ['Advantages and disadvantages?', 'Advantages: code reuse, extensibility, polymorphism foundation. Disadvantages: tight coupling, fragile base class problem, deep hierarchies hard to maintain.', 'medium'],
  ]),

  buildTopic('polymorphism', 'Polymorphism', `Polymorphism = many forms. Same interface, different implementations.

Compile-time (static): method overloading — same name, different parameters. Resolved at compile time.

Runtime (dynamic): method overriding — subclass redefines parent method. Resolved at runtime based on actual object type.

Enables writing flexible code: Shape[] array with Circle, Rectangle — each draw() behaves differently.`, 'Overloading=compile-time. Overriding=runtime. One interface many forms.', [
    ['Polymorphism', 'Ability of object to take multiple forms — same operation different behavior'],
    ['Method Overloading', 'Multiple methods same name, different parameters — compile-time'],
    ['Method Overriding', 'Subclass provides specific implementation of parent method — runtime'],
  ], [
    ['Compile-time vs runtime polymorphism?', 'Compile-time: overloading — compiler picks method by arguments. Runtime: overriding — JVM picks by actual object type. Runtime enables flexible extensible design.', 'medium'],
    ['Real-life polymorphism example?', 'Draw button in UI framework: same draw() call renders differently for Windows, Mac, Linux buttons. Or: media player play() works for MP3, WAV, FLAC differently.', 'easy'],
  ], {
    codeExamples: [{ title: 'Runtime Polymorphism', code: `// Java
class Animal { void sound() { System.out.println("..."); } }
class Dog extends Animal { void sound() { System.out.println("Bark"); } }
Animal a = new Dog();
a.sound(); // Bark`, explanation: 'Reference type Animal, object Dog — Dog.sound() called.' }],
  }),

  buildTopic('abstraction', 'Abstraction', `Abstraction hides complex implementation, shows only essential features. Focus on what object does, not how.

Achieved through: Abstract classes (partial implementation), Interfaces (contracts), Encapsulation (hiding details).

Example: Driver uses steering/brakes without knowing engine mechanics. Software: user clicks Save without knowing file system operations.`, 'Hide complexity; show essentials; abstract classes and interfaces.', [
    ['Abstraction', 'Hiding complex implementation details and exposing only essential functionality'],
    ['Abstract Class', 'Cannot be instantiated; may have abstract and concrete methods'],
    ['Interface', 'Pure contract defining what class must do without how'],
  ], [
    ['Abstraction vs Encapsulation?', 'Abstraction: design level — what to expose (focus on essential). Encapsulation: implementation level — how to hide (private fields). Abstraction achieved through encapsulation.', 'medium'],
    ['How abstraction achieved in OOP?', 'Abstract classes with abstract methods (partial), interfaces defining contracts (full), public API hiding private implementation details.', 'easy'],
  ], {
    codeExamples: [{ title: 'Abstraction — ATM example', code: `// User sees only these operations (abstraction)
interface ATM {
    void withdraw(double amount);
    void checkBalance();
    void deposit(double amount);
}
// Internal implementation hidden:
// validate PIN, talk to bank server, dispense cash`, explanation: 'User interacts with simple interface; complex internals hidden.' }],
  }),

  buildTopic('association', 'Association', `Association is relationship where objects are related but independent — no ownership. Weakest relationship.

Types by strength: Association (uses-a) → Aggregation (has-a weak) → Composition (has-a strong).

Teacher teaches Student — both exist independently. Represented as attribute reference or method parameter.`, 'Association: related but independent objects; uses-a.', [
    ['Association', 'Relationship between objects where each has independent lifecycle'],
    ['Uses-A', 'One class uses another temporarily — method parameter or local variable'],
  ], [
    ['Association vs Aggregation vs Composition?', 'Association: general relationship, independent. Aggregation: weak has-a (parts can exist alone — Department-Professor). Composition: strong has-a (parts die with whole — House-Room).', 'medium'],
  ]),

  buildTopic('aggregation', 'Aggregation', `Aggregation is weak HAS-A relationship — child can exist without parent. Hollow diamond in UML.

Example: Department has Professors — professor can transfer to another department. University has Students — student exists without university enrollment.

Represented: class A has reference to class B. Lifecycle independent.`, 'Weak HAS-A; parts outlive whole; hollow diamond UML.', [
    ['Aggregation', 'Has-a relationship where child can exist independently of parent'],
  ], [
    ['Aggregation example?', 'Library has Books — books exist in library but can be sold/transferred. Team has Players — players can join other teams. Car has Driver — driver exists without that car.', 'easy'],
  ]),

  buildTopic('composition', 'Composition', `Composition is strong HAS-A — part cannot exist without whole. Filled diamond in UML. Lifecycle dependency.

Example: House has Rooms — destroy house, rooms cease to exist. Order has OrderItems — items meaningless without order.

Implemented: create parts inside constructor, parts not accessible outside.`, 'Strong HAS-A; parts die with whole; filled diamond UML.', [
    ['Composition', 'Has-a relationship where child cannot exist without parent — strong ownership'],
  ], [
    ['Composition vs Aggregation?', 'Composition: lifecycle bound — Room dies with House. Aggregation: independent — Professor survives Department change. Composition stronger ownership.', 'medium'],
  ]),

  buildTopic('method-overloading', 'Method Overloading', `Same method name, different parameter list (type, number, or order) in same class. Compile-time polymorphism.

Return type alone cannot distinguish overloads. Constructor overloading is common pattern.

Resolved by compiler based on argument types at call site. Improves readability — print(int) vs print(String).`, 'Same name, different parameters; compile-time binding.', [
    ['Method Overloading', 'Multiple methods with same name but different parameter lists in same class'],
  ], [
    ['Can we overload by return type only?', 'No — compiler cannot distinguish methods by return type alone. Must differ in parameter list.', 'easy'],
    ['Constructor overloading example?', 'class Student { Student() {} Student(String name) {} Student(String name, int roll) {} } — different ways to create Student.', 'easy'],
  ]),

  buildTopic('method-overriding', 'Method Overriding', `Subclass provides specific implementation of parent method with same signature (name, parameters, compatible return). Runtime polymorphism.

Rules: cannot reduce visibility, cannot override final/static/private, return type covariant allowed, @Override annotation.

Dynamic dispatch: JVM calls actual object type method.`, 'Subclass redefines parent method; runtime dispatch; @Override.', [
    ['Method Overriding', 'Subclass provides specific implementation replacing parent method behavior'],
    ['Dynamic Dispatch', 'JVM selects method implementation based on actual object type at runtime'],
  ], [
    ['Overriding rules in Java?', 'Same signature, cannot reduce visibility, no override of final/static/private, compatible return type, cannot throw broader checked exceptions.', 'medium'],
    ['Can static methods be overridden?', 'No — method hiding occurs. Call based on reference type not object type. Not polymorphic.', 'medium'],
  ]),

  buildTopic('solid-srp', 'SOLID — Single Responsibility', `Single Responsibility Principle: A class should have only one reason to change — one job.

Violation: Employee class with calculateSalary(), saveToDatabase(), generateReport(). Three reasons to change.

Fix: Employee (data), EmployeeRepository (persistence), ReportGenerator (reporting). Each class one responsibility.`, 'One class, one reason to change, one responsibility.', [
    ['SRP', 'Single Responsibility Principle — class should have only one reason to change'],
  ], [
    ['Explain SRP with example.', 'Bad: User class handles authentication, database, email. Good: User (data), AuthService (login), UserRepository (DB), EmailService (notifications). Changes to email do not affect User class.', 'medium'],
  ]),

  buildTopic('solid-ocp', 'SOLID — Open/Closed', `Open/Closed Principle: Open for extension, closed for modification. Add new behavior without changing existing tested code.

Achieved via abstraction: interfaces, abstract classes. New implementations extend without modifying base.

Example: Shape interface with area(); add Circle, Triangle without changing Shape or existing code.`, 'Extend without modifying existing code; use abstraction.', [
    ['OCP', 'Open/Closed Principle — open for extension, closed for modification'],
  ], [
    ['OCP example?', 'PaymentProcessor interface. CreditCardPayment, PayPalPayment implementations. Add CryptoPayment without modifying existing processors or client code using interface.', 'medium'],
  ]),

  buildTopic('solid-lsp', 'SOLID — Liskov Substitution', `Liskov Substitution: Subtypes must be substitutable for base types without breaking correctness.

If function works with Rectangle, must work with Square if Square extends Rectangle.

Violation: Square extends Rectangle, setWidth affects height — breaks Rectangle behavior. Fix: separate Shape interface.`, 'Subtypes substitutable for base types without breaking behavior.', [
    ['LSP', 'Liskov Substitution Principle — objects of superclass replaceable with subclass objects'],
  ], [
    ['Classic LSP violation?', 'Square IS-A Rectangle mathematically but setWidth(w) should not change height for Rectangle contract. Square setWidth changes both — violates LSP. Solution: both implement Shape independently.', 'hard'],
  ]),

  buildTopic('solid-isp', 'SOLID — Interface Segregation', `Interface Segregation: Clients should not depend on interfaces they do not use. Many specific interfaces better than one general.

Violation: Worker interface with work(), eat(), sleep() — Robot forced to implement eat(), sleep().

Fix: Workable, Eatable, Sleepable — Robot implements only Workable.`, 'Small specific interfaces; no forced unused methods.', [
    ['ISP', 'Interface Segregation Principle — no client forced to depend on unused methods'],
  ], [
    ['ISP example?', 'Printer interface with print(), scan(), fax(). Simple printer forced to implement scan/fax. Split: Printable, Scannable, Faxable — classes implement only relevant.', 'medium'],
  ]),

  buildTopic('solid-dip', 'SOLID — Dependency Inversion', `Dependency Inversion: High-level modules should not depend on low-level modules. Both depend on abstractions.

High-level: business logic. Low-level: database, file system. Depend on interfaces not concrete classes.

Enables swapping implementations. Foundation of Dependency Injection frameworks (Spring).`, 'Depend on abstractions not concretions; enables DI.', [
    ['DIP', 'Dependency Inversion Principle — depend on abstractions not concrete implementations'],
    ['Dependency Injection', 'Providing dependencies from outside rather than creating internally'],
  ], [
    ['DIP example?', 'Bad: OrderService creates MySQLDatabase directly. Good: OrderService depends on Database interface; MySQLDatabase or MongoDatabase injected. Easy to swap DB for testing.', 'medium'],
  ]),

  buildTopic('real-life-oop', 'Real-Life OOP Examples', `Banking: Account (abstract) → SavingsAccount, CurrentAccount. Encapsulation: private balance, public deposit/withdraw. Polymorphism: calculateInterest() differs per account type.

E-commerce: Product base, Book/Electronics subclasses. ShoppingCart HAS-A Products (aggregation). Order HAS OrderItems (composition).

University: Person → Student, Faculty. Course HAS Students (association).`, 'Banking, e-commerce, university — OOP in practice.', [
    ['Domain Modeling', 'Representing real-world entities as classes with appropriate relationships'],
  ], [
    ['Model a library system in OOP?', 'Book, Member, Librarian classes. Library HAS Books (aggregation). Member borrows Book (association). Loan links Member and Book with due date. Inheritance: Member → StudentMember, FacultyMember.', 'medium'],
    ['Whiteboard: design a parking lot system?', 'Vehicle (Car, Motorcycle, Truck), ParkingSpot, ParkingLot HAS spots (composition), Ticket links Vehicle-Spot-Time. Payment interface with Cash/Card implementations. Discuss encapsulation of spot status.', 'hard'],
  ]),

  buildTopic('interview-whiteboard', 'Whiteboard OOP Questions', `Common faculty interview whiteboard tasks: Design class diagram for ATM, Library, Hospital. Identify classes, attributes, methods, relationships (inheritance, association, aggregation, composition).

Explain SOLID applied to design. Discuss access modifiers choice. Show polymorphism with base class reference.

Practice: draw UML, explain IS-A vs HAS-A, justify design decisions.`, 'Design ATM, Library on whiteboard; UML; justify SOLID.', [
    ['Whiteboard Design', 'Interview task to design OOP system on board explaining classes and relationships'],
  ], [
    ['Design ATM machine using OOP.', 'Classes: ATM (dispenseCash, validatePin), Account (balance, withdraw), Customer (card, pin), Card (linkedAccount), Transaction. ATM HAS Card reader (composition). Account types via inheritance. Encapsulate balance as private.', 'hard'],
    ['Explain four pillars with Java code on board?', 'Write minimal class showing encapsulation (private+getter), inheritance (extends), polymorphism (override), abstraction (abstract class or interface). Verbal explanation while coding.', 'medium'],
  ]),
]
