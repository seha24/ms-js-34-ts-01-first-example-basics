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

/*
function printResult(result: any, printMode: 'console' | 'alert') {
  if (printMode === 'console') {
    console.log(result);
  } else if (printMode === 'alert') {
    alert(result);
  }
}
*/
/*
type PrintMode = 'console' | 'alert';
function printResult(result: string | number, printMode: PrintMode) {
  if (printMode === 'console') {
    console.log(result);
  } else if (printMode === 'alert') {
    alert(result);
  }
}
*/

/*
enum OutputMode {
  CONSOLE,
  ALERT,
}

function printResult(result: string | number, printMode: OutputMode) {
  if (printMode === OutputMode.CONSOLE) {
    console.log(result);
  } else if (printMode === OutputMode.ALERT) {
    alert(result);
  }
}

/*
// const result = add('5', 3);
const result = add(5, 3);

console.log(result);
*/

// const results: { res: number }[] = [];
// const results: { res: number; print: () => void }[] = [];

/*
type CalculationResult = { res: number; print: () => void }[];
const results: CalculationResult = [];

const names = ['John', 'Kate'];

buttonElement.addEventListener('click', () => {
  const num1 = +num1Input.value;
  const num2 = +num2Input.value;

  const result = add(num1, num2);
  // printResult(result);

  // const resultContainer: object = { res: result };
  // const resultContainer: { res: number } = { res: result };

  const resultContainer = {
    //
    res: result,
    print() {
      console.log(this.res);
    },
  };

  // printResult(resultContainer.res);

  results.push(resultContainer);
  // printResult(results);

  // results[0].print();

  // printResult(result, 'console');
  // printResult(result, 'alert');

  printResult(result, OutputMode.CONSOLE);
  printResult(result, OutputMode.ALERT);
});
*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------- 007 Classes & Interfaces

/*
// class User {
//   public name: string;
//   private age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
// }

// class User {
//   constructor(
//     public name: string,
//     private age: number,
//   ) {
//     this.name = name;
//     this.age = age;
//   }
// }

interface Greetable {
  name: string;
}

interface printable {
  print(): void;
}

class User implements Greetable, printable {
  constructor(
    public name: string,
    private age: number,
  ) {}

  print(): void {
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
  constructor(
    name: string,
    age: number,
    private permissions: string[],
  ) {
    super(name, age);
  }
}

const user1 = new User('jack', 34);
console.log(user1.name);
// console.log(user1.age); //Property 'age' is private and only accessible within class 'User'.

const num1Input = document.getElementById('num1') as HTMLInputElement;
const num2Input = <HTMLInputElement>document.getElementById('num2');
const buttonElement = document.querySelector('button') as HTMLButtonElement;

function add(a: number, b: number) {
  return a + b;
}

enum OutputMode {
  CONSOLE,
  ALERT,
}

function printResult(result: string | number, printMode: OutputMode) {
  if (printMode === OutputMode.CONSOLE) {
    console.log(result);
  } else if (printMode === OutputMode.ALERT) {
    alert(result);
  }
}

interface CalculationContainer {
  res: number;
  // print: () => void;
  print(): void;
}

type CalculationResult = CalculationContainer[];
// type CalculationResult = { res: number; print: () => void }[];

const results: CalculationResult = [];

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

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------- 008 Generic Types

/*
// class User {
//   public name: string;
//   private age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
// }

// class User {
//   constructor(
//     public name: string,
//     private age: number,
//   ) {
//     this.name = name;
//     this.age = age;
//   }
// }

interface Greetable {
  name: string;
}

interface printable {
  print(): void;
}

class User implements Greetable, printable {
  constructor(
    public name: string,
    private age: number,
  ) {}

  print(): void {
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
  constructor(
    name: string,
    age: number,
    private permissions: string[],
  ) {
    super(name, age);
  }
}

const user1 = new User('jack', 34);
console.log(user1.name);
// console.log(user1.age); //Property 'age' is private and only accessible within class 'User'.

const num1Input = document.getElementById('num1') as HTMLInputElement;
const num2Input = <HTMLInputElement>document.getElementById('num2');
const buttonElement = document.querySelector('button') as HTMLButtonElement;

function add(a: number, b: number) {
  return a + b;
}

enum OutputMode {
  CONSOLE,
  ALERT,
}

function printResult(result: string | number, printMode: OutputMode) {
  if (printMode === OutputMode.CONSOLE) {
    console.log(result);
  } else if (printMode === OutputMode.ALERT) {
    alert(result);
  }
}

interface CalculationContainer {
  res: number;
  // print: () => void;
  print(): void;
}

type CalculationResult = CalculationContainer[];
// type CalculationResult = { res: number; print: () => void }[];

// const results: CalculationResult = [];
// const results: Array<any> = [];
const results: Array<CalculationContainer> = [];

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

function logAndEcho<T>(val: T) {
  console.log(val);
  return val;
}
logAndEcho('Hello!');
logAndEcho<string>('Hello there!').split(' ');

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
//----------------------------------- 009 Configuring the TypeScript Compiler
