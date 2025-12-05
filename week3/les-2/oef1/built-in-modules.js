const path = require("path");
const fs = require("fs");

const pathToMovies = path.join(__dirname, "data", "movies.json");

const fileContent = fs.readFileSync(pathToMovies, "utf8");
const fileContentAsObject = JSON.parse(fileContent);
fileContentAsObject.push({title: "The Matrix", year: "1999"})
fileContentAsObject.push({title: "Cars", year: "2006"})

fs.writeFileSync(pathToMovies, JSON.stringify(fileContentAsObject));

