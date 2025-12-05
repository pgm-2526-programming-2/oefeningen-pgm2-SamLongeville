function root(numbers) {
    let results = [];
    for (const num of numbers) {
        results.push(Math.sqrt(num));
    }
    return results
}
console.log(root([9, 4, 1]));