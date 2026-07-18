let baseUrl: string = "https://qa.myapp.com";
let errorMessage: string = "Element not found";
let cssSelector: string = "#submit-btn";
 
console.log(`Base URL: ${baseUrl}`);
console.log(`Error: ${errorMessage}`);
console.log(`Selector: ${cssSelector}`);
 
// Template literals: interpolan variables con backticks y ${...}.
const testName: string = "Login válido";
const duration: number = 850;
console.log(`[PASSED] ${testName} en ${duration}ms`);