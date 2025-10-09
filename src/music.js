"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printMusic = printMusic;
// Define a list of music titles
var music = [
    "Lo-fi Beats",
    "Classical Piano",
    "Jazz Essentials",
    "Rock Anthems",
    "Acoustic Chill",
    "EDM Hits"
];
// Define and export a function that prints music to the console
function printMusic() {
    console.log("🎵 Available Music:");
    console.log("==================");
    music.forEach(function (title, index) {
        console.log("".concat(index + 1, ". ").concat(title));
    });
    console.log("==================");
    console.log("Total music items: ".concat(music.length));
}
// Call the function to print out the music
printMusic();
