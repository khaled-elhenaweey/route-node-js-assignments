//  Part 2: Essay Questions:

// 1- What is the difference between forEach and for...of? When would you use each?

/*
    forEach:

    - is array prototype method 
    - cannot be stopped or broken out so not support break or continue
    - does not wait for promises and ignoring await 
    - provides the callback with three arguments element , index and array

    - USE When:
        - performing straight forward sync side effects on every element of an array
        - working in functional programming pipeline where method chaining is preferred and early 
        termination is not required

    for ...of:

    - is a control flow statement iterates over any iterable object (Arrays, Strings, Maps, Sets, NodeLists)
    - fully supports break , continue and return statements
    - handles async operations and await keyword
    - directly evaluates values without built in index tracking

    - USE When:
        - you need ability to ext the loop early using break or skip with continue
        - working with async code that requires await inside the loop 
        - iterating over non array such as Sets , Maps


*/

// 2- What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

/*
    Hoisting:
    - is JS behavior of moving declarations to the top of their respective scope
    during the compilation phase

        - Var :
        declarations ==> hoisted to the top of their function or global scope 
        and automatically initialized with undefined

        - Const and Let :
        declarations ==> hoisted to top of their of block scope but not initialized
        when accessing them before their declaration line results in reference error 

        -Function declarations:
        Both the function name and its body are fully hoisted, 
        allowing execution before the function is physically defined in the code. 
        Function expressions assigned to variables follow variable hoisting rules.
    
    Temporal Dead Zone (TDZ):
    - TDZ is the period during execution where let and const variables exist in memory
    within their scope but have not yet been evaluated and initialized
        - start from the  block scope start and ends when the variable's declaration statement
        -
*/
console.log(x);
var x = 10;
console.log(x);

sayHello();
function sayHello() {
  console.log("Hello");
}
// sayGoodbye()
var sayGoodbye = function () {
  console.log("Goodbye");
};

// console.log(apiKey);
let apiKey = "secret_123";
console.log(apiKey);

// 3- What are the main differences between == and ===?

/*
    == (equality operator):
    - converting operands to common type before making comparison
    - slower performance 
    - not recommended as best practice guidelines
    
    === (strict equality operator):
    - do not perform type coercion both the value and data type must match
    - in the performance is slightly faster because it skips the type conversion tep
    - it is standard and recommend using  as best practice
*/

// 4- Explain how try-catch works and why it is important in async operations

/*
    try...catch:
        
        HOW:
        - the executes code inside the try block and the error execution in the catch block 
        - the catch block receives an error object  containing properties like message and stack
        - finally is optional block executes ofter the try or catch block completes
        
        WHY:
        - async operations like API requests fetch, database queries or file reads depend
        on external systems that can fail unexpectedly due to network drops
        - uncaught async errors can result in silent failures or application crashes
        try...catch ensures errors are safely contained so you can provide fallback UI states
*/

// 5- What's the difference between type conversion and coercion? Provide examples of each.

/*
    Type Conversion:
    - do it manually by built in functions or methods 
        EXAMPLES:
        - String to Number: Number("123") converts the string  into the number 123
        - Number to String: String(456) converts the number 456 into the string "456"
        - Any to Boolean: Boolean(0) converts the number 0 into the boolean false

    Type Coercion:
    - the JS do it automatically converts data type behind the scenes
        EXAMPLES:
        - Numeric Subtraction:

        "5" - 2 results in 3 
        because the minus (-) operator forces JavaScript to coerce the string into a number
        
        - String Concatenation:

        "Result: " + 10 results in "Result: 10" 
        because the plus (+) operator coerces the number 10 into a string
        
        - Conditional Evaluation:
        
        if ("hello") evaluates to true 
        because non-empty strings are implicitly coerced into a truthy boolean value in conditional statements
*/
