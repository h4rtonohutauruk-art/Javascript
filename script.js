// let markMass = 95;
// let markHeight = 1.88;
// let jhonMass = 85;
// let jhonHeight = 1.76;

// BMI1 = markMass / markHeight ** 2;
// BMI2 = jhonMass / jhonHeight ** 2;
// let markHigherBMI = true;
// if (BMI1 < BMI2) markHigherBMI = false;
// console.log(
//   `"Mark's BMI(` +
//     BMI1.toFixed(1) +
//     ") is higher than jhon's (" +
//     BMI2.toFixed(1) +
//     ")!",
// );

let dolphinTeam = [97, 112, 101];
let kolasTeam = [109, 95, 106];
// const sum = dolphinTeam.reduce((acc, current) => acc + current);
// console.log(Math.round(sum / dolphinTeam.length));
function averagevalueGym(number) {
  const sum = number.reduce((acc, current) => acc + current);
  return Math.round(sum / number.length);
}

console.log("this is avgfunction dolphin : ", averagevalueGym(dolphinTeam));
console.log("this is avgfunction koala : ", averagevalueGym(kolasTeam));
let avgDolphin = averagevalueGym(dolphinTeam);
let avgKoala = averagevalueGym(kolasTeam);

if (avgDolphin && avgKoala < 100) {
  console.log("No wins");
} else if (avgDolphin === avgKoala) {
  console.log("Draw");
} else {
  if (avgDolphin > avgKoala) console.log("Dolphin wins");
  else if (avgDolphin < avgKoala) console.log("Koala wins");
}
