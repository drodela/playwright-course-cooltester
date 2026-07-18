// Funciones que no retornan nada (void)
import { login } from "./01-login";
 
export function logTestResult(testName: string, passed: boolean): void {
  const status = passed ? "PASSED" : "FAILED";
  console.log(`[${status}] ${testName}`);
}
 
// Caso de uso real: ejecuta un "test" completo usando las funciones
// de las mini-clases anteriores.
export function runLoginTest(
  testName: string,
  username: string,
  password: string
): void {
  const passed = login(username, password);
  logTestResult(testName, passed);
}
 
runLoginTest("Login con credenciales válidas", "admin", "Test1234!");
runLoginTest("Login con password vacío", "admin", "");