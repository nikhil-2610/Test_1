/**
 12.  Email Validation  [7 Marks]
Write a function isValidEmail(email: string): boolean that returns true only if the email contains @ and a dot (.) after @.
Example:  isValidEmail("test@example.com")  →  true   |   isValidEmail("testexample.com")  →  false

 */

function isValidEmail(email : string) : boolean {
    if(!email.includes("@") || !email.includes(".")) return false;
    let index = email.indexOf("@");
    if(index >= 0 && index <= email.length - 1){
        let dotIndex = email.indexOf(".", index);
        if(dotIndex > index && dotIndex < email.length) return true;
    }
    return false;

}
console.log(isValidEmail("testexample.com"));