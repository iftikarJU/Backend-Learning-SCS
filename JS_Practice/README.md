# Day 1 – JavaScript Fundamentals

Today we covered JavaScript fundamentals, conditional statements, loops, and functions.

**Total Questions:** 25

## Topics Covered
- Variables and Data Types
- Type Conversion
- Operators
- Conditional Statements
- Loops
- Functions
- Basic Problem Solving

---

# 1. Variables, Data Types & Operators

### Q1. Variable Declaration

Declare variables for your name, age, and college name and print them.

**Solution:**
```javascript
let name = "Iftikar";
let age = 23;
let college = "Jadavpur University";

console.log(name);
console.log(age);
console.log(college);
```

### Q2. Data Types

Create variables containing different data types and print their types using `typeof`.

**Solution:**
```javascript
let name = "Iftikar";
let age = 23;
let isStudent = true;
let x;
let y = null;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof x);
console.log(typeof y); // object
```

### Q3. Basic Arithmetic

Perform addition, subtraction, multiplication, division, remainder, and power using two numbers.

**Solution:**
```javascript
let a = 25, b = 10;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
```

### Q4. Type Conversion

Convert strings into numbers, integers, floating-point numbers, and strings.

**Solution:**
```javascript
let a = "100";
let b = "50";

console.log(a + b);                  // 10050
console.log(Number(a) + Number(b));  // 150
console.log(String(a) + " JS");      // 100 JS
console.log(parseFloat("25.75"));    // 25.75
console.log(parseInt("123"));        // 123
```

### Q5. Increment and Decrement

Understand the difference between pre-increment and post-increment.

**Solution:**
```javascript
let x = 10;
let y = 5;

console.log(x++); // 10
console.log(++x); // 12
console.log(y--); // 5
console.log(--y); // 3
```

---

# 2. Conditional Statements

### Q6. Even or Odd

Check whether a number is even or odd.

**Solution:**
```javascript
let num = 15;

if (num % 2 === 0) {
    console.log("Even");
}
else {
    console.log("Odd");
}
```

### Q7. Positive, Negative or Zero

Check whether a number is positive, negative, or zero.

**Solution:**
```javascript
let num = -10;

if (num > 0) {
    console.log("Positive");
}
else if (num < 0) {
    console.log("Negative");
}
else {
    console.log("Zero");
}
```

### Q8. Largest of Three Numbers

Find the largest among three numbers using nested conditions.

**Solution:**
```javascript
let a = 23, b = 2, c = 3;

if (a > b) {
    if (a > c) {
        console.log("Max is a");
    }
    else {
        console.log("Max is c");
    }
}
else {
    if (b > c) {
        console.log("Max is b");
    }
    else {
        console.log("Max is c");
    }
}
```

### Q9. Grade Calculator

Assign grades based on marks.

**Solution:**
```javascript
let marks = 72;

if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
}
else if (marks >= 90) {
    console.log("A");
}
else if (marks >= 80) {
    console.log("B");
}
else if (marks >= 70) {
    console.log("C");
}
else if (marks >= 60) {
    console.log("D");
}
else {
    console.log("F");
}
```

### Q10. Simple Calculator

Perform arithmetic operations using `switch`.

**Solution:**
```javascript
let num1 = 31;
let num2 = 32;
let op = '-';

switch (op) {
    case '+':
        console.log(num1 + num2);
        break;

    case '-':
        console.log(num1 - num2);
        break;

    case '*':
        console.log(num1 * num2);
        break;

    case '/':
        console.log(num2 !== 0 ? num1 / num2 : "Cannot divide by zero");
        break;

    case '%':
        console.log(num1 % num2);
        break;

    default:
        console.log("Invalid operator");
}
```

---

# 3. Loops

### Q11. Print Numbers from 1 to N

Print all numbers from 1 to N using a loop.

**Solution:**
```javascript
let n = 10;

for (let i = 1; i <= n; i++) {
    console.log(i);
}
```

### Q12. Multiplication Table

Print the multiplication table of a given number up to 10.

**Solution:**
```javascript
let num = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}
```

### Q13. Sum of Digits

Calculate the sum of all digits of a number.

**Solution:**
```javascript
let num = 13153;
let sum = 0;

while (num > 0) {
    let digit = num % 10;
    sum += digit;
    num = Math.floor(num / 10);
}

console.log(sum); // 13
```

### Q14. Reverse a Number

Reverse a number without converting it into a string.

**Solution:**
```javascript
let num = 8194;
let revNum = 0;

while (num > 0) {
    let digit = num % 10;
    revNum = revNum * 10 + digit;

    num = Math.floor(num / 10);
}

console.log(revNum); // 4918
```

### Q15. Prime Number Checker

Check whether a number is prime or not.

**Solution:**
```javascript
let num = 31;
let isPrime = true;

if (num <= 1) {
    isPrime = false;
}
else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log(isPrime ? "Prime" : "Not Prime");
```

---

# 4. Functions

### Q16. Basic Function

Create a function that takes two numbers and returns their sum.

**Solution:**
```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20)); // 30
```

### Q17. Arrow Function

Create an arrow function that returns the square of a number.

**Solution:**
```javascript
const square = n => n * n;

console.log(square(5)); // 25
```

### Q18. Even or Odd Function

Create a function that returns whether a number is even or odd.

**Solution:**
```javascript
const checkEvenOdd = num => {
    return num % 2 === 0 ? "Even" : "Odd";
};

console.log(checkEvenOdd(10)); // Even
```

### Q19. Maximum of Three Numbers

Create a function that returns the largest among three numbers.

**Solution:**
```javascript
const largest = (a, b, c) => {
    if (a > b) {
        if (a > c) return a;
        else return c;
    }
    else {
        if (b > c) return b;
        else return c;
    }
};

console.log(largest(4, 6, 2)); // 6
```

### Q20. Factorial

Create a function to calculate the factorial of a number using a loop.

**Solution:**
```javascript
const fact = num => {
    if (num < 0 || !Number.isInteger(num)) {
        return "Invalid";
    }

    let ans = 1;

    while (num > 0) {
        ans *= num;
        num--;
    }

    return ans;
};

console.log(fact(5)); // 120
```

### Q21. Reverse a String

Reverse a string without using the built-in `reverse()` method.

**Solution:**
```javascript
const rev = str => {
    let newStr = "";

    for (let i = str.length - 1; i >= 0; i--) {
        newStr += str[i];
    }

    return newStr;
};

console.log(rev("iftikar")); // rakitfi
```

### Q22. Palindrome Checker

Check whether a string is a palindrome using two pointers.

**Solution:**
```javascript
const palin = str => {
    let st = 0;
    let ed = str.length - 1;

    while (st < ed) {
        if (str[st] !== str[ed]) return false;

        st++;
        ed--;
    }

    return true;
};

console.log(palin("madam")); // true
```

### Q23. Fibonacci Series

Return the first N Fibonacci numbers in an array.

**Solution:**
```javascript
const fib = n => {
    if (n <= 0) return [];

    let arr = [0];

    if (n === 1) return arr;

    arr.push(1);

    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }

    return arr;
};

console.log(fib(7)); // [0, 1, 1, 2, 3, 5, 8]
```

### Q24. Count Vowels

Count the total number of vowels in a string. Handle uppercase and lowercase letters.

**Solution:**
```javascript
const vowel = str => {
    let cnt = 0;

    for (let i = 0; i < str.length; i++) {
        if (
            str[i] === 'a' || str[i] === 'A' ||
            str[i] === 'e' || str[i] === 'E' ||
            str[i] === 'i' || str[i] === 'I' ||
            str[i] === 'o' || str[i] === 'O' ||
            str[i] === 'u' || str[i] === 'U'
        ) {
            cnt++;
        }
    }

    return cnt;
};

console.log(vowel("iftIkar")); // 2
```

### Q25. FizzBuzz

Print numbers from 1 to N using the FizzBuzz rules.

**Solution:**
```javascript
const fizzBuzz = n => {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
};

fizzBuzz(15);
```

---

# Day 1 – Summary

| Topic | Questions | Status |
|---|---:|---|
| Variables & Data Types | 5 | Completed |
| Conditional Statements | 5 | Completed |
| Loops | 5 | Completed |
| Functions | 10 | Completed |
| **Total** | **25** | **Completed** |

## Key Takeaways

- Learned JavaScript variables and data types.
- Practised type conversion and operators.
- Improved conditional logic using `if-else` and `switch`.
- Practised `for`, `while`, and number manipulation.
- Learned function declarations, arrow functions and return statements.
- Solved basic string and number problems.

**Day 1 Completed!** 🚀