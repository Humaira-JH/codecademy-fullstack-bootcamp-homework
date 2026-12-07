// 💰 Imagine this code helps compare your spending and savings.

const budgetGoal = "500";   // String version
const currentSavings = 500; // Number version
const totalIncome = 1000;

const remainder = totalIncome % currentSavings;
const halfIncome = totalIncome / 2;

// === Evaluates to true
const isHalfGoalMet = (currentSavings === halfIncome);

// < Evaluates to false
const isHalfLessThanRemainder = (halfIncome < remainder);

// 🧮 Comparison operators

// Strict equality (===) returns false;
// loose equality (==) returns true
console.log(budgetGoal == currentSavings); // true

// Both values are the number 500 and strictly equal
console.log(currentSavings === halfIncome); // true

// totalIncome is greater than currentSavings
console.log(totalIncome > currentSavings); // true

// remainder is less than 1
console.log(remainder < 1); // true

// ⚙️ Logical operators

// OR (||): true if at least one expression is true
console.log(isHalfGoalMet || isHalfLessThanRemainder); // true

// AND (&&) and NOT (!): both conditions are true
console.log(isHalfGoalMet && !isHalfLessThanRemainder); // true

// OR (||): at least one expression is true
console.log(isHalfGoalMet || isHalfLessThanRemainder); // true

// 🏆 BONUS

const hasBonus = true;

console.log(isHalfGoalMet && hasBonus); // true

// Check whether all the required conditions are satisfied
if (
  budgetGoal == currentSavings &&
  currentSavings === halfIncome &&
  totalIncome > currentSavings &&
  remainder < 1 &&
  (isHalfGoalMet || isHalfLessThanRemainder) &&
  (isHalfGoalMet && !isHalfLessThanRemainder)
) {
  console.log("Goal met!");
} else {
  console.log("Goal not met!");
}

// Strict equality (===) returns false for different types;
// loose equality (==) returns true after type conversion.

console.log(budgetGoal == currentSavings); // true

// Both values are the number 500 and strictly equal.
console.log(currentSavings === halfIncome); // true

// totalIncome is greater than currentSavings.
console.log(totalIncome > currentSavings); // true

// remainder is less than 1.
console.log(remainder < 1); // true
// OR: true if either expression is true.
console.log(isHalfGoalMet || isHalfLessThanRemainder); // true

// AND + NOT: both conditions must be true.
console.log(isHalfGoalMet && !isHalfLessThanRemainder); // true

// OR: at least one expression must be true.
console.log(isHalfGoalMet || isHalfLessThanRemainder); // true
