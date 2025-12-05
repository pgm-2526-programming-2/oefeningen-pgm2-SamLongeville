// Schrijf een functie die een array van gehele getallen als argument accepteert
// en al die getallen bij elkaar optelt
// 1. met een for loop
// 2. met een for ... of loop
// 3. met forEach
function sumOfArrayForLoop(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log(sumOfArrayForLoop([1, 2, 3, 4]));



function sumOfArrayForOf(numbers) {
     let total = 0;
    for (const number of numbers) {
        total += number;
    }
    return total
}

console.log(sumOfArrayForOf([1, 2, 3, 4 ,5]))

function SumOfArrayForEach(numbers) {
    let total = 0;
    numbers.forEach
}
