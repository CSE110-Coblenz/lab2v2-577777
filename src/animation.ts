// Export a function that takes a feature name and prints animated message
export function printAnimation(featureName: string): void {
    console.log(`\x1b[1m🎬 Welcome to ${featureName} Feature! 🎬\x1b[0m`); // Bold text
    console.log(`\x1b[3m✨ Enjoy the ${featureName} experience! ✨\x1b[0m`); // Italic text
    console.log(`\x1b[1m\x1b[36m--- ${featureName.toUpperCase()} ---\x1b[0m`); // Bold cyan text
}
