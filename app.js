"use strict";
/*
const num1Input = document.getElementById('num1') as HTMLInputElement;
const num2Input = <HTMLInputElement>document.getElementById('num2');
const buttonElement = document.querySelector('button') as HTMLButtonElement;

function add(a: number, b: number) {
  return a + b;
}

// function printResult(result: number) {
//   console.log(result);
// }

/*
function printResult(result: any, printMode: string = '') {
  if (printMode === 'console') {
    console.log(result);
  } else if (printMode === 'alert') {
    alert(result);
  }
}
*/
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    print() {
        console.log(this.name);
    }
}
// class User {
//   constructor(
//     public name: string,
//     private age: number,
//   ) {}
// }
class Admin extends User {
    permissions;
    constructor(name, age, permissions) {
        super(name, age);
        this.permissions = permissions;
    }
}
const user1 = new User('jack', 34);
console.log(user1.name);
// console.log(user1.age); //Property 'age' is private and only accessible within class 'User'.
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const buttonElement = document.querySelector('button');
function add(a, b) {
    return a + b;
}
var OutputMode;
(function (OutputMode) {
    OutputMode[OutputMode["CONSOLE"] = 0] = "CONSOLE";
    OutputMode[OutputMode["ALERT"] = 1] = "ALERT";
})(OutputMode || (OutputMode = {}));
function printResult(result, printMode) {
    if (printMode === OutputMode.CONSOLE) {
        console.log(result);
    }
    else if (printMode === OutputMode.ALERT) {
        alert(result);
    }
}
// type CalculationResult = { res: number; print: () => void }[];
// const results: CalculationResult = [];
// const results: Array<any> = [];
const results = [];
const names = ['John', 'Kate'];
buttonElement.addEventListener('click', () => {
    const num1 = +num1Input.value;
    const num2 = +num2Input.value;
    const result = add(num1, num2);
    const resultContainer = {
        //
        res: result,
        print() {
            console.log(this.res);
        },
    };
    results.push(resultContainer);
    printResult(result, OutputMode.CONSOLE);
    printResult(result, OutputMode.ALERT);
});
function logAndEcho(val) {
    console.log(val);
    return val;
}
logAndEcho('Hello!');
logAndEcho('Hello there!').split(' ');
//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------- 009 Configuring the TypeScript Compiler
//# sourceMappingURL=app.js.map