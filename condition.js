 const prompt = require ("prompt-sync")



let nombre = prompt ("entrer un nombre :")
if (nombre % 2==0){
    console.log("pair")
}
    else {
        console.log("impair")




}



let nomb = prompt ("entrer un nombre")
if (nombre == 0 )
    console.log("null")
    
else if (nombre>0){
    console.log("positif")
   } else{

console.log("negatif")
    }



    let age = prompt ("entrer votre age")
    if (age>=18){
        
console.log("eligibldeux")
    }
       else{
        console.log("non eligible")
       }
 




       let num1 = 40
       let num2 = 60
       if (num1>num2){
        console.log(num1);
        
        } else if (num1<num2){
            console.log(num2)
        }
else{
    console.leg (num1=num2)

} 
    


let score = prompt ("entrer votre score :")
if (score<60){
    console.log("F")
}else if (score <= 69 && score >= 60){
    console.log("D")
}else if (score <=79 && score >= 70){
    console.log("C")
    
}else if (score <= 89 ){
    console.log("B")
}else if (score <= 100 && score >= 90 )
console.log("A")
else
    console.log("invalid scor")




let year = prompt ("entrer un annee :")
if (year % 4 === 0 && year % 100 > 0){
    console.log("bissextile")
}



let mot_de_passe = prompt ("donner un mot de passe")

let lenght = mot_de_passe.lentgh 
fonction_number (mystring){
    return /\d/
}
fonction_chars (str){
    const specialchars = /[`!@#$%^&*()_+-=[]{};':"\|,.<>?~]/;
    return specialchars.test(str)
}
if (lenght < 6){
    console.log("faible")
}else if (lenght >= 6 && Number(mot_de_passe)){
    console.log("moyen")
}else if (lenght >= 8 && number(mot_de_passe) && chars(mot_de_passe)){
    console.log("fort")
}



let color = prompt("entrer un clor entre rouge et joune et vert")
if (color = "rouge"){
    console.log("arret")
}else if(color== "jaune ")                 {

    console.log ("préparer vous")
}else {
    console.log("aller")
}



let num = prompt ("donner un nombre :")
if (num % 3 ==0 && num % 5 == 0 )
    console.log(FizzBuzz)
else if (num % 3 ==0 ){
    console.log(Fizz)
}else if (num % 5 == 0)
    console.log(Buzz)


else {
    console.log(num)
}





let nom_utilisateur = prompt ("entrer le nom d'utrilisateur :")
let mot_de_pass = prompt ("entrer un mot de pass")

if (nom_utilisateur == "admin &"& mot_de_pass == 1234){
    console.log("bienvenue admin ")
}else if (nom_utilisateur == "admin" && mot_de_pass != 123)
    console.log("mot de passe incorrect")
    else 
     (nom_utilisateur != "admin" && mot_de_pass == 1234)
    console.log("utilisateur introuvable")