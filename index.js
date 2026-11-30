function sum(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value % 1 !== 0) {
    return "The value passed is not a number";
  }

  return (value * (Math.abs(value) + 1)) / 2;
}

console.log(sum(5));
console.log(sum("Zaeem"));

function factorial(number) {
  if (typeof number !== "number" || !Number.isFinite(number) || number < 0 || number % 1 !== 0) {
    return "The value must be a non-negative integer";
  }

  let result = 1;
  while (number > 1) result *= number--;
  return result;
}

console.log(factorial(5));

function funkyMath(numbers) {
if (numbers.length === 2)
return numbers[1] - numbers[0];

if (numbers.length === 3) 
return numbers[0] + numbers[1] + numbers[2];
}


let loops = [1, 2, 33, 45, 6, 44]; 
for (let i = 0; i < loops.length; i++) {
  if(loops[i] % 2 !== 0) {
    console.log(loops[i]);
    
  }
}

let me =  {

firstname: "Zaeem",
lastname: "Dollie",
age: 24,
favouritecolour: "Blue",
dreamcar: "Bmw m4",

};

me.object = "favourite food";
delete me.age;
console.log(me);

