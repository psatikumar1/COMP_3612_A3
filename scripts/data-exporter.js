const fs = require("fs");
const path = require("path");

function readJsonFile(fileName){
    const jsonPath = path.join(__dirname, "../data", fileName);
    const jsonData = fs.readFileSync(jsonPath, "utf8");
    const parsedFile = JSON.parse(jsonData);
    return parsedFile;
}

const paintings = readJsonFile("paintings-nested.json");
const galleries = readJsonFile("galleries.json");
const artists = readJsonFile("artists.json");

module.exports = {
    paintings,
    artists,
    galleries
};