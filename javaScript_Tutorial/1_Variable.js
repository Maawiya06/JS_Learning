/* 
variables:
variable are initialize by 
      let, 
      var, 
      const
*/

let message;
message ="Hey, How are you?";
console.log(message);

let a = 23, b = 90, c = 80;
console.log(a, b, c);


// creating const -> in const the varibale will be locaked there is no change after that
const user ="Ameer is working at late night";

console.log(user);

//user = "It is his hobby";


// var = user global scope or functional scope, it can be rewrite
var myadd = 56;
if(5 > 2){
    console.log("inside bloack");
    let add = "delhi";
    console.log(add);
    var city = "Delhi";
    console.log(myadd);
}

console.log(city);

/** Naming Variables
 1. alphabet, but it can not start from digit
 2. Name must be conatains only letter, digits, or Symbols and only $ and _
 3. keyword can not be used as a variable name
 4. case Sensetive 
 **/