// how many numbers between 2 and 45 divide 2027 exactly

const count = Array.from({ length: 44}, (_, i) => i + 2).filter(x => 2027 % x === 0).length;

console.log(count) // 0
// No matching numbers were found
