# Backend-Learning-SCS
Here we will learn by own

**JavaScript is a high level, single-threaded interpreted**

## 1. Variables in JS

1. var(re-declare or resing allowed), 2. let(re-assign allowed), 3. const

## 2. Primitive vs Reference Type 
**Premitive :** Store Actual value
**Reference :** store a reference(address) to the value in memory

## 3. Dynamic Typing 
It is dynamically typed, which means the type of variable is determined at rutime and can change.

eg: 
    let val = 10 // which is a integer type
    val = "hello" // now val is storing a string 

**Here dont need to re-declare variable**



## 4. Execution Context 
* It is the environment in which JS code is executed
* Every time a function is called, a new execution context is   created.
* It has main three components: 
    1. Variable Environment(stores Variables)
    2. Lexican Environment (handles scope chain)
    3. This Binding (value of thsi)


## 5. Global vs Function Scope
* variables declared outside any fucntion have global scope. 
* Variables declared inside a function have function scope.


## 6. Block Scope
* let and const are block scoped.
* var is not blocked(it is function scoped)

## 7. Lexical Scope
* It means that function can access variables from its outer(parent) scopes, even after the outer function has finished execution.

* The scope is determined at the time of writing the code, not at runtime.

eg: 
    console.log("Lexical scope");

    function outer() {
        let a = 10;

        function inner() {
            console.log(a);
        }

        return inner;  // Correct
    }

    const fn = outer();
    fn();
**Here inner function will execute in runtime now immediately (as inner()  )**


## 8. Hoisting 
Hoisting means JavaScript processes declarations before executing the code, making certain variables and functions available before their declaration appears in the code.

* It is JS's behavious of moving declarations to the top of their scope during the compilation phase(before code execution).
* Only Declarations are hoisted, not initializations. 
* let and const are hoisted but kept in *Temporal Dead Zone* (not initialized).

eg : 

    console.log(a); // undefined
    var a = 10;

    console.log(b); // ReferenceError: Cannot access 'b' before initialization
    let b = 20;

    console.log(c); // ReferenceError: Cannot access 'c' before initialization
    const c = 30;


## 9. Temporal Dead Zone (TDZ)
* The time between entering a block and the actual declaration (initialization) of a let or const variable is called the TDZ.
* During this period, accessing the vaariable throws a Reference Error.

## 10. Variable Creation Phase

* when JS code runs, it goes through two main phases:
    1. Creation Phas(Memory allocation)
    2. Execution Phase (code execution)
* During the creation phase : 
    * variables are hoisted and set to undefined(for var).
    * let and const are hoisted but not initialized (TDZ).
    * function declarations are fully hoisted (with body).


## 11. Function Hoisting 

* Function declarations are fully hoisted (both name and body).
* Function expressions are not hoisted (only the variable declaration is hoisted).
* Arrow functions (being expressions) are also not hoisted. 

# Page 4: Functions Deep Dive

## 12. Function Declaration vs Expression

- Function declaration uses the `function` keyword and has a name (hoisted).
- Function expression assigns a function to a variable (not fully hoisted).
- Both create functions, but their hoisting behavior is different.

### Function Declaration vs Function Expression

| Function Declaration | Function Expression |
|---|---|
| Hoisted (can be called before definition) | Not fully hoisted |
| Created during compilation phase | Created at runtime |
| Has a name (recommended for reusability) | Can be anonymous |

**Example:**

```javascript
// Function Declaration
function greet() {
    console.log("Hello");
}

// Function Expression
const greet = function() {
    console.log("Hello");
};
```

### Hoisting Example

```javascript
// Works (due to hoisting)
sayHi();

function sayHi() {
    console.log("Hi");
}

// Error (not hoisted)
sayHello();

const sayHello = function() {
    console.log("Hello");
};
```

**Key Takeaway:**
- Use function declarations when hoisting is needed.
- Otherwise, prefer function expressions (more flexible).

---

## 13. Arrow Functions

- Arrow functions provide a shorter syntax for writing functions.
- They do not have their own `this`, `arguments`, `super` or `new.target`.
- They are best suited for small, concise functions.

### Syntax

```javascript
// Traditional Function
const add = function(a, b) {
    return a + b;
};

// Arrow Function
const add = (a, b) => {
    return a + b;
};

// Implicit Return (Single Line)
const sum = (a, b) => a + b;
```

### Key Differences

- No own `this` (inherits from surrounding scope).
- No arguments object.
- Cannot be used as constructor (`no new`).
- Shorter syntax.
- Best for callback functions.

### Example: `this` Behavior

```javascript
const obj = {
    name: "Abhi",

    regular: function() {
        console.log(this.name); // Abhi
    },

    arrow: () => {
        console.log(this.name); // undefined (in this example)
    }
};
```

### Use Cases

- Array methods (`map`, `filter`, `reduce`).
- Callbacks (`setTimeout`, event listeners).
- When you don't need your own `this`.

---

## 14. First-Class Functions

- In JavaScript, functions are first-class citizens (first-class functions), which means they can be treated like any other value.

### Functions Can Be:

1. Assigned to variables.
2. Passed as arguments to other functions.
3. Returned from other functions.
4. Stored in data structures (arrays, objects).

### Examples

**1. Assign to a Variable**

```javascript
const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(2, 3)); // 6
```

**2. Pass as an Argument**

```javascript
function operate(a, b, fn) {
    return fn(a, b);
}

console.log(operate(4, 5, multiply)); // 20
```

**3. Return from a Function**

```javascript
function createMultiplier(factor) {
    return function(num) {
        return num * factor;
    };
}

const double = createMultiplier(2);

console.log(double(5)); // 10
```

> Functions are values, just like numbers or strings!

### Real-World Use Cases

- Event handlers.
- Array methods.
- Returning functions from factories.
- Middleware (e.g., Express.js).

---

## 15. Higher-Order Functions

- A higher-order function is a function that either:
    1. Takes one or more functions as arguments, or
    2. Returns a function as its result.
- They are possible because JavaScript has first-class functions.

### Example 1: Function as an Argument

```javascript
function greet(name, fn) {
    console.log("Hello " + name);
    fn();
}

greet("Abhi", () => console.log("Welcome!"));
```

**Output:**
```text
Hello Abhi
Welcome!
```

### Example 2: Function Returning a Function

```javascript
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
```

### Common Higher-Order Functions in JavaScript

| Function | Purpose |
|---|---|
| `map()` | Creates a new array by transforming elements |
| `filter()` | Filters elements based on a condition |
| `reduce()` | Reduces an array to a single value |
| `forEach()` | Executes a function for each element |
| `sort()` | Sorts array elements |
| `setTimeout()` | Executes a callback after a delay |
| Event Listeners | Execute callbacks when events occur |
| Custom HOFs | User-defined higher-order functions |

**Key Takeaway:**
- Higher-order functions make code more modular, reusable and expressive.

# Page 5: Closures

## 16. Closures

- A closure is a function bundled together with its lexical environment (references to variables from its outer scope), even after the outer function has finished executing.
- In simple words, a closure allows a function to remember and access variables from its outer scope, even when that outer function has finished.

**Closure = Function + Its Lexical Environment**

### Example

```javascript
function outer() {
    let message = "Hello";

    return function inner() {
        console.log(message);
    };
}

const fn = outer();
fn(); // Hello
```

### How It Works?

1. `outer()` creates the variable `message`.
2. `inner()` is returned.
3. Even after `outer()` finishes, `inner()` still has access to `message`.
4. This is called a closure.

### Key Points

- Closures are created at function creation time.
- They keep a reference to the outer scope.
- Outer variables are not copied, just referenced.
- Helps in data privacy and function factories.

---

## 17. Closure + Private State

- Closures can be used to create private variables, which cannot be accessed directly from outside.
- This helps in data encapsulation (like private variables in classes).
- Each instance has its own separate lexical environment.

### Example: Counter Using Closure

```javascript
function createCounter() {
    let count = 0; // Private variable

    return {
        increment: function() {
            count++;
            console.log(count);
        },

        decrement: function() {
            count--;
            console.log(count);
        },

        getCount: function() {
            return count;
        }
    };
}

const counter = createCounter();

counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1

console.log(counter.getCount()); // 1
```

```javascript
console.log(count); // ReferenceError
```

**Output:**
```text
1
2
1
1
```

### Key Takeaway

- Closures enable data privacy.
- Used to create function-based modules.
- Useful before ES6 classes (and still relevant).

---

## 18. Closures in Loops

- A common interview question where closures behave differently with `var` and `let`.
- When using `var`, all functions share the same variable because `var` is function-scoped.
- Using `let` creates a new binding for each iteration (block-scoped), so each function gets its own copy.

### Example 1: Using var (Problem)

```javascript
var funcs = [];

for (var i = 0; i < 3; i++) {
    funcs.push(function() {
        console.log(i);
    });
}

funcs[0](); // 3
funcs[1](); // 3
funcs[2](); // 3
```

**Why?**

All functions print `3` because they share the same variable `i`, and by the time they run, `i = 3`.

### Example 2: Using let (Correct)

```javascript
var funcs = [];

for (let i = 0; i < 3; i++) {
    funcs.push(function() {
        console.log(i);
    });
}

funcs[0](); // 0
funcs[1](); // 1
funcs[2](); // 2
```

**Why?**

Each iteration has a new binding of `i` (0, 1, 2), so each function remembers its own value.

**Additional Note:**

We can also use an IIFE with `var` to achieve similar behavior.

---

## 19. Practical Closure Use Cases

### 1. Function Factories

Closures allow us to create specialized functions with predefined data.

```javascript
function multiply(factor) {
    return function(num) {
        return num * factor;
    };
}

const double = multiply(2);

console.log(double(5)); // 10
```

Here, `multiply(2)` returns a function that remembers `factor = 2`.

### 2. Memoization (Caching)

Closures can store results to avoid expensive computations.

```javascript
function memoize(fn) {
    const cache = {};

    return function(n) {
        if (n in cache) return cache[n];

        cache[n] = fn(n);
        return cache[n];
    };
}
```

- Cache is private and persists across function calls.

### 3. Event Handlers

Closures are commonly used in event listeners to maintain state.

### 4. Module Pattern

Used to create private variables and expose only necessary methods (before ES6 modules).

### Key Takeaway

Closures are powerful and widely used in real-world JavaScript.

---

# Page 6: `this` Keyword Deep Dive

## 20. `this` Keyword

- `this` refers to the object that is executing the current function.
- The value of `this` is determined by HOW the function is called, not where it is defined.
- Its value changes based on the context (global, object, function, arrow, etc.).

### Different Contexts

| Context | Value of `this` | Example |
|---|---|---|
| Global context | `window` (browser), `undefined` (strict mode) | `console.log(this)` |
| Object method | The object itself | `obj.method()` |
| Regular function | `window` / `undefined` (strict mode) | `function() {}` |
| Constructor function | Newly created object | `new Person()` |
| Arrow function | Inherits from parent scope | `() => {}` |

### Example

```javascript
console.log(this); // window (in browser)

function show() {
    console.log(this);
    // window (non-strict mode)
    // undefined (strict mode)
}

show();
```

**Important:**

Arrow functions do not have their own `this`. They inherit it from the enclosing scope.

---

## 21. call() Method

- `call()` invokes a function immediately with a specified `this` value and individual arguments.

### Syntax

```javascript
func.call(thisArg, arg1, arg2, ...);
```

### Example

```javascript
function greet(greeting) {
    console.log(greeting + " " + this.name);
}

const person = {
    name: "Abhi"
};

greet.call(person, "Hello"); // Hello Abhi
```

**Use Case:**

Useful when you want to invoke a function immediately and specify its `this` manually.

---

## 22. apply() Method

- `apply()` is similar to `call()`, but it takes arguments as an array (or array-like object).

### Syntax

```javascript
func.apply(thisArg, [arg1, arg2, ...]);
```

### Example

```javascript
function greet(greeting, age) {
    console.log(
        greeting + ", I am " + this.name +
        " and I am " + age
    );
}

const person = {
    name: "Abhi"
};

greet.apply(person, ["Hi", 25]);
// Hi, I am Abhi and I am 25
```

**Use Case:**

Useful when you already have the arguments in an array.

---

## 23. bind() Method

- `bind()` does not invoke the function immediately.
- It returns a new function with the specified `this` value permanently bound.

### Syntax

```javascript
func.bind(thisArg, arg1, arg2, ...);
```

### Example

```javascript
function greet(greeting) {
    console.log(greeting + " " + this.name);
}

const person = {
    name: "Abhi"
};

const boundGreet = greet.bind(person, "Hello");

boundGreet(); // Hello Abhi
```

**Use Case:**

Commonly used in event handlers and callbacks to preserve the context.

### Real-World Use Case

```javascript
const button = {
    name: "ClickMe",

    handleClick: function() {
        console.log("Button:", this.name);
    }
};

setTimeout(button.handleClick.bind(button), 1000);

// Button: ClickMe
```

---

### Comparison: call vs apply vs bind

| Method | Invokes Immediately? | Arguments | Returns |
|---|---|---|---|
| `call()` | Yes | Individual arguments | Function result |
| `apply()` | Yes | Array of arguments | Function result |
| `bind()` | No | Individual arguments | New function |

---

### How is `this` Decided?

The value of `this` follows these rules:

1. **Is it an arrow function?**
   - Yes → Inherits from parent scope.

2. **Is it called with `new`?**
   - Yes → Refers to the newly created object.

3. **Is it called with `call()`, `apply()` or `bind()`?**
   - Yes → Refers

# Page 8: Classes & Inheritance

## 29. ES6 Classes

- Introduced in ES6 (2015) as a cleaner syntax over prototype-based inheritance.
- Classes are syntactic sugar over constructor functions and prototypes.
- They do not introduce a new object-oriented model, but make it easier to write and understand.

### Syntax

```javascript
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hi, I'm ${this.name}`);
    }
}

const u1 = new User("Abhi", 25);
u1.greet(); // Hi, I'm Abhi
```

### Key Points

- Use the `class` keyword.
- `constructor()` is optional.
- Methods are added to the prototype (not recreated for every instance).
- Classes support inheritance using `extends`.

### Behind the Scenes (Equivalent)

```javascript
function User(name, age) {
    this.name = name;
    this.age = age;
}

User.prototype.greet = function() {
    console.log(`Hi, I'm ${this.name}`);
};
```

> Classes are just a cleaner way to write prototype-based code!

---

## 30. Constructor

- The `constructor()` method is a special method for creating and initializing an object created with a class.
- It is called automatically when a new instance is created using the `new` keyword.
- We use this to set initial values (instance properties).

### Example

```javascript
class Product {
    constructor(name, price) {
        this.name = name;   // Instance property
        this.price = price; // Instance property
    }

    show() {
        console.log(`${this.name} - ₹${this.price}`);
    }
}

const p = new Product("Laptop", 75000);
p.show(); // Laptop - ₹75000
```

### Important

- `constructor()` is called with the `new` keyword.
- `this` refers to the newly created object.
- If we don't define `constructor()`, JavaScript provides a default empty constructor.

### Instance Properties vs Prototype Methods

| Instance Properties (inside constructor) | Prototype Methods (class methods) |
|---|---|
| Added to each object (instance). | Added to the prototype. |
| Each instance gets its own copy. | Shared across all instances. |
| Used for unique data (name, age, etc.). | More memory efficient. |
| Example: `this.name` | Example: `greet()` |

---

## 31. extends (Inheritance)

- The `extends` keyword is used to create a child class that inherits properties and methods from a parent class.
- The child class gets access to the parent class's prototype chain.
- We can also override parent methods in the child class.

### Example

```javascript
class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`Hi, I'm ${this.name}`);
    }
}

class Developer extends Person {
    constructor(name, role) {
        super(name); // Call parent constructor
        this.role = role;
    }

    work() {
        console.log(`${this.name} is a ${this.role}`);
    }
}

const d = new Developer("Abhi", "Frontend Dev");

d.greet(); // Hi, I'm Abhi
d.work();  // Abhi is a Frontend Dev
```

### Visual Representation

```text
Person (Parent Class)
    |
    | constructor()
    | greet()
    |
    ↓ extends
Developer (Child Class)
    |
    | constructor()
    | work()
    | inherits greet()
```

### Prototype Chain

```text
Developer.prototype
        ↓
Person.prototype
        ↓
Object.prototype
        ↓
null
```

### Check Inheritance

```javascript
console.log(d instanceof Developer); // true
console.log(d instanceof Person);    // true
```

---

## 32. super Keyword

- The `super` keyword is used to call the parent class's constructor or methods.
- It must be called before using `this` in the child class constructor.
- It can also be used to call parent class methods.

### Example 1: Calling Parent Constructor

```javascript
class Car {
    constructor(brand) {
        this.brand = brand;
    }
}

class ElectricCar extends Car {
    constructor(brand, battery) {
        super(brand); // Calls Car constructor
        this.battery = battery;
    }
}

const tesla = new ElectricCar("Tesla", "75kWh");

console.log(tesla.brand);   // Tesla
console.log(tesla.battery); // 75kWh
```

### Example 2: Calling Parent Method

```javascript
class Animal {
    speak() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    speak() {
        super.speak(); // Call parent method
        console.log("Dog barks");
    }
}

const dog = new Dog();
dog.speak();
```

**Output:**

```text
Animal makes a sound
Dog barks
```

### Rules to Remember

- `super()` must be called before using `this` in the child constructor.
- `super` can only be used in a derived class (class extending another class).
- It can be used to call parent methods using `super.method()`.
- It cannot be used outside classes.

### Common Use Cases

- Call parent constructor.
- Call parent methods (when overriding).
- Useful in multi-level inheritance.

### Key Takeaway

- `extends` and `super` make inheritance easy in JavaScript.
- Understand the prototype chain behind it for interviews.

