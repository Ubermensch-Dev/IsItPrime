import { writeFileSync } from "fs";
function Prime(num) {
  if (num === 2 || num === 5) return true;
  if (num % 2 === 0 || num <= 1 || num % 5 === 0) return false;
  else {
    let status = true;
    for (let i = 3; i * i <= num; i += 2) {
      if (num % i == 0) {
        status = false;
        break;
      }
    }
    return status;
  }
}

const PrimeArr = [];
let count = 0;
for (let j = 1; j < 10000000; j++) {
  if (Prime(j)) {
    PrimeArr.push(j);
    count++;
  }
}
console.log(count);

writeFileSync("prime.js", ` const Prime = [ ${PrimeArr.toString()}]`, "utf-8");
//
