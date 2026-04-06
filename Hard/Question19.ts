/**
 19.  URL Validation  [2 Marks]
Write a function isValidURL(url: string): boolean that returns true only if the URL starts with http:// or https:// AND contains .com.
Example:  isValidURL("https://google.com")  →  true
          isValidURL("ftp://google.com")   →  false
          isValidURL("https://google.org")  →  false

 */
function isValidURL(url : string) : boolean {
  if((url.startsWith("http://") || url.startsWith("https://")) && (url.endsWith(".com"))) return true;
  return false;
}
console.log(isValidURL("https://google.org"));