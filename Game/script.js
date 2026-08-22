/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/
const readline = require("readline-sync")

let playerName = "";
let playerHealth = 100;
let playerGold = 20;
let currentLocation = "village";
let gameRunning = true;
let inventory = [];

// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");

playerName = readline.question("Masukkan nama player: ");
console.log(`\nSelamat datang di game, ${playerName}`);
console.log(`Starting Gold: ${playerGold} koin emas`);
console.log(`Lokasi saat ini: ${currentLocation}`);

let direction = "";
switch(direction){
   case "north":
      console.log("You head towards the mountains.");
      break;
   case "south":
      console.log("You head towards the sea.");
      break;
   case "east":
      console.log("You head towards the forest.");
      break;
   case "west":
      console.log("You head towards the desert.");
      break;
   default:
      console.log("Invalid direction!");
      break;
}

