let statusCode: number = 200;
let responseTime: number = 1.35; // segundos
let retries: number = 3;
 
console.log(`Status: ${statusCode}`);
console.log(`Response time: ${responseTime}s`);
console.log(`Retries configurados: ${retries}`);
 
// TypeScript acepta enteros y decimales en el mismo tipo "number".
const totalTime: number = responseTime * retries;
console.log(`Tiempo total estimado: ${totalTime}s`);