// Import animation function
import { printAnimation } from './animation';

// Define a list of snack names
export const snacks: string[] = [
    "Chocolate Chip Cookies",
    "Potato Chips",
    "Granola Bars",
    "Trail Mix",
    "Pretzels",
    "Apple Slices",
    "Yogurt",
    "Crackers",
    "Nuts",
    "Fruit Gummies",
    "steven pie",
    "steven pie 2",
    "steven pie 3",
    "French Chips",
    "chips",
    "burger",
    "pie"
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