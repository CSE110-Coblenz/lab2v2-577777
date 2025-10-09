// Define a list of snack names
const snacks: string[] = [
  "Potato Chips",
  "Chocolate Cookies",
  "Trail Mix",
  "Granola Bars",
  "Pretzels",
  "Apple Slices",
  "Cheese Crackers",
  "Popcorn",
  "Nuts",
  "Fruit Gummies"
];

// Define and export a function that prints snacks to the console
export function printSnacks(): void {
  console.log("🍿 Available Snacks:");
  console.log("==================");
  
  snacks.forEach((snack, index) => {
    console.log(`${index + 1}. ${snack}`);
  });
  
  console.log("==================");
  console.log(`Total snacks: ${snacks.length}`);
}

// Call the function to print out the snacks
printSnacks();