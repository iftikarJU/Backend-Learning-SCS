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
* var is nto blocked(it is function scoped)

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
