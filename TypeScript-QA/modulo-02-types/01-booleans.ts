let testPassed: boolean = true;
let hasErrors: boolean = false;
 
console.log(`Test passed: ${testPassed}`);
console.log(`Tiene errores: ${hasErrors}`);
 
// Un boolean también puede venir de una comparación.
const expected: number = 300;
const actual: number = 300;
const assertionResult: boolean = expected === actual;
console.log(`Assertion (${expected} === ${actual}): ${assertionResult}`);