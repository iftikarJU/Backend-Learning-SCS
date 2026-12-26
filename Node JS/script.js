// const rev = str =>{
//     let newStr = "";

//     for(let i = str.length-1; i>= 0 ; i--){
//         newStr += str[i];
//     }
 
//     return newStr;

// }

// console.log(rev("iftikar"));

// const palin = str =>{

//     let n = str.length

//     let st = 0;
//     let ed = n-1;

//     while(st < ed){
//         if(str[st] != str[ed]) return false;
//         st++
//         ed--
//     }

//     return true;
// }

// console.log(palin("abcdcbaa"));

// const fib = n =>{

//     if(n <=0 ){
//         console.log("Invalid");
//         return "";
//     }

//     let arr = []

//     if(n == 1){
//         arr.push(0);
//         return arr;
//     }

//     if( n == 2){
//         arr.push(0);
//         arr.push(1);
//         return arr;
//     }

//     arr.push(0);
//     arr.push(1);

//     for(let i = 2 ; i < n ; i++){
//         let val = arr[i-1]+arr[i-2];
//         arr.push(val);
//     }

//     return arr;
// }

// console.log(fib(10));


// const vowel = str => {

//     let n = str.length
//     let cnt = 0;

//     for(let i = 0 ; i < n; i++){

//         if(str[i] === 'a'|| str[i] === 'A') cnt++;
//         else if(str[i] === 'e'|| str[i] === 'E') cnt++;
//         else if(str[i] === 'i'|| str[i] === 'I') cnt++;
//         else if(str[i] === 'o'|| str[i] === 'O') cnt++;
//         else if(str[i] === 'u' || str[i] === 'U') cnt++;
//     }

//     return cnt;
// }

// console.log(vowel("iftIkar"));

