import isPrime from "./IsPrime";

function random() {
  return Math.random();
}
function randomNumberFunc() {
  let digits = random() * 10;
  digits = Math.floor(digits);

  if (digits > 7) {
    digits = digits - 7;
  }
  digits = 10 ** digits;

  const randomNumber = Math.floor(random() * digits);
  if (randomNumber % 2 === 0 || randomNumber % 5 === 0) {
    return randomNumberFunc();
  }
  return randomNumber;
}
function PrimeNumber() {
  const randomNumber = randomNumberFunc();
  // console.log("step prime", randomNumber);
  if (isPrime(randomNumber)) {
    // console.log("prime", randomNumber);
    return randomNumber;
  }
  // console.log("not prime", randomNumber);
  return PrimeNumber();
}

function GenerateNum() {
  const Coin = Math.floor(random() * 10);
  if (Coin <= 5) {
    return randomNumberFunc();
  } else {
    return PrimeNumber();
  }
}

function Number() {
  return GenerateNum();
}

export default Number;
