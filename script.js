console.log("---------- For ----------");
for (let i = 0; i < 20; i++) {
  console.log(i + 1);
}
console.log("---------- While ----------");
let j = 0;
while (j < 20) {
  console.log(j + 1);
  j++;
}
console.log("---------- ლუწი და კენტი რიცხვები ----------");
const chosenNumber = +prompt("შეიყვანეთ რიცხვი:");
for (let number = 1; number <= chosenNumber; number++) {
  if (number % 2 === 0) {
    console.log(number + " — ლუწი");
  } else {
    console.log(number + " — კენტი");
  }
}
console.log("---------- ჯამის გამოთვლა ----------");
const addingNumber = +prompt("შეიყვანეთ დადებითი მთელი რიცხვი");
let sum = 0;
for (let k = 1; k <= addingNumber; k++) {
  sum += k;
}
console.log("ჯამი: " + sum);