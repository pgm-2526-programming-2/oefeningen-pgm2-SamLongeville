function greetings(name) {
    if (name === undefined) {
        return "Hallo daar!"
    } else {
        return "Hallo " + name + "!"; 
    }
};

console.log(greetings())