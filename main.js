let numbers = [2, 4, 9, 10, 45, 67, 8, 90];
console.log(numbers, "boshlanishdagi array");

// faqat juft sonlarni olish
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers, "juft sonlarga ajratilgan array");