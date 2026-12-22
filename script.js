 // Fundamentals of JavaScript

 // array 

 var arr = [1, 2, 3, 4, 5];

// arr.forEach(function(val){
//     console.log(val + " hello");
// })
// _____________________________________________________________
// now i want to add 10 in every element of the array

// var newarr = arr.map(function(val){
//     return val + 10;
// })

// console.log(newarr);

//______________________________________________________________
// now i want to a new array with element value more than 3 
// here we use filter method

// var newarr = arr.filter(function(val){
//     if(val > 3) return true;
// })


// console.log(newarr);

//______________________________________________________________
// now i want to find a element by value in the array 
// here we use find method

// var ans = arr.find(function(val){
//     if(val == 7) return val;
// })
// console.log(ans);


//______________________________________________________________
// moving to find index of an element

// arr.indexOf(2);



//______________________________________________________________
// now we will learn objects in javascript

// var obj = {
//     name : "iftikar"
// }

// console.log(obj.name)
// console.log(obj['name'])

// obj.name = "Sakil"  // can Modify the value of the property
// console.log(obj.name)

// Object.freeze(obj) // now we can not modify the value of the property
// obj.name = "Sahil"
// console.log(obj.name) // still it will print "Sakil" because we freezed the object

//_________________________________________________________________________

/* In javascript Function is an object. We can also find the length of function.
which is equal to the number of parameters in the function. */

// function sum(a, b, c) {
//     return a + b + c;
// }

// console.log(sum.length); // it will print 3 because we have 3 parameters in the function

// function abcd(){
//     return 12;  // It can return any type of value like number, string, array, object etc.
// }

// function efgh(){
//     return "Thara bhai Jogindar";  // It can return any type of value like number, string, array, object etc.
// }

// var ans = abcd();
// console.log(ans)

// var ans = efgh();
// console.log(ans)


//_________________________________________________________________________
/* Now let's start coding in Javascript*/
