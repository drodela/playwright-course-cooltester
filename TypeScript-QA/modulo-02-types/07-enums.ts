enum Environment {
  QA = "QA",
  STAGING = "STAGING",
  PROD = "PROD",
}
 
enum BugStatus {
  NEW = "NEW",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED",
}
 
let currentEnv: Environment = Environment.QA;
let bugState: BugStatus = BugStatus.NEW;
 
console.log(`Current environment: ${currentEnv}`);
console.log(`Bug status: ${bugState}`);
 
// Un enum protege contra typos: solo se aceptan los valores declarados.
// currentEnv = "DEV"; // ❌ Error: "DEV" no existe en Environment
 
// Enum numérico por defecto (comienza en 0 y se autoincrementa)
enum StatusCode {
  SUCCESS,       // 0
  NOT_FOUND,     // 1
  SERVER_ERROR,  // 2
}
 
let code: StatusCode = StatusCode.SUCCESS;
console.log(`SUCCESS = ${code}`);          // 0
console.log(`NOT_FOUND = ${StatusCode.NOT_FOUND}`); // 1
 
// Enum numérico con un valor inicial específico (auto-incrementa desde ahí)
enum Priority {
  LOW = 1,
  MEDIUM, // 2
  HIGH,   // 3
}
 
console.log(`LOW = ${Priority.LOW}`);
console.log(`HIGH = ${Priority.HIGH}`);
 
// Reverse Mapping: en enums numéricos puedes pasar el número y obtener el nombre
let textCode: string = StatusCode[0];
console.log(`StatusCode[0] = ${textCode}`); // "SUCCESS"
 
let priorityText: string = Priority[3];
console.log(`Priority[3] = ${priorityText}`); // "HIGH"