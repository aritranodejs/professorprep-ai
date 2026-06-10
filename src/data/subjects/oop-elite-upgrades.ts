import { eliteTopic } from '../elite-topic'
import type { Topic } from '@/types/content'

export const oopEliteUpgrades: Topic[] = [
  eliteTopic({
    id: 'encapsulation',
    title: 'Encapsulation',
    theory: `Encapsulation is one of the four pillars of OOP. It bundles data (attributes) and the methods that operate on that data into a single unit (class), while restricting direct access to internal state.

How it works:
1. Declare fields as private (or protected).
2. Provide public getter/setter methods for controlled access.
3. Add validation in setters — reject invalid values.
4. Hide implementation details — change internal structure without affecting clients.

Real-life: Car dashboard shows speed and fuel (public interface). Engine, transmission, ECU are hidden under the hood.

Encapsulation vs Abstraction:
• Encapsulation answers HOW to hide (private + accessors).
• Abstraction answers WHAT to show (essential features only).

In Java: private fields + public getters/setters (JavaBean pattern).
In Python: convention _protected, __name mangling (not enforced).`,
    summary: 'Bundle data+methods; hide internals; controlled access via getters/setters.',
    definitions: [
      ['Encapsulation', 'Bundling data and methods while restricting direct access to internal details'],
      ['Data Hiding', 'Concealing implementation from outside world using access modifiers'],
      ['Information Hiding', 'Design principle — expose only what is necessary'],
    ],
    realLifeExamples: [
      'ATM: user uses keypad/screen; cash dispensing and network hidden inside machine.',
      'Mobile phone: you call and browse; radio chipset and OS kernel hidden.',
    ],
    codeExamples: [{
      title: 'Encapsulation in Java and Python',
      language: 'java',
      code: `// Java
class Account {
    private double balance;
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
    public double getBalance() { return balance; }
}

# Python (convention)
class Account:
    def __init__(self): self._balance = 0
    def deposit(self, amt):
        if amt > 0: self._balance += amt
    @property
    def balance(self): return self._balance`,
      explanation: 'External code cannot set balance directly — must use validated deposit().',
    }],
    interview: [
      ['Why encapsulation important?', 'Data integrity via validation, flexibility to change internals, reduced coupling, security — external code cannot corrupt object state.', 'easy'],
      ['Real-life example?', 'TV remote (public interface) hides circuit board complexity. Press channel button — internal tuning hidden.', 'easy'],
      ['Java vs Python encapsulation?', 'Java: compile-time enforcement with private/protected/public. Python: naming convention (_single, __double underscore) — "we are all consenting adults".', 'medium'],
    ],
    viva: [['Is encapsulation same as data hiding?', 'Data hiding is technique; encapsulation is broader — bundling data+behavior with controlled access.']],
    commonMistakes: ['Public fields for convenience', 'Returning mutable internal collections without copy'],
    mcqs: [['Encapsulation primarily uses:', ['public fields', 'private fields + public methods', 'global variables', 'goto'], 1, 'Private data with controlled accessors.']],
    revisionNotes: 'Bundle + hide. private + getters/setters. Validate in setters.',
  }),

  eliteTopic({
    id: 'abstraction',
    title: 'Abstraction',
    theory: `Abstraction focuses on essential features while hiding complex implementation details.

Goal: reduce complexity by showing only what the user needs to know.

Achieved through:
• Abstract classes (partial implementation)
• Interfaces (contracts)
• Encapsulation (hiding details behind public API)

Levels:
• Interface/UI abstraction — buttons and menus.
• API abstraction — List.add() without knowing internal array vs linked list.
• Hardware abstraction — OS hides device driver details.

Abstraction vs Encapsulation (frequently asked):
• Abstraction: DESIGN level — what functionality to expose.
• Encapsulation: IMPLEMENTATION level — how to protect internal state.

Both work together: abstraction defines the interface; encapsulation protects the implementation behind it.`,
    summary: 'Hide complexity; show essentials. Abstract classes and interfaces in Java.',
    definitions: [
      ['Abstraction', 'Showing only essential features while hiding implementation complexity'],
      ['Abstract Class', 'Cannot be instantiated; may have abstract and concrete methods'],
      ['Interface', 'Contract specifying what implementing class must do without specifying how'],
    ],
    realLifeExamples: [
      'Email: you click Send — SMTP, DNS, routing hidden.',
      'Driving: steering and pedals abstract engine/transmission complexity.',
    ],
    codeExamples: [{
      title: 'Abstraction with interface',
      code: `interface PaymentGateway {
    boolean pay(double amount);
    String getTransactionId();
}
class UPIPayment implements PaymentGateway {
    public boolean pay(double amount) {
        // UPI API calls hidden inside
        return true;
    }
    public String getTransactionId() { return "UPI123"; }
}
// Client code only knows PaymentGateway — not UPI internals`,
      explanation: 'Client uses pay() without knowing UPI implementation details.',
    }],
    interview: [
      ['Abstraction vs Encapsulation?', 'Abstraction: what to expose (essential features). Encapsulation: how to hide (private fields, public methods). Abstraction achieved through encapsulation and interfaces.', 'medium'],
      ['How achieved in OOP?', 'Abstract classes, interfaces, access modifiers hiding implementation, layered architecture.', 'easy'],
    ],
    viva: [['Can we have abstraction without encapsulation?', 'Theoretically yes (public everything but simplified API), but in practice encapsulation enforces abstraction.']],
    mcqs: [['Abstraction focuses on:', ['How to hide', 'What to expose', 'Memory allocation', 'Loops'], 1, 'Abstraction = what essential features to show.']],
    revisionNotes: 'Abstraction=WHAT. Encapsulation=HOW. Interface/abstract class achieve abstraction.',
  }),
]
