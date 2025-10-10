import { printAnimation } from './animation';
// 定义音乐列表（字符串数组）。如需扩展为对象结构可后续调整。

const music: string[] = [
  "Bohemian Rhapsody - Queen",
  "Imagine - John Lennon",
  "Hotel California - Eagles",
  "Billie Jean - Michael Jackson",
  "Hey Jude - The Beatles",
];

// 导出一个函数：将音乐列表打印到控制台。
export function printMusic(): void {
  if (music.length === 0) {
    console.log("No music items to display.");
    return;
  }
  printAnimation("music");
  console.log("Music:");
  music.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
  });
}

// 调用函数，确保实际打印输出。
printMusic();


