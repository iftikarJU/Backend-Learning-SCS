


class user{

    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    greet(){
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

const user1 = new user('Alice', 30);
user1.greet(); // Output: Hello, my name is Alice and I am 30 years old.