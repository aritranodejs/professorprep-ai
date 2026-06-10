import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const pythonTopics: Topic[] = [
  buildTopic('variables', 'Variables and Naming', `Python variables are names bound to objects — no declaration needed. Assignment creates reference: x = 10 binds name x to int object 10.

Naming: letters, digits, underscore; cannot start with digit. Case-sensitive. Conventions: snake_case for variables/functions, PascalCase for classes, UPPER_CASE for constants.

id() returns object identity. Multiple names can reference same object (aliasing).`, 'Variables are references to objects; dynamic typing; snake_case convention.', [
    ['Variable', 'Name that refers to an object in memory — no type declaration required'],
    ['Dynamic Typing', 'Type associated with object at runtime, not with variable name'],
  ], [
    ['Is Python statically or dynamically typed?', 'Dynamically typed — variable type determined at runtime. Same name can refer to different types: x=5 then x="hello".', 'easy'],
    ['What are Python naming conventions?', 'snake_case variables/functions, PascalCase classes, UPPER_CASE constants, _leading underscore for internal use, __double for name mangling.', 'easy'],
  ]),

  buildTopic('data-types', 'Data Types', `Numeric: int (unlimited precision), float, complex. Sequence: str, list, tuple. Set: set, frozenset. Mapping: dict. bool is subclass of int. NoneType: None.

Mutable: list, dict, set. Immutable: int, float, str, tuple, frozenset. type() and isinstance() for checking.`, 'int, float, str, list, tuple, dict, set; mutable vs immutable.', [
    ['Mutable', 'Object can be modified after creation — list, dict, set'],
    ['Immutable', 'Object cannot change — int, str, tuple, frozenset'],
    ['Dictionary', 'Key-value mapping; keys must be hashable (immutable)'],
  ], [
    ['Difference between list and tuple?', 'List: mutable [], methods append/remove. Tuple: immutable (), hashable, faster, used for fixed records and dict keys.', 'easy'],
    ['What is None in Python?', 'NoneType singleton representing absence of value. Default return of functions without return statement. Falsy in boolean context.', 'easy'],
    ['Difference between == and is?', '== compares values (__eq__). is compares object identity (same memory address). Use is only for None, True, False.', 'medium'],
  ]),

  buildTopic('strings', 'Strings', `str is immutable sequence of Unicode characters. Indexing s[0], slicing s[1:4], s[::-1] reverse. Methods: upper(), lower(), strip(), split(), join(), replace(), find(), format(), f-strings f"{name}".

Immutable: operations return new strings. Encoding: str.encode(), bytes.decode(). Raw strings r"\\n" for regex paths.`, 'str immutable; slicing; f-strings; split/join.', [
    ['String', 'Immutable sequence of Unicode characters in Python'],
    ['f-string', 'Formatted string literal f"{var}" — Python 3.6+ preferred formatting'],
    ['Slicing', 's[start:stop:step] — extracts substring; omit start/stop for beginning/end'],
  ], [
    ['Is string mutable in Python?', 'No — str is immutable. s[0]="x" raises TypeError. Operations like upper() return new string.', 'easy'],
    ['Difference between split() and join()?', 'split(delim) breaks string into list. join(iterable) combines strings with separator: ",".join(["a","b"]) = "a,b".', 'medium'],
  ], {
    codeExamples: [{ title: 'String operations', code: `s = "  Hello World  "
print(s.strip().lower())       # hello world
print(s.split())               # ['Hello', 'World']
print("-".join(["a","b","c"])) # a-b-c
name = "Aritra"
print(f"Hello, {name}!")       # Hello, Aritra!`, explanation: 'strip, split, join, f-string formatting.' }],
  }),

  buildTopic('lists', 'Lists', `list is ordered mutable sequence. Create: [1,2,3] or list(). Methods: append, extend, insert, remove, pop, sort, reverse, index, count. List comprehension: [x*2 for x in range(10) if x%2==0].

Negative indexing: -1 is last. Slicing creates shallow copy. + concatenates lists.`, 'list: mutable ordered sequence; comprehensions; append/pop.', [
    ['List', 'Ordered mutable collection allowing duplicate elements'],
    ['List Comprehension', 'Concise syntax [expr for item in iterable if condition]'],
  ], [
    ['append vs extend?', 'append(x) adds single element (even if list). extend(iterable) adds each element. [1,2].append([3,4])→[1,2,[3,4]]. extend→[1,2,3,4].', 'easy'],
    ['Shallow vs deep copy of list?', 'copy() or [:] shallow — nested objects shared. copy.deepcopy() recursive copy. Modifying nested list affects original in shallow copy.', 'medium'],
  ]),

  buildTopic('tuples', 'Tuples', `tuple is ordered immutable sequence. (1,2,3) or 1,2,3. Single element needs comma: (1,). Packing/unpacking: a,b,c = (1,2,3).

Use: fixed records, function return multiple values, dict keys, protect data from modification. Faster than list.`, 'tuple: immutable; unpacking; dict keys.', [
    ['Tuple', 'Ordered immutable sequence — cannot add, remove, or modify elements'],
    ['Unpacking', 'Assigning tuple elements to variables: x, y = (1, 2)'],
  ], [
    ['Why use tuple over list?', 'Immutable guarantees, hashable (dict key), faster, semantic signal that data should not change. Function returns multiple values.', 'medium'],
  ]),

  buildTopic('sets', 'Sets', `set is unordered collection of unique elements. {1,2,3} or set(). add, remove, discard. Operations: union |, intersection &, difference -, symmetric_difference ^.

frozenset is immutable hashable set. Remove duplicates: list(set(lst)). Membership O(1) average.`, 'set: unique unordered; union, intersection; frozenset immutable.', [
    ['Set', 'Unordered collection with no duplicate elements'],
    ['frozenset', 'Immutable version of set — can be dict key or set element'],
  ], [
    ['How to remove duplicates from list?', 'list(set(my_list)) — loses order. Ordered: list(dict.fromkeys(my_list)) Python 3.7+.', 'easy'],
  ]),

  buildTopic('dictionaries', 'Dictionaries', `dict maps hashable keys to values. {key: value}. get(key, default), keys(), values(), items(). dict comprehension {k:v for ...}. Ordered by insertion (Python 3.7+).

Keys must be immutable. defaultdict, Counter from collections. pop, update, setdefault.`, 'dict: key-value; get; items(); comprehensions.', [
    ['Dictionary', 'Mutable mapping of hashable keys to arbitrary values'],
    ['Hashable', 'Object with fixed hash value — can be dict key (str, int, tuple not list)'],
  ], [
    ['What happens if key not in dict with d[key]?', 'Raises KeyError. Use d.get(key, default) for safe access returning default if missing.', 'easy'],
    ['How are dicts ordered in Python 3.7+?', 'Insertion order preserved — language guarantee since 3.7. Earlier versions unordered.', 'medium'],
  ]),

  buildTopic('functions', 'Functions', `def function_name(params): defines function. return sends value back. Default args: def f(x=10). *args tuple of extra positional. **kwargs dict of extra keyword.

First-class: assign to variable, pass as argument, return from function. Docstring """documents function""".`, 'def, return, *args, **kwargs; first-class functions.', [
    ['*args', 'Collects extra positional arguments into tuple'],
    ['**kwargs', 'Collects extra keyword arguments into dictionary'],
    ['Docstring', 'String literal first in function body documenting purpose'],
  ], [
    ['What is mutable default argument trap?', 'def f(lst=[]) — same list reused across calls. Fix: def f(lst=None): lst = lst or []. Default evaluated once at definition.', 'hard'],
    ['Difference between *args and **kwargs?', '*args: extra positional → tuple. **kwargs: extra keyword → dict. Order: positional, *args, keyword-only, **kwargs.', 'medium'],
  ]),

  buildTopic('lambda-map-filter', 'Lambda, map, filter, reduce', `lambda args: expression — anonymous one-line function. map(func, iter) applies func to each. filter(func, iter) keeps truthy results. reduce(func, iter) from functools cumulative.

Prefer list comprehensions for readability. map/filter return iterators in Python 3.`, 'lambda anonymous; map/filter/reduce functional tools.', [
    ['Lambda', 'Anonymous function defined with lambda keyword — single expression only'],
    ['map', 'Applies function to every item of iterable'],
    ['filter', 'Keeps elements where function returns True'],
  ], [
    ['map vs list comprehension?', 'map(func, iter) equivalent to [func(x) for x in iter]. Comprehension more readable and Pythonic. map slightly faster for simple built-ins.', 'medium'],
  ], {
    codeExamples: [{ title: 'map, filter, lambda', code: `nums = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x**2, nums))
evens = list(filter(lambda x: x % 2 == 0, nums))
# Comprehension equivalent:
squares = [x**2 for x in nums]
evens = [x for x in nums if x % 2 == 0]`, explanation: 'Comprehensions preferred over map/filter for clarity.' }],
  }),

  buildTopic('decorators', 'Decorators', `Decorator wraps function to extend behavior. @decorator above def is syntactic sugar for func = decorator(func). Decorator is callable taking function, returning wrapper.

Uses: logging, timing, auth, @property, @staticmethod, @classmethod, @lru_cache. functools.wraps preserves metadata.`, '@decorator wraps functions; functools.wraps.', [
    ['Decorator', 'Function taking another function and extending behavior without modifying source'],
    ['@property', 'Decorator making method accessible as attribute — getter/setter'],
  ], [
    ['How do decorators work?', '@timer above def f is f = timer(f). timer receives f, returns wrapper that calls f with optional before/after logic. Closures capture f.', 'medium'],
  ]),

  buildTopic('generators', 'Generators', `yield pauses function returning value; resumes on next(). Generator function returns generator iterator. Memory efficient for large sequences.

Generator expression: (x*2 for x in range(10**6)). One-time use. Iterator protocol: __iter__, __next__, StopIteration.`, 'yield; lazy generators; memory efficient.', [
    ['Generator', 'Function using yield producing iterator lazily'],
    ['yield', 'Pauses function, returns value, saves state for next call'],
  ], [
    ['Generator vs list comprehension?', 'Generator O(1) memory, one-time iteration. List O(n) memory, reusable. Use generator for large/infinite data.', 'medium'],
  ]),

  buildTopic('modules-packages', 'Modules and Packages', `Module is .py file. import module, from module import name, import module as alias. __name__ == "__main__" when run directly.

Package is folder with __init__.py. pip installs from PyPI. venv creates isolated environments. Standard library: os, sys, math, json, datetime, collections.`, 'import modules; packages with __init__.py; pip; venv.', [
    ['Module', 'Python file containing definitions executed on import'],
    ['Package', 'Directory of modules with __init__.py'],
    ['venv', 'Virtual environment isolating project dependencies'],
  ], [
    ['Difference between import x and from x import y?', 'import math — access math.sqrt(). from math import sqrt — sqrt() directly. from math import * pollutes namespace — avoid.', 'easy'],
    ['What is __name__ == "__main__"?', 'True when script run directly, False when imported. Allows test code: if __name__ == "__main__": main().', 'medium'],
  ]),

  buildTopic('exception-handling-py', 'Exception Handling', `try-except-else-finally. except ExceptionType as e: handles specific. else runs if no exception. finally always runs.

raise throws exception. Custom exceptions inherit Exception. else clause runs if try succeeds. Do not use bare except:.`, 'try-except-finally; raise; custom exceptions.', [
    ['Exception', 'Error disrupting normal flow — caught by except block'],
    ['finally', 'Block always executed — cleanup regardless of exception'],
  ], [
    ['Difference between else and finally in try?', 'else: runs only if no exception in try. finally: always runs — cleanup. else before finally.', 'medium'],
  ]),

  buildTopic('file-handling-py', 'File Handling', `open(path, mode) — modes: r, w, a, rb, wb. with open(...) as f: auto-closes. f.read(), readline(), readlines(). write(), writelines().

json.load/dump, csv module. pathlib.Path modern path handling. encoding="utf-8" for text files.`, 'open with context manager; json, csv, pathlib.', [
    ['Context Manager', 'with statement ensuring resource cleanup — calls __enter__ and __exit__'],
    ['pathlib', 'Object-oriented filesystem paths — Path("dir") / "file.txt"'],
  ], [
    ['Why use with open() instead of open()?', 'Guarantees file closed even if exception — calls f.close() in __exit__. Prevents resource leaks.', 'easy'],
  ]),

  buildTopic('oop-python', 'OOP in Python', `class defines objects. __init__ constructor, self instance reference. Inheritance class Child(Parent). super() calls parent. Encapsulation: _protected, __mangled.

Polymorphism via duck typing — if it walks like duck... Multiple inheritance with MRO. @property for getters.`, 'class, __init__, inheritance, MRO, duck typing.', [
    ['__init__', 'Constructor method initializing instance attributes'],
    ['MRO', 'Method Resolution Order — C3 linearization for multiple inheritance'],
    ['Duck Typing', 'Type determined by methods/behavior not explicit inheritance'],
  ], [
    ['What is MRO?', 'Order Python searches base classes for method. Child.__mro__ or Child.mro(). C3 algorithm ensures consistent order. super() follows MRO.', 'hard'],
  ]),

  buildTopic('iterators', 'Iterators and Iterables', `Iterable has __iter__() returning iterator. Iterator has __iter__ and __next__() raising StopIteration. for loop calls iter() then next().

iterable: list, str, dict. iterator: generator, file. iter() gets fresh iterator from iterable.`, 'Iterable vs iterator; __iter__, __next__; for loop protocol.', [
    ['Iterable', 'Object with __iter__ returning iterator — can be looped multiple times'],
    ['Iterator', 'Object with __next__ producing values until StopIteration'],
  ], [
    ['Is list iterator?', 'List is iterable not iterator. iter(list) returns new iterator each time. Iterator exhausted after one pass.', 'medium'],
  ]),

  buildTopic('context-managers', 'Context Managers', `with statement uses context manager — __enter__ and __exit__ methods. __exit__ receives exception info, can suppress by returning True.

contextlib.contextmanager decorator creates from generator. Used for files, locks, database connections.`, 'with statement; __enter__/__exit__; contextlib.', [
    ['Context Manager', 'Object defining __enter__ and __exit__ for with statement resource management'],
  ], [
    ['How to create custom context manager?', 'Class with __enter__(self) and __exit__(self, exc_type, exc_val, exc_tb). Or @contextmanager decorator on generator with yield.', 'medium'],
  ]),

  buildTopic('regex', 'Regular Expressions', `re module: re.search(pattern, string), re.match (start only), re.findall, re.sub. Metacharacters: . * + ? [] () | ^ $.

Raw strings r"\\d+" for patterns. Groups with () capture. compile() for repeated use.`, 're module; search, match, findall, sub; raw strings.', [
    ['Regular Expression', 'Pattern describing set of strings — powerful text matching'],
    ['re.findall', 'Returns all non-overlapping matches as list'],
  ], [
    ['search vs match in re?', 're.search finds anywhere in string. re.match only at beginning. search more commonly used.', 'easy'],
  ]),

  buildTopic('virtual-environments', 'Virtual Environments', `venv module: python -m venv myenv. Activate: source myenv/bin/activate (Linux). pip install -r requirements.txt.

Isolates project dependencies. requirements.txt lists packages. pip freeze > requirements.txt. Never install globally for projects.`, 'venv isolates dependencies; pip; requirements.txt.', [
    ['Virtual Environment', 'Isolated Python installation with own packages separate from system Python'],
    ['pip', 'Package installer for Python — installs from PyPI'],
  ], [
    ['Why use virtual environment?', 'Avoid dependency conflicts between projects. Reproducible environments. requirements.txt shares exact versions with team.', 'easy'],
  ]),

  buildTopic('operators', 'Operators in Python', `Arithmetic: + - * / // % **. Comparison: == != < > <= >=. Logical: and or not. Bitwise: & | ^ ~ << >>. Assignment: = += -=. Identity: is is not (same object). Membership: in not in.`, 'Arithmetic, comparison, logical, identity, membership operators.', [
    ['//', 'Floor division — integer division truncating toward negative infinity'],
    ['is vs ==', 'is checks object identity (same memory). == checks value equality.'],
  ], [
    ['Difference // and /?', '/ always float division in Python 3. // floor division.', 'easy'],
    ['When use is?', 'Compare with None: x is None. Not for comparing values of strings/ints (use ==).', 'medium'],
  ]),

  buildTopic('control-flow', 'Control Flow', `if elif else for branching. Truthy values: non-zero numbers, non-empty collections, True. Falsy: 0, 0.0, '', [], {}, None, False. Ternary: x if condition else y.`, 'if elif else, truthiness, ternary operator.', [
    ['Truthy', 'Value that evaluates to True in boolean context'],
    ['elif', 'Else-if — checked only when previous conditions false'],
  ], [
    ['What is truthy in Python?', 'Non-zero numbers, non-empty sequences/collections, True. Empty and None are falsy.', 'easy'],
  ]),

  buildTopic('loops', 'Loops in Python', `for iterates over iterable (range, list, string). while repeats while condition true. break exits loop, continue skips iteration. else on loop runs if no break. range(start, stop, step).`, 'for, while, break, continue, loop else, range.', [
    ['for loop', 'Iterates over elements of iterable — not C-style index loop unless using range'],
    ['range', 'Immutable sequence of numbers — memory efficient'],
  ], [
    ['for vs while?', 'for when iterations known or over collection. while when condition-driven.', 'easy'],
    ['What does else on for do?', 'Executes if loop completes without break — useful in search patterns.', 'medium'],
  ], [], { codeExamples: [{ title: 'for with range', code: `for i in range(1, 6):
    print(i, end=' ')
# Output: 1 2 3 4 5`, explanation: 'range(1,6) is 1 through 5.' }] }),

  buildTopic('input-output-py', 'Input and Output in Python', `print(value, sep, end, file) outputs to stdout. input(prompt) reads string from user. int(input()) for numeric input. f-strings and format for formatted output.`, 'print, input, formatting output.', [
    ['input()', 'Reads line from stdin as string — always returns str'],
  ], [
    ['How read integer from user?', 'int(input("Enter number: ")) with try-except for validation.', 'easy'],
  ]),

  buildTopic('gil', 'GIL and Concurrency', `CPython GIL allows one thread executing bytecode at a time. CPU-bound threading does not parallelize. I/O-bound threading works (GIL released during I/O).

multiprocessing for CPU parallelism. asyncio for concurrent I/O. concurrent.futures ThreadPoolExecutor/ProcessPoolExecutor.`, 'GIL limits CPU threads; multiprocessing; asyncio.', [
    ['GIL', 'Global Interpreter Lock — mutex protecting Python object access in CPython'],
    ['asyncio', 'Asynchronous I/O framework using async/await event loop'],
  ], [
    ['threading vs multiprocessing in Python?', 'threading: shared memory, GIL limits CPU parallelism, good for I/O. multiprocessing: separate processes, true parallelism, higher memory overhead.', 'hard'],
  ]),
]
