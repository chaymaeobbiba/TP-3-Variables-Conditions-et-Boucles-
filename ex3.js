const valeurs = [true, false];

console.log("a     | b     | a && b | a || b | !a    | !b");
console.log("-----------------------------------------------------------");

for (const a of valeurs) {
  for (const b of valeurs) {
    const et = a && b;
    const ou = a || b;
    const nonA = !a;
    const nonB = !b;

    console.log(
      `${a}`.padEnd(5) + " | " + 
      `${b}`.padEnd(5) + " | " + 
      `${et}`.padEnd(6) + " | " + 
      `${ou}`.padEnd(6) + " | " + 
      `${nonA}`.padEnd(5) + " | " + 
      `${nonB}`
    );
  }
}
