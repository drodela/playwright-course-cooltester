/*const testUser = {
  name: "John Doe",
  age: 30,
  role: "admin",
};
 
console.log(`User: ${testUser.name}`);
console.log(`Role: ${testUser.role}`);
console.log(`Edad: ${testUser.age}`);*/
 
// Problema: si quieres otro usuario con la MISMA estructura,
// tendrías que repetir la forma. Solución → "type" (siguiente archivo).
type User = {
  name: string;
  age: number;
  role: string;
};

const testUser: User = {
  name: "John Doe",
  age: 30,
  role: "admin",
};

const anotherUser: User = {
  name: "Jane Smith",
  age: 25,
  role: "editor",
};

console.log(`User: ${testUser.name}`);
console.log(`Role: ${testUser.role}`);
console.log(`Edad: ${testUser.age}`);
console.log(`User: ${anotherUser.name}`);
console.log(`Role: ${anotherUser.role}`);
console.log(`Edad: ${anotherUser.age}`);