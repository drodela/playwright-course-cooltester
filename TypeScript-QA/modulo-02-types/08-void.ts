function clickButton(selector: string): void {
  console.log(`Clicking on: ${selector}`);
  // No hay "return". La función solo ejecuta la acción.
}
 
clickButton("#submit-btn");
clickButton("#cancel-btn");
 
// void es el tipo de retorno por defecto de una función que no usa return.