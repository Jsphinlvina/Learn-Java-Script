// ===========================================
// The Dragon's Quest - Text Adventure Game
// A progression-based learning project
// ===========================================

// Include readline for player input
const readline = require('readline-sync');

// Game state variables
let gameRunning = true;
let playerName = '';
let playerHealth = 100;
let playerGold = 20; // Starting gold
let currentLocation = 'village';

// Weapon damage (starts at 0 until player buys a sword)
let weaponDamage = 0; // Base weapon damage
let monsterDefense = 5; // Monster's defense value
let healingPotionValue = 30; // How much health is restored

// Item templates with properties
const healthPotion = {
	name: 'Health Potion',
	type: 'potion',
	value: 5, // Cost in gold
	effect: 30, // Healing amount
	description: 'Restores 30 health points',
};

const sword = {
	name: 'Sword',
	type: 'weapon',
	value: 10, // Cost in gold
	effect: 10, // Damage amount
	description: 'A sturdy blade for combat',
};

const shield = {
	name: 'Wooden Shield',
	type: 'armor',
	value: 8, // Cost in gold
	effect: 5, // Defense amount
	description: 'Reduces damage taken in combat',
};

const advancedWeapon = {
	name: 'Advanced Sword',
	type: 'weapon',
	value: 20, // Cost in gold
	effect: 20, // Damage amount
	description: 'A powerful sword for advanced combat',
};

const ironShield = {
	name: 'Iron Shield',
	type: 'armor',
	value: 15, // Cost in gold
	effect: 10, // Defense amount
	description: 'A strong shield for better protection',
};

// Create empty inventory array (from previous lab)
let inventory = []; // Will now store item objects instead of strings

// ===========================
// Display Functions
// Functions that show game information to the player
// ===========================

/**
 * Shows the player's current stats
 * Displays health, gold, and current location
 */
function showStatus() {
	console.log('\n=== ' + playerName + "'s Status ===");
	console.log('❤️  Health: ' + playerHealth);
	console.log('💰 Gold: ' + playerGold);
	console.log('📍 Location: ' + currentLocation);

	// Enhanced inventory display with item details
	console.log('🎒 Inventory: ');
	if (inventory.length === 0) {
		console.log('   Nothing in inventory');
	} else {
		inventory.forEach((item, index) => {
			console.log(
				'   ' + (index + 1) + '. ' + item.name + ' - ' + item.description,
			);
		});
	}
}

/**
 * Shows the current location's description and available choices
 */
function showLocation() {
	console.log('\n=== ' + currentLocation.toUpperCase() + ' ===');

	if (currentLocation === 'village') {
		console.log(
			"You're in a bustling village. The blacksmith and market are nearby.",
		);
		console.log('\nWhat would you like to do?');
		console.log('1: Go to blacksmith');
		console.log('2: Go to market');
		console.log('3: Enter forest');
		console.log('4: Go to mountains (face the dragon!)');
		console.log('5: Check status');
		console.log('6: Use item');
		console.log('7: Help');
		console.log('8: Quit game');
	} else if (currentLocation === 'blacksmith') {
		console.log(
			'The heat from the forge fills the air. Weapons and armor line the walls.',
		);
		console.log('\nWhat would you like to do?');
		console.log('1: Buy sword (' + sword.value + ' gold)');
		console.log('2: Buy advanced sword (' + advancedWeapon.value + ' gold)');
		console.log('3: Buy wooden shield (' + shield.value + ' gold)');
		console.log('4: Buy iron shield (' + ironShield.value + ' gold)');
		console.log('5: Return to village');
		console.log('6: Check status');
		console.log('7: Use item');
		console.log('8: Help');
		console.log('9: Quit game');
	} else if (currentLocation === 'market') {
		console.log(
			'Merchants sell their wares from colorful stalls. A potion seller catches your eye.',
		);
		console.log('\nWhat would you like to do?');
		console.log('1: Buy potion (' + healthPotion.value + ' gold)');
		console.log('2: Return to village');
		console.log('3: Check status');
		console.log('4: Use item');
		console.log('5: Help');
		console.log('6: Quit game');
	} else if (currentLocation === 'forest') {
		console.log(
			'The forest is dark and foreboding. You hear strange noises all around you.',
		);
		console.log('\nWhat would you like to do?');
		console.log('1: Return to village');
		console.log('2: Check status');
		console.log('3: Use item');
		console.log('4: Help');
		console.log('5: Quit game');
	} else if (currentLocation === 'mountains') {
		console.log(
			"Jagged peaks loom overhead. The dragon's lair is somewhere above.",
		);
		console.log('\nWhat would you like to do?');
		console.log('1: Return to village');
		console.log('2: Check status');
		console.log('3: Use item');
		console.log('4: Help');
		console.log('5: Quit game');
	}
}

// ===========================
// Combat Functions
// Functions that handle battles and health
// ===========================

/**
 * Checks if player has an item of specified type
 * @param {string} type The type of item to check for
 * @returns {boolean} True if player has the item type
 */
function hasItemType(type) {
	return inventory.some((item) => item.type === type);
}

/**
 * Handles monster and dragon battles.
 * Auto-selects the best weapon and armor, calculates damage taken,
 * and makes dragon battles harder.
 * @param {boolean} isDragon Whether this is the dragon boss battle
 * @returns {boolean} true if player wins, false if they retreat
 */
function handleCombat(isDragon = false) {
	const enemyName = isDragon ? 'Dragon' : 'monster';

	const monsterDamage = isDragon ? 20 : 10;
	const monsterHealth = isDragon ? 50 : 20;

	// Auto-select the best equipment the player owns
	const weapon = getBestItem('weapon');
	const armor = getBestItem('armor');

	// Without any weapon, you cannot fight
	if (weapon === null) {
		console.log('Without a weapon, you must retreat!');
		updateHealth(-monsterDamage);
		return false;
	}

	// Show which equipment is being used
	console.log('You face the ' + enemyName + '!');
	console.log(
		'Equipped weapon: ' + weapon.name + ' (' + weapon.effect + ' damage)',
	);
	if (armor !== null) {
		console.log(
			'Equipped armor: ' + armor.name + ' (' + armor.effect + ' protection)',
		);
	} else {
		console.log('You have no armor!');
	}

	// Dragon requires the advanced weapon; regular monsters accept any weapon
	const requiredDamage = isDragon ? advancedWeapon.effect : 0;

	if (weapon.effect >= requiredDamage) {
		console.log(
			'You attack with your ' +
				weapon.name +
				' and deal ' +
				weapon.effect +
				' damage!',
		);

		// Player still takes a hit, but armor absorbs some of it
		const protection = armor ? armor.effect : 0;
		let damageTaken = monsterDamage - protection;
		if (damageTaken < 1) {
			damageTaken = 1; // minimum damage, never negative
		}
		console.log(
			'The ' + enemyName + ' hits back for ' + monsterDamage + ' damage.',
		);
		console.log(
			'Your armor absorbed ' + protection + ', you take ' + damageTaken + '.',
		);
		updateHealth(-damageTaken);

		// Reward: the dragon gives much more gold
		const reward = isDragon ? 100 : 10;
		console.log('Victory! You found ' + reward + ' gold!');
		playerGold += reward;
		return true;
	} else {
		// Weapon is too weak to defeat the dragon
		console.log(
			'Your ' + weapon.name + ' is too weak to defeat the ' + enemyName + '!',
		);
		const protection = armor ? armor.effect : 0;
		let damageTaken = monsterDamage - protection;
		if (damageTaken < 1) {
			damageTaken = 1;
		}
		console.log('You take ' + damageTaken + ' damage retreating.');
		updateHealth(-damageTaken);
		return false;
	}
}

/**
 * Updates player health, keeping it between 0 and 100
 * @param {number} amount Amount to change health by (positive for healing, negative for damage)
 * @returns {number} The new health value
 */
function updateHealth(amount) {
	playerHealth += amount;

	if (playerHealth > 100) {
		playerHealth = 100;
		console.log("You're at full health!");
	}
	if (playerHealth < 0) {
		playerHealth = 0;
		console.log("You're gravely wounded!");
	}

	console.log('Health is now: ' + playerHealth);
	return playerHealth;
}

// ===========================
// Item Functions
// Functions that handle item usage and inventory
// ===========================

/**
 * Handles using items like potions
 * @returns {boolean} true if item was used successfully, false if not
 */
function useItem() {
	if (inventory.length === 0) {
		console.log('\nYou have no items!');
		return false;
	}

	console.log('\n=== Inventory ===');
	inventory.forEach((item, index) => {
		console.log(index + 1 + '. ' + item.name);
	});

	let choice = readline.question("Use which item? (number or 'cancel'): ");
	if (choice === 'cancel') return false;

	let index = parseInt(choice) - 1;
	if (index >= 0 && index < inventory.length) {
		let item = inventory[index];

		if (item.type === 'potion') {
			console.log('\nYou drink the ' + item.name + '.');
			updateHealth(item.effect);
			inventory.splice(index, 1);
			console.log('Health restored to: ' + playerHealth);
			return true;
		} else if (item.type === 'weapon') {
			console.log('\nYou ready your ' + item.name + ' for battle.');
			return true;
		}
	} else {
		console.log('\nInvalid item number!');
	}
	return false;
}

/**
 * Displays the player's inventory
 */
function checkInventory() {
	console.log('\n=== INVENTORY ===');
	if (inventory.length === 0) {
		console.log('Your inventory is empty!');
		return;
	}

	// Display all inventory items with numbers and descriptions
	inventory.forEach((item, index) => {
		console.log(index + 1 + '. ' + item.name + ' - ' + item.description);
	});
}

// ===========================
// Shopping Functions
// Functions that handle buying items
// ===========================

/**
 * Buys a single item. Reusable for any shop item.
 * @param {object} item The item object to buy
 * @returns {boolean} true if the purchase succeeded
 */
function buyItem(item) {
	if (playerGold >= item.value) {
		playerGold -= item.value;
		inventory.push({ ...item }); // copy the object into the inventory
		console.log('\nYou bought a ' + item.name + ' for ' + item.value + ' gold!');
		console.log(item.description);
		console.log('Gold remaining: ' + playerGold);
		return true;
	} else {
		console.log(
			'\nYou need ' + item.value + ' gold, but only have ' + playerGold + '.',
		);
		return false;
	}
}

/**
 * Handles purchasing weapons and armor at the blacksmith
 * @param {number} choiceNum The chosen item number
 */
function buyFromBlacksmith(choiceNum) {
	console.log("\nBlacksmith: 'Take a look at my finest wares!'");

	if (choiceNum === 1) {
		buyItem(sword);
	} else if (choiceNum === 2) {
		buyItem(advancedWeapon);
	} else if (choiceNum === 3) {
		buyItem(shield);
	} else if (choiceNum === 4) {
		buyItem(ironShield);
	}
}

/**
 * Handles purchasing potions at the market
 */
function buyFromMarket() {
	console.log("\nMerchant: 'This potion will heal your wounds!'");
	buyItem(healthPotion);
}

// ===========================
// Help System
// Provides information about available commands
// ===========================

/**
 * Shows all available game commands and how to use them
 */
function showHelp() {
	console.log('\n=== AVAILABLE COMMANDS ===');

	console.log('\nMovement Commands:');
	console.log('- In the village, choose 1-4 to travel to different locations');
	console.log(
		'- In other locations, choose the return option to go back to the village',
	);

	console.log('\nBattle Information:');
	console.log('- You need a weapon to win battles');
	console.log('- Weapons have different damage values');
	console.log('- Monsters appear in the forest');
	console.log('- The dragon lives in the mountains and needs strong gear');
	console.log("- Without a weapon, you'll lose health when retreating");

	console.log('\nItem Usage:');
	console.log('- Health potions restore health based on their effect value');
	console.log(
		'- You can buy potions at the market for ' + healthPotion.value + ' gold',
	);
	console.log(
		'- You can buy weapons and armor at the blacksmith',
	);

	console.log('\nOther Commands:');
	console.log('- Choose the status option to see your health and gold');
	console.log('- Choose the help option to see this message again');
	console.log('- Choose the quit option to end the game');

	console.log('\nTips:');
	console.log('- Keep healing potions for dangerous areas');
	console.log('- Defeat monsters to earn gold');
	console.log('- Buy the Advanced Sword and armor before the mountains');
	console.log("- Health can't go above 100");
}

// ===========================
// Movement Functions
// Functions that handle player movement
// ===========================

/**
 * Handles movement between locations
 * @param {number} choiceNum The chosen option number
 * @returns {boolean} True if movement was successful
 */
function move(choiceNum) {
	let validMove = false;

	if (currentLocation === 'village') {
		if (choiceNum === 1) {
			currentLocation = 'blacksmith';
			console.log("\nYou enter the blacksmith's shop.");
			validMove = true;
		} else if (choiceNum === 2) {
			currentLocation = 'market';
			console.log('\nYou enter the market.');
			validMove = true;
		} else if (choiceNum === 3) {
			currentLocation = 'forest';
			console.log('\nYou venture into the forest...');
			validMove = true;

			// Trigger combat when entering forest
			console.log('\nA monster appears!');
			if (!handleCombat()) {
				currentLocation = 'village';
			}
		} else if (choiceNum === 4) {
			// Equipment gate for the dangerous mountain area
			if (!hasGoodEquipment()) {
				console.log('\nThe mountain path is deadly. You are not ready.');
				console.log(
					'You need the ' +
						advancedWeapon.name +
						' and some armor first!',
				);
				validMove = false; // rejected, stay in village
			} else {
				currentLocation = 'mountains';
				console.log("\nYou climb toward the dragon's lair...");
				validMove = true;

				console.log('\nThe DRAGON awakens!');
				if (handleCombat(true)) {
					victory(); // won -> show victory screen
				} else {
					currentLocation = 'village';
					console.log('\nYou retreat to recover and prepare.');
				}
			}
		}
	} else if (currentLocation === 'blacksmith') {
		if (choiceNum === 5) {
			currentLocation = 'village';
			console.log('\nYou return to the village center.');
			validMove = true;
		}
	} else if (currentLocation === 'market') {
		if (choiceNum === 2) {
			currentLocation = 'village';
			console.log('\nYou return to the village center.');
			validMove = true;
		}
	} else if (currentLocation === 'forest') {
		if (choiceNum === 1) {
			currentLocation = 'village';
			console.log('\nYou hurry back to the safety of the village.');
			validMove = true;
		}
	} else if (currentLocation === 'mountains') {
		if (choiceNum === 1) {
			currentLocation = 'village';
			console.log('\nYou descend back to the village.');
			validMove = true;
		}
	}

	return validMove;
}

// ===========================
// Item Helper Functions
// Functions for finding and comparing items
// ===========================

/**
 * Returns all inventory items matching the given type
 * @param {string} type The item type to filter by
 * @returns {Array} Array of matching item objects
 */
function getItemsByType(type) {
	return inventory.filter((item) => item.type === type);
}

/**
 * Returns the item of the given type with the highest effect value
 * @param {string} type The item type to search
 * @returns {object|null} The best item, or null if none found
 */
function getBestItem(type) {
	const itemsOfType = getItemsByType(type);

	if (itemsOfType.length === 0) {
		return null;
	}

	let best = itemsOfType[0];
	for (let item of itemsOfType) {
		if (item.effect > best.effect) {
			best = item;
		}
	}
	return best;
}

/**
 * Checks if the player is ready to face the dragon:
 * requires the advanced weapon AND any armor.
 * @returns {boolean} true if well-equipped
 */
function hasGoodEquipment() {
	const hasAdvancedWeapon = inventory.some(
		(item) => item.name === advancedWeapon.name,
	);
	const hasArmor = hasItemType('armor');
	return hasAdvancedWeapon && hasArmor;
}

// ===========================
// Victory / Ending
// ===========================

/**
 * Victory screen shown after defeating the dragon
 */
function victory() {
	console.log('\n=======================================');
	console.log('        THE DRAGON IS DEFEATED!        ');
	console.log('=======================================');
	console.log('\nCongratulations, ' + playerName + '!');
	console.log('You have saved the kingdom and completed your quest.');

	console.log('\n=== Final Stats ===');
	console.log('Health remaining: ' + playerHealth);
	console.log('Gold collected: ' + playerGold);
	console.log('Items in inventory: ' + inventory.length);

	console.log("\nThanks for playing The Dragon's Quest!");

	gameRunning = false; // close the game loop cleanly
}

// ===========================
// Input Validation
// Functions that validate player input
// ===========================

/**
 * Validates if a choice number is within valid range
 * @param {string} input The user input to validate
 * @param {number} max The maximum valid choice number
 * @returns {boolean} True if choice is valid
 */
function isValidChoice(input, max) {
	if (input === '') return false;
	let num = parseInt(input);
	return num >= 1 && num <= max;
}

// ===========================
// Main Game Loop
// Controls the flow of the game
// ===========================

if (require.main === module) {
	console.log('=================================');
	console.log("       The Dragon's Quest        ");
	console.log('=================================');
	console.log('\nYour quest: Defeat the dragon in the mountains!');

	// Get player's name
	playerName = readline.question('\nWhat is your name, brave adventurer? ');
	console.log('\nWelcome, ' + playerName + '!');
	console.log('You start with ' + playerGold + ' gold.');

	while (gameRunning) {
		// Show current location and choices
		showLocation();

		// Get and validate player choice
		let validChoice = false;
		while (!validChoice) {
			try {
				let choice = readline.question('\nEnter choice (number): ');

				// Check for empty input
				if (choice.trim() === '') {
					throw 'Please enter a number!';
				}

				// Convert to number and check if it's a valid number
				let choiceNum = parseInt(choice);
				if (isNaN(choiceNum)) {
					throw "That's not a number! Please enter a number.";
				}

				// Handle choices based on location
				if (currentLocation === 'village') {
					if (choiceNum < 1 || choiceNum > 8) {
						throw 'Please enter a number between 1 and 8.';
					}

					validChoice = true;

					if (choiceNum <= 4) {
						move(choiceNum); // 1-4: blacksmith, market, forest, mountains
					} else if (choiceNum === 5) {
						showStatus();
					} else if (choiceNum === 6) {
						useItem();
					} else if (choiceNum === 7) {
						showHelp();
					} else if (choiceNum === 8) {
						gameRunning = false;
						console.log('\nThanks for playing!');
					}
				} else if (currentLocation === 'blacksmith') {
					if (choiceNum < 1 || choiceNum > 9) {
						throw 'Please enter a number between 1 and 9.';
					}

					validChoice = true;

					if (choiceNum <= 4) {
						buyFromBlacksmith(choiceNum); // 1-4: four items
					} else if (choiceNum === 5) {
						move(choiceNum); // 5: return to village
					} else if (choiceNum === 6) {
						showStatus();
					} else if (choiceNum === 7) {
						useItem();
					} else if (choiceNum === 8) {
						showHelp();
					} else if (choiceNum === 9) {
						gameRunning = false;
						console.log('\nThanks for playing!');
					}
				} else if (currentLocation === 'market') {
					if (choiceNum < 1 || choiceNum > 6) {
						throw 'Please enter a number between 1 and 6.';
					}

					validChoice = true;

					if (choiceNum === 1) {
						buyFromMarket();
					} else if (choiceNum === 2) {
						move(choiceNum);
					} else if (choiceNum === 3) {
						showStatus();
					} else if (choiceNum === 4) {
						useItem();
					} else if (choiceNum === 5) {
						showHelp();
					} else if (choiceNum === 6) {
						gameRunning = false;
						console.log('\nThanks for playing!');
					}
				} else if (currentLocation === 'forest') {
					if (choiceNum < 1 || choiceNum > 5) {
						throw 'Please enter a number between 1 and 5.';
					}

					validChoice = true;

					if (choiceNum === 1) {
						move(choiceNum);
					} else if (choiceNum === 2) {
						showStatus();
					} else if (choiceNum === 3) {
						useItem();
					} else if (choiceNum === 4) {
						showHelp();
					} else if (choiceNum === 5) {
						gameRunning = false;
						console.log('\nThanks for playing!');
					}
				} else if (currentLocation === 'mountains') {
					if (choiceNum < 1 || choiceNum > 5) {
						throw 'Please enter a number between 1 and 5.';
					}

					validChoice = true;

					if (choiceNum === 1) {
						move(choiceNum);
					} else if (choiceNum === 2) {
						showStatus();
					} else if (choiceNum === 3) {
						useItem();
					} else if (choiceNum === 4) {
						showHelp();
					} else if (choiceNum === 5) {
						gameRunning = false;
						console.log('\nThanks for playing!');
					}
				}
			} catch (error) {
				console.log('\nError: ' + error);
				console.log('Please try again!');
			}
		}

		// Check if player died
		if (playerHealth <= 0) {
			console.log('\nGame Over! Your health reached 0!');
			gameRunning = false;
		}
	}
}