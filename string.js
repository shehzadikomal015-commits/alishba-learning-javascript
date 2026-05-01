// ===============================
// JavaScript String Methods Demo (Simple + New Variables)
// ===============================


// 1. toUpperCase()
let userNameOne = "alishba";
console.log("toUpperCase:", userNameOne.toUpperCase());


// 2. toLowerCase()
let systemTextOne = "HELLO";
console.log("toLowerCase:", systemTextOne.toLowerCase());


// 3. trim()
let spaceMessageOne = "   hi   ";
console.log("trim:", spaceMessageOne.trim());


// 4. slice()
let languageNameOne = "JavaScript";
console.log("slice:", languageNameOne.slice(0, 4));


// 5. substring()
let courseNameOne = "Programming";
console.log("substring:", courseNameOne.substring(0, 3));


// 6. replace()
let drinkSentenceOne = "I like tea";
console.log("replace:", drinkSentenceOne.replace("tea", "coffee"));


// 7. includes()
let blogLineOne = "I love coding";
console.log("includes:", blogLineOne.includes("love"));


// 8. indexOf()
let sampleWordOne = "hello";
console.log("indexOf:", sampleWordOne.indexOf("e"));


// 9. split()
let fruitStringOne = "mango,strawberry,watermelon";
console.log("split:", fruitStringOne.split(","));


// 10. concat()
let firstPersonName = "Alishba";
let lastPersonName = "Tanveer";

console.log("concat (+):", firstPersonName + " " + lastPersonName);
console.log("concat():", firstPersonName.concat(" ", lastPersonName));