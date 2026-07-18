import { bug } from "./bugs";
 
console.log(`Bug #${bug.id}: ${bug.title} [${bug.severity}]`);
console.log(`Asignado a: ${bug.assignee ?? "sin asignar"}`);