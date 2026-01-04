// 1. Create an array of fruits like ["apple", "banana", "cherry"] and use a loop to log each fruit
// in the console.
const fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
console.log("Question No 1 Done. ✔");
////////////////////////////////////DONE
////////////////////////////////////DONE

// 2. Given an array of colors ["red", "green", "blue"], use a loop to add all the color names to a paragraph with the ID output using document.querySelector.
const colors = ["red", "green", "blue"];
const result = document.querySelector("#output");

for (let i = 0; i < colors.length; i++) {
  result.innerHTML += ` <p id ="style">${colors[i]}</p>`;
}

// // 3. Colors
const ol = document.querySelector("#ol");
const arrColors = [
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Purple",
  "Orange",
  "Pink",
  "Black",
  "White",
  "Brown",
];
for (let i = 0; i < arrColors.length; i++) {
  ol.innerHTML += `<li>${arrColors[i]}</li>`;
}
////////////////////////////////////DONE

// 4. Animals
const animals = [
  "Dog",
  "Cat",
  "Elephant",
  "Lion",
  "Tiger",
  "Giraffe",
  "Zebra",
  "Monkey",
  "Bear",
  "Horse",
];
for (let i = 0; i < animals.length; i++) {
  ol.innerHTML += `<ul><li> ${animals[i]}</li></ul>`;
}
////////////////////////////////////DONE

// 5. Countries
const secondOl = document.querySelector("#secondOl");
const countries = [
  "USA",
  "Canada",
  "Brazil",
  "Germany",
  "France",
  "India",
  "Japan",
  "Australia",
  "China",
  "Mexico",
];
for (let i = 0; i < countries.length; i++) {
  secondOl.innerHTML += `
      <li>
      ${countries[i]}
      </li>`;
}
////////////////////////////////////DONE

// 6. Car Brands
const carBrands = [
  "Toyota",
  "Ford",
  "BMW",
  "Mercedes",
  "Honda",
  "Tesla",
  "Audi",
  "Hyundai",
  "Nissan",
  "Volkswagen",
];

for (let i = 0; i < carBrands.length; i++) {
  ol.innerHTML += `<ul>
  <li>
    ${carBrands[i]}
    </li>
  </ul>`;
}
////////////////////////////////////DONE

// 3. Use a for loop to print numbers from 1 to 10 in the browser console.
for (let i = 1; i <= 10; i++) {
  result.innerHTML += `<h1>
    ${i}
   </h1>`;
}
////////////////////////////////////DONE

// 4. Use a while loop to print numbers from 5 to 1 in the console.
let i = 5;

while (i >= 1) {
  // => condition check happens first. (Check) => Condition
  console.log(i); // => then printing happens.      (Do) => Printing
  i--; // => value update happens next.             (Change) => Update
}
////////////////////////////////////DONE

// 5. Given an array of names ["Ali", "Sara", "Ahmed"], use a loop to change the text of a div
// with ID names to show all names separated by Commas.
const res = document.querySelector("#names");
const names = ["Ali", "Sara", "Ahmed"];

for (let i = 0; i < names.length; i++) {
  res.innerHTML += `${names[i]}`;
  if (i < names.length - 1) {
    res.innerHTML += ", ";
  }
}
////////////////////////////////////DONE

//6. Change the text of a paragraph with ID status to "Loading..." using
// document.querySelector.
const para = document.querySelector("#status");
para.textContent = "loading....";
////////////////////////////////////DONE

// 7. Use a loop to calculate the sum of numbers in an array [5, 10, 15] and display the total in a paragraph with ID sum.
const sumResult = document.querySelector("#sum");

let sumArr = [5, 10, 15];
let sum = 0;
for (let i = 0; i < sumArr.length; i++) {
  sum += sumArr[i];
}
sumResult.innerHTML = sum;
////////////////////////////////////DONE

// 8. Loop through an array of cities ["Karachi", "Lahore", "Quetta"] and display them as a single string in a div with ID cities.
const divResult = document.querySelector("#cities");
const arrCities = ["Karachi", "Lahore", "Quetta"];

let emptyStr = "";
for (let i = 0; i < arrCities.length; i++) {
  emptyStr += arrCities[i];
  if (i < arrCities.length - 1) {
    emptyStr += ", ";
  }
}
divResult.innerHTML = emptyStr;
////////////////////////////////////DONE

/////////Extra QS.
let sentence =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit deserunt asperiores doloremque deleniti quisquam neque vel voluptate explicabo, vero obcaecati ipsa aspernatur earum maiores perspiciatis autem. Earum cupiditate mollitia beatae?";
let vowel = 0;
for (let i = 0; i < sentence.length; i++) {
  console.log(sentence[i]);
  if (
    sentence[i] === "a" ||
    sentence[i] === "e" ||
    sentence[i] === "i" ||
    sentence[i] === "o" ||
    sentence[i] === "u"
  ) {
    vowel += 1;
  }
}
console.log(vowel);
////////////////////////////////////DONE

// 9. Write a loop that counts from 1 to 20 and logs only the even numbers in the console.
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
////////////////////////////////////DONE

// 10. Create an array of numbers [45, 22, 89, 100], and use a loop to find and display the largest number in a paragraph with ID max.
const arrOfNum = [45, 22, 89, 100];
let num = 0;
const maxRslt = document.querySelector("#max");
for (let i = 0; i < arrOfNum.length; i++) {
  if (num < arrOfNum[i]) {
    num += arrOfNum[i];
  }
}
console.log(num);
////////////////////////////////////DONE
////////////////////////////////////DONE

// 11. Use document.querySelector to select a div with ID result and change its text to "Task Complete".
const resultOfDiv = document.querySelector("#result");
resultOfDiv.innerHTML = "Task Complete";
////////////////////////////////////DONE

// 12. Given an array of temperatures [30, 35, 32, 40], use a loop to calculate the average and display it inside an element with ID averageTemp.
const avergTemp = document.querySelector("#averageTemp");
const temperatures = [30, 35, 32, 40];
let sumRes = 0;

for (let i = 0; i < temperatures.length; i++) {
  sumRes += temperatures[i];
}
avergTemp.innerHTML = `The Average Temperature is: ${
  sumRes / temperatures.length
}°C `;
////////////////////////////////////DONE

// 13. Create a loop that adds all the numbers from 1 to 100 and shows the total inside a paragraph with ID totalSum.
const totalResult = document.querySelector("#totalSum");
let totalSum = 0;
for (let i = 1; i <= 100; i++) {
  totalSum += i;
}
totalResult.innerHTML = totalSum;
////////////////////////////////////DONE

// 14. Use a loop to print all values of the array ["dog", "cat", "bird"] into a single paragraph with ID animals.
const resultlOfAnimals = document.querySelector("#animals");
const arrayOfAnimals = ["dog", "cat", "bird"];
let savRes = "";
for (let i = 0; i < arrayOfAnimals.length; i++) {
  savRes += arrayOfAnimals[i];
  if (i < arrayOfAnimals.length - 1) {
    savRes += ", ";
  }
}
resultlOfAnimals.innerHTML = `${savRes} `;
////////////////////////////////////DONE

// 15. Use document.querySelector to select a heading with ID title and change its text to "Welcome to JavaScript!".
const heading = document.querySelector("#title");
heading.innerHTML = "Welcome to JavaScript!";
////////////////////////////////////DONE

// 16. Create a loop that prints all numbers between 1 and 50 that are divisible by 5, and log them to the console.
for (let i = 1; i <= 50; i++) {
  if (i % 5 === 0) {
    console.log(`${i} is divisible by 5`);
  }
}
////////////////////////////////////DONE
////////////////////////////////////DONE

// 17. Given an array of scores [80, 60, 90, 70], calculate how many scores are above 75 and display the count in a div with ID highScores.
const div = document.querySelector("#highScores");
const scores = [80, 60, 90, 70, 99, 88, 77];
let counter = 0;
for (let i = 0; i < scores.length; i++) {
  console.log(i);

  if (scores[i] > 75) {
    counter++;
  }
}
div.innerHTML = `<h2>${counter} Scores are greater than 75</h2>`;
////////////////////////////////////DONE
////////////////////////////////////DONE

// 18. Select an element with ID message and change its text to "Updated successfully" using document.querySelector.
const message = document.querySelector("#message");
message.textContent = "Updated Successfully";
////////////////////////////////////DONE
////////////////////////////////////DONE

// 19. Create an array of subjects like ["Math", "Science", "English"], and use a loop to show them in a paragraph with ID subjectsList.
const subjectsList = document.querySelector("#subjectsList");
const subjects = ["Math", "Science", "English"];
let subjectsPara = "";
for (let i = 0; i < subjects.length; i++) {
  subjectsPara += subjects[i];
  if (i < subjects.length - 1) {
    subjectsPara += ", ";
  }
}
subjectsList.innerHTML = subjectsPara;
////////////////////////////////////DONE
////////////////////////////////////DONE

// 20. Write a loop that prints numbers from 10 down to 1 and shows the result inside a.
const element = document.querySelector("#element");

for (let i = 10; i >= 1; i--) {
  element.innerHTML += `<h3>${i}</h3>`;
}
////////////////////////////////////DONE
////////////////////////////////////DONE

// Given an array of numbers [5, 10, 15, 20], use a loop to calculate and print the sum of all elements.
const arrOfnumber = [5, 10, 15, 20];
let resultSum = 0;
for (let i = 0; i < arrOfnumber.length; i++) {
  resultSum += arrOfnumber[i];
}
console.log(resultSum);
////////////////////////////////////DONE
////////////////////////////////////DONE

// 21. Create a loop that finds the largest number in an array [45, 67, 12, 89, 34]
const largestNum = [45, 67, 12, 89, 34];
let max = largestNum[0];
for (let i = 0; i < largestNum.length; i++) {
  if (max < largestNum[i]) {
    max = largestNum[i];
  }
}
console.log(max);
////////////////////////////////////DONE

// 22. Use a loop to count how many numbers in an array [3, 8, 6, 1, 9, 2] are even.
const evenArr = [3, 8, 6, 1, 9, 2, 10, 34, 20];
let countEven = 0;
for (let i = 0; i < evenArr.length; i++) {
  if (evenArr[i] % 2 === 0) {
    countEven++;
  }
}
console.log(countEven);
////////////////////////////////////DONE

// 23. Write a loop that calculates the average of numbers in an array [20, 30, 40, 50].
const averageOfNumbers = [20, 30, 40, 50];
let av = 0;
for (let i = 0; i < averageOfNumbers.length; i++) {
  av += averageOfNumbers[i];
}
console.log(`Average Of Numbers is:-> ${av / averageOfNumbers.length}`);
////////////////////////////////////DONE

// 24. Given an array [2, 4, 6, 8, 10], use a loop to create a new array where each value is multiplied by 3.
const ar = [2, 4, 6, 8, 10];
let newAr = [];
for (let i = 0; i < ar.length; i++) {
  newAr.push(ar[i] * 3);
}
console.log(newAr);
////////////////////////////////////DONE

// 25. Loop through an array [1, 3, 5, 7, 9] and count how many elements are greater than 4.
const loopArr = [1, 3, 5, 7, 9];
let c = 0;
for (let i = 0; i < loopArr.length; i++) {
  if (loopArr[i] > 4) {
    c++;
  }
}
console.log(c);
////////////////////////////////////DONE
console.log("After Q:25");

// 26. Given an array [10, 15, 20, 25, 30], use a loop to add only the numbers divisible by 5.
const arrDivisible = [10, 15, 20, 25, 30, 4, 44, 45, 55];
let co = [];
for (let i = 0; i < arrDivisible.length; i++) {
  if (arrDivisible[i] % 5 === 0) {
    co.push(arrDivisible[i]);
  }
}
console.log(co);
////////////////////////////////////DONE
////////////////////////////////////DONE

// 27. Write a loop that checks if a number 25 exists in the array [10, 20, 25,  30, 40, 25].
const arrCheck = [10, 20, 30, 40, 25, 25];
let ab = 0;
for (let i = 0; i < arrCheck.length; i++) {
  if (arrCheck[i] === 25) {
    ab = arrCheck[i];
  }
}
console.log(`The Number ${ab} exist`);
////////////////////////////////////DONE
////////////////////////////////////DONE

// 28. Given two arrays [1, 2, 3] and [4, 5, 6], use a loop to create a third array containing the sum of corresponding elements.
const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];

for (let i = 0; i < arrayA.length; i++) {
  let third = [];
  third += arrayA[i] + arrayB[i];
  console.log(third);
}
////////////////////////////////////DONE

// 29. Use a loop to find the second-largest number in an array [10, 99, 23, 87, 56].
const largArr = [10, 99, 23, 87, 56];
let large = largArr[0];
let SecondLarge = 0;
for (let i = 0; i < largArr.length; i++) {
  if (largArr[i] > large) {
    SecondLarge = large;
    large = largArr[i];
  } else if (largArr[i] > SecondLarge) {
    SecondLarge = largArr[i];
  }
}
console.log(SecondLarge);
////////////////////////////////////DONE
////////////////////////////////////DONE

// The Challenge: Given the array [50, 12, 85, 30, 15], use a loop to find the second-smallest number. 🥈
const arrA = [50, 12, 85, 30, 15];
let smallest = arrA[0];
let second_Smallest = Infinity;
for (let i = 0; i < arrA.length; i++) {
  if (arrA[i] < smallest) {
    second_Smallest = smallest;
    smallest = arrA[i];
  } else if (arrA[i] < second_Smallest) {
    second_Smallest = arrA[i];
  }
}
console.log(second_Smallest);
////////////////////////////////////DONE
////////////////////////////////////DONE
console.log("Break After Question.");


// 30. Given an array [1, 2, 3, 4, 5], reverse the array manually using a loop (don’t use .reverse()).
const section = document.querySelector("#section")
const arrGiven = [1, 2, 3, 4, 5];
let emptyGiven = []
for (let i = arrGiven.length - 1; i >= 0; i-- ) {
  emptyGiven.push(arrGiven[i]);  
}
console.log(emptyGiven);
section.innerHTML = `<h3>${emptyGiven}</h3>`
////////////////////////////////////DONE
////////////////////////////////////DONE
console.log("Console After Question.");


// Problem 31: Use a loop to check if a word is a "Palindrome" (reads the same forward and backward), like "madam" or "racecar".
const palindrome = "tattarrattat";
let va = []
for (let i = palindrome.length -1
  ; i >= 0 ; i-- ) {
    va.push(palindrome[i]) 
}
let reversed = va.join("");
if (palindrome === reversed) {
  console.log(`The word,'${reversed}', is a palindrome word`); 
  
} else{
   console.log(`The word,'${reversed}', is Not a palindrome word`);
   
}
////////////////////////////////////DONE
////////////////////////////////////DONE


// 31. Write a loop that finds and prints all the prime numbers between 1 and 50.
for(let i = 2; i <= 50; i++)
{
  let isPrime = true;
  
  for (let j = 2; j < i ; j++) {
    if (i % j === 0) {
      isPrime = false;
    } 
  }  
  if (isPrime === true) {
    console.log(i);   
  }
}
////////////////////////////////////DONE
////////////////////////////////////DONE



// 32. Create a loop that finds the difference between the largest and smallest numbers in an array [11, 4, 99, 2, 47].
const arrayOfSandL = [11, 4, 99, 2, 47, 100, 200, 1];
let lrg = arrayOfSandL[0]
let sml = arrayOfSandL[0]

for (let i = 0; i < arrayOfSandL.length; i++) {
  if (arrayOfSandL[i] > lrg) {
      lrg = arrayOfSandL[i]
  }else if(arrayOfSandL[i] < sml)
  {
    sml = arrayOfSandL[i]
  }
 
}
console.log(lrg - sml);
////////////////////////////////////DONE
////////////////////////////////////DONE
////////////////////////////////////DONE



// 33. Given an array [0, -1, -5, 6, 8, -3], count how many negative numbers are in the array.
const negativeNumArr = [0, -1, -5, 6, 8, -3];
let count = 0;
for (let i = 0; i < negativeNumArr.length; i++) {
if (negativeNumArr[i] < 0) {
  count++
}    
}
console.log(count);
////////////////////////////////////DONE
////////////////////////////////////DONE


// 34. Loop through an array of numbers and create a new array that only contains odd numbers.

const arrayOfNumbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]
let oddArr = []
for (let i = 0; i < arrayOfNumbers.length; i++) {
  
  if (arrayOfNumbers[i] % 2 === 1) {
    oddArr.push(arrayOfNumbers[i])    
  }
}
console.log(oddArr);
////////////////////////////////////DONE
////////////////////////////////////DONE



// 35. Use a loop to remove all zeroes from an array [0, 1, 0, 3, 0, 5] and store the non-zero elements in a new array.
const zeroArr = [0, 1, 0, 3, 0, 5]
const withoutZero = []
for (let i = 0; i < zeroArr.length; i++) {

  if (zeroArr[i] > 0) {
    withoutZero.push(zeroArr[i])   
  }
}
console.log(withoutZero);
////////////////////////////////////DONE
////////////////////////////////////DONE


// 36. Given an array [1, 2, 3, 4, 5, 6], use a loop to swap the first and last elements.
const swapArr=[1, 2, 3, 4, 5, 6]
for (let i = 0; i < swapArr.length; i++) {
  
  
}
////////////////////////////////////Not DONE
////////////////////////////////////Not DONE


// 37. Write a loop that checks whether all numbers in an array [2, 4, 6, 8] are even.



// 38. Create a loop that counts how many numbers in [5, 10, 15, 20, 25] are greater than or equal to the average of the array.


// 39. Given an array [2, 2, 2, 2, 2], use a loop to check whether all elements are equal.




//    else if(large > SecondLarge )
//       {
//     SecondLarge = largArr[i]
//   }
// }
// console.log(SecondLarge);

/*
////////////////////////////////////////////////////////////
const averageTemp = document.querySelector("#averageTemp");
// const temperaturesArr = [Number(prompt("Enter temp")), Number(prompt("Enter temp"))];
let arrSum = 0;
for (let i = 0; i < temperaturesArr.length; i++) {
  arrSum += temperaturesArr[i];
}

  if (isNaN(arrSum)) {
    alert("Enter Temperature in numbers only.")
    averageTemp.innerHTML = "Invalid Input. Enter Temperature in numbers only."
  }
  // } else if (arrSum === 0){
  //   averageTemp.innerHTML = "No temprature detected"
  // }
 else if (temperaturesArr.length > 0 )  {
   averageTemp.innerHTML = `The Average Of Temperature in Celcius is, ${
    arrSum / temperaturesArr.length
  }`;
}
else {
  averageTemp.innerHTML = "NO Temperatures Detected.";
}
////////////////////////////////////////////////////////////
*/

//////////////////////////////////////////////////////////////////////////////////////////
const btnADD = document.querySelector("#btnADD");
const arrTemp = [];
// Get two temperatures with validation
btnADD.addEventListener("click", () => {
  for (let i = 0; i < 2; i++) {
    const temp = Number(prompt(`Enter temperature: ${i + 1}`));
    arrTemp.push(temp);
  }
  let arrSum = 0;
  for (let i = 0; i < arrTemp.length; i++) {
    arrSum += arrTemp[i];
  }

  if (isNaN(arrSum)) {
    alert("Please enter valid numbers only.");
    avergTemp.innerHTML = "Invalid input. Please enter numbers.";
  } else {
    avergTemp.innerHTML = `The average temperature is ${
      arrSum / arrTemp.length
    }°C`;
  }
});
//////////////////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////
// const result = document.querySelector("#table-result");
// let num = 10;
// // Number(prompt("Enter Any Number To Check It's Table."));
// let empty = 0;
// for (let i = 1; i <= 10; i++) {
//   empty = `${num} X ${i} = ${num * i}`;
//   result.innerHTML += `<h1 class="table-Customise">
//      ${empty}
//    </h1>`;

//  }

//nested loop;
// for (let i = 0; i <= 6; i++) {
//   console.log(`the outter loop ${i}`);
//   for (let j = 0; j <= 6 ; j++) {
// console.log(`the middle loop ${j}`);
// for (let k = 0; k < 7; k++) {
// console.log(`the last inner Loopo ${k}`);

// }

//   }
// }

// nested loop
// for(let i = 0; i <= 5; i++){
//     console.log("outer loop i" , i);

//     for(let j = 0; j <= 5; j++){
//         console.log("inner loop j" , j);

//         for(let k = 0; k <= 3; k++){
//             console.log("d inner k" , k);

//         }
//     }

// }

// let num = 0;
// for (let i = 1; i <= 100; i++) {
//   num += 1;
//   for (let j = 1; j < 10; j++) {
//     console.log(`${i} X ${j} = ${i * j}`);
//     num += 1;
//   }
// }
/*let i = 15; 
do {
  console.log(i);
  i++;
  } while (i < 10);// doWhile runs once, Must. dosent matter the condition it will run once must like in the example shown above.
  */

//  const ol  = document.querySelector("#ol")
//  const fruits = [
//   "Apple",
//   "Banana",
//   "Mango",
//   "Pineapple",
//   "Grapes",
//   "Orange",
//   "Strawberry",
//   "Kiwi",
//   "Papaya",
//   "Watermelon",
// ];

// for (let i = 0; i < fruits.length; i++) {
//   ol.innerHTML += `<li>
//       ${fruits[i]}
//   </li>`
// }
