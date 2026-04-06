/**
17.  Multi-User Login Validation  [5 Marks]
You are given an array of user objects with username and password. Write a function login(users, username, password) that returns "Login Successful" if the credentials match any user, otherwise returns "Invalid Credentials".
const users = [
  { username: "admin",   password: "1234" },
  { username: "trainer", password: "abcd" }
];
Example:  login(users, "admin", "1234")  →  "Login Successful"
          login(users, "admin", "wrong")  →  "Invalid Credentials"

 */

type user  = {username : string,
              password : string};

function login(users : user[], username : string, password : string) : string {
for(let i of users){
     if(i.username === username && i.password === password){
        return "Login Successful";
     }
    }
  return "Invalid Credentials";
}

const users = [{username : "admin", password: "1234"},
               {username : "trainer", password : "abcd"}];
console.log(login(users, "admin", "1234"));
