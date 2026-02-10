var num1Input = document.getElementById('num1');
var num2Input = document.getElementById('num2');
var buttonElement = document.querySelector('button');
function add(a, b) {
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
var results = [];
var names = ['John', 'Kate'];
buttonElement.addEventListener('click', function () {
    var num1 = +num1Input.value;
    var num2 = +num2Input.value;
    var result = add(num1, num2);
    // printResult(result);
    // const resultContainer: object = { res: result };
    // const resultContainer: { res: number } = { res: result };
    var resultContainer = {
        //
        res: result,
        print: function () {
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
