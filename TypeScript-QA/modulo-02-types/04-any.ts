// Mala práctica: "any" acepta cualquier cosa sin avisar de errores.
let data: any = "esto puede ser cualquier cosa";
data = 42;
data = true;
data = { foo: "bar" };
 
console.log(`Valor actual de 'data': ${JSON.stringify(data)}`);
 
// Alternativa segura: "unknown" te obliga a verificar el tipo.
let safeData: unknown = "hola";
if (typeof safeData === "string") {
  console.log(`En mayúsculas: ${safeData.toUpperCase()}`);
}