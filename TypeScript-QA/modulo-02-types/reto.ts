// 🚩 Reto QA - Módulo 2: "Defining the Dataset"
 
// TODO 1: Declara "bugId" como número con un valor correlativo
// Ejemplo: let bugId: number = ...;
 let bugId: number= 23167;
 
// TODO 2: Declara "description" como string con el título del bug
 let description: string= "Add From Asset does nor retain selection independently for each language";
 
// TODO 3: Declara "isResolved" como boolean
 let isResolved: boolean= false;
 
// TODO 4: Crea un Enum llamado "Severity" con opciones: LOW, MEDIUM, HIGH
// y declara una variable "bugSeverity" de ese tipo
 enum Severity{
    LOW = 1,
    MEDIUM, //2
    HIGH, //3
 }
 let bugSeverity: Severity = Severity.MEDIUM

// TODO 5: Declara "reproductionSteps" como un array de strings
// con al menos 3 pasos para reproducir el bug
 let reproductionSteps: string[] = [
"Log in to OneEmbark as a user with the applicable role.",
"Click the Clients option from the left vertical navigation menu.",
"Select a Client from the Clients list.",
"Click the numeric value in the Sites column for the selected Client.",
"Select a Site from the Manage Sites list.",
"Open the meatball menu (three dots) for the selected Site.",
"Click the Manage Site option from the meatball menu.",
"Click the Content option from the left vertical navigation menu.",
"Click the Edit Content (pencil icon) for the Home component.",
"Click the Edit Component (pencil icon) for the Action Links component.",
"Click the + Add New button in the Action Links section.",
"Complete all required fields.",
"In the Content Translations section, select a language that does not have the checkmark",
"In Link Type, select Add From Asset.",
"Verify that the Asset Management drawer opens automatically.",
"Select File A and click Select.",
"Verify that File A is displayed in the Asset Reference section for that language.",
"Switch to a second language that does not have the checkmark.",
"Select Add From Asset.",
"Select File B and click Select.",
"Verify that File B is displayed for the second language.",
"Switch to a third language that does not have the checkmark.",
"Select Add From Asset.",
"Select File C and click Select.",
"Verify that File C is displayed for the third language.",
"Return to each of the three languages and review the selected assets.",
 ];

 let expectedResult: string[] = [
"All three languages display File C (the last selected asset). The previously selected assets (File A and File B) are no longer displayed for their respective languages",
"Each language should retain and display its own selected asset independently: Language 1 → File A ,Language 2 → File B ,Language 3 → File C .When returning to each language, the asset originally selected for that language should remain associated with that language and be displayed correctly",
 ];

// TODO 6: Declara "evidence" como string | null
// (null porque aún no hay captura de pantalla)
 let evidence: string | null = null; 

// TODO 7: Imprime todas las variables en consola de forma legible
// Ejemplo: console.log(`Bug #${bugId}: ${description}`);
console.log(`Bug #${bugId}: ${description}`);
console.log(`Status: Is Resolve = ${isResolved}`);
console.log(`Severity: ${bugSeverity}`);
console.log(`Step to Reproduce`);
reproductionSteps.forEach((stepDesc,index) => {
  console.log(`${index + 1} -> ${stepDesc}`);
});
console.log(`Actual Result: ${expectedResult[0]}`);
console.log(`Expected Result: ${expectedResult[1]}`);
console.log(`Evidence: ${evidence}`);