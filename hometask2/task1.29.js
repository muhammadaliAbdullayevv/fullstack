let profile = {name:"Otabek", age:25, password:"qwerty", token:"abc2346",email:"otabk@gmail.com"};
delete profile.password;
delete profile.token;
profile.updatedAt = "2026-12-08"
console.log(profile);