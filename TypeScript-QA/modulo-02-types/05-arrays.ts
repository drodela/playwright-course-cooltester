let testUsers: string[] = [
  "admin@test.com",
  "viewer@test.com",
  "editor@test.com",
];
let responseCodes: number[] = [200, 201, 404, 500];
 
console.log(`Test users: ${testUsers.join(", ")}`);
console.log(`Cantidad de usuarios: ${testUsers.length}`);
testUsers.push("qa@test.com");
 
// Iterar con forEach: un caso de prueba por usuario.
testUsers.forEach((user, index) => {
  console.log(`Usuario #${index + 1}: ${user}`);
});
 
// Acceder a un índice que NO existe devuelve undefined en runtime.
let colors: string[] = ["red", "green", "blue"]; // 3 elementos
console.log(`Índice 3 (no existe): ${colors[3]}`); // undefined