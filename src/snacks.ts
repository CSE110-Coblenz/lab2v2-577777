// Import animation function
import { printAnimation } from './animation';

// Define a list of snack names
const snacks: string[] = [
    "Chocolate Chip Cookies",
    "Potato Chips",
    "Granola Bars",
    "Trail Mix",
    "Pretzels",
    "Apple Slices",
    "Yogurt",
    "Crackers",
    "Nuts",
    "Fruit Gummies"
];

// Define and export a function that prints the snacks to the console
export function printSnacks(): void {
    // Print animation with feature name before showing snacks
    printAnimation("Snacks");
    console.log("My favorite snacks:");
    snacks.forEach((snack, index) => {
        console.log(`${index + 1}. ${snack}`);
    });
}

// Call the function to actually print out the snacks
printSnacks();