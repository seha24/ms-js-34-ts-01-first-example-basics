var num1Input = document.getElementById('num1');
var num2Input = document.getElementById('num2');
var buttonElement = document.querySelector('button');
function add(a, b) {
    return a + b;
}
// function printResult(result: number) {
//   console.log(result);
// }
function printResult(result) {
    console.log(result);
}
/*
// const result = add('5', 3);
const result = add(5, 3);

console.log(result);
*/
// const results: { res: number }[] = [];
var results = [];
var names = ['John', 'Kate'];
buttonElement.addEventListener('click', function () {
    var num1 = +num1Input.value;
    var num2 = +num2Input.value;
    var result = add(num1, num2);
    printResult(result);
    // const resultContainer: object = { res: result };
    // const resultContainer: { res: number } = { res: result };
    var resultContainer = {
        //
        res: result,
        print: function () {
            console.log(this.res);
        },
    };
    printResult(resultContainer.res);
    results.push(resultContainer);
    printResult(results);
    results[0].print();
});
