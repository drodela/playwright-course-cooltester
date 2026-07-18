// Parámetros con valor por defecto
export function navigateTo(
  path: string,
  baseUrl: string = "https://qa.myapp.com"
): string {
  const fullUrl = `${baseUrl}${path}`;
  console.log(`Navigating to: ${fullUrl}`);
  return fullUrl;
}
 
navigateTo("/login");                                  // URL por defecto (QA)
navigateTo("/login", "https://staging.myapp.com");     // URL personalizada 