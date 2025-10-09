// Import the printSnacks function from snacks.ts
import { printSnacks } from './snacks.ts';

// Main function that demonstrates the snacks feature
function main(): void {
  console.log("🚀 Welcome to the Snacks Application!");
  console.log("=====================================");
  console.log("");
  
  // Call the imported printSnacks function to display all snacks
  printSnacks();
  
  console.log("");
  console.log("✨ Thank you for using the Snacks Application!");
}

// Execute the main function
main();