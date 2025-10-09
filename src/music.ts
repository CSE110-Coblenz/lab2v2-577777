// Define a list of music titles
const music: string[] = [
  "Lo-fi Beats",
  "Classical Piano",
  "Jazz Essentials",
  "Rock Anthems",
  "Acoustic Chill",
  "EDM Hits"
];

// Define and export a function that prints music to the console
export function printMusic(): void {
  console.log("🎵 Available Music:");
  console.log("==================");
  
  music.forEach((title, index) => {
    console.log(`${index + 1}. ${title}`);
  });
  
  console.log("==================");
  console.log(`Total music items: ${music.length}`);
}

// Call the function to print out the music
printMusic();


