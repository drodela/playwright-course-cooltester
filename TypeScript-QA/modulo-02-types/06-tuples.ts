// Una tupla tiene CANTIDAD y TIPOS fijos en un orden específico.
let httpResponse: [number, string, boolean] = [404, "Not Found", true];
let loginResult: [boolean, string] = [true, "Login successful"];
 
console.log(`HTTP: ${httpResponse[0]} - ${httpResponse[1]}`);
console.log(`Login: passed=${loginResult[0]}, msg=${loginResult[1]}`);
 
// Arreglo de tuplas: una tabla de casos esperados.
let httpResponses: [number, string][] = [
  [200, "OK"],
  [201, "Created"],
  [400, "Bad Request"],
  [404, "Not Found"],
  [500, "Internal Server Error"],
];
 
httpResponses.forEach(([code, message], index) => {
  console.log(`Caso #${index + 1}: ${code} -> ${message}`);
});