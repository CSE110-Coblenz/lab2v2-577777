// Import animation function
import { printAnimation } from './animation';

// Define a list of snack names
export const snacks: string[] = [
   
    "burger",
    "pie chips",
    "ice cream"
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