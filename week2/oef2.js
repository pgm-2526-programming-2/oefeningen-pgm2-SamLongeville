
function mapTemperaturesToCelcius(temperatures) {
    return temperatures.map(num => {
        return Number(((num - 32) * 5/9).toFixed(2));
    });
}

console.log(mapTemperaturesToCelcius([90, 80, 70]));
