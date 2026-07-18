import type { ButtonState } from "./button-state.type";
import { processResult } from "./process-result";
 
let submitButton: ButtonState = "enabled";
console.log(`Button state: ${submitButton}`);
submitButton = "loading";
console.log(`Button state: ${submitButton}`);
// submitButton = "invisible"; // ❌ Error: valor no permitido
 
processResult("Success");
processResult(200);
processResult(true);