const prompt = require("prompt-sync")();

 let nom = prompt ("entrer votre nom")
 let prenom = prompt ("entrer votre prenom")
 let age =prompt ("entrer votre age")
 let sexe = prompt ("entrer votre sexe") 
let numero_de_telephone = prompt ("entrer votre numero_de_telephone")
console.log(nom)
 console.log(prenom)
 console.log(age)
 console.log(sexe)
 console.log(numero_de_telephone)



let temperaure = prompt ("entrer la temperature")
let F = temperaure * 1.8 + 32
console.log(F)



let a = 20 
let b = 35
let c = 12
let e = 45
a = b 
b = c 
c = e 
e = a 



let nombre = prompt ("donner un nombre de a ")
let numero = prompt ("donner un nombre de b") 
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/B)
console.log(a%b)




// let num1 = prompt ("entrer le num 1 :")
// let num2 = prompt ("entrer le num 2 :")
// let num3 = prompt ("entrer le num 3 :")
// let num4 = prompt ("entrer le num 4 :")
// let somme = num1 + num2 + num4 
// let moyenne = num1 + num2 + num3 + num4 / 4
// let distance = prompt ("entrer distance :")
// let vitesse = prompt("donner vitesse")
// let dis = vitesse * tempts 





 let rayon_cercle = prompt ("entrer le rayon d'un cercle")
 let cercle = 2 * Math.PI * rayon_cercle

console.log(cercle)



let trois_chiffres = prompt ("entrer un nombre entier à trois chiffres") 
 let reversed = trois_chiffres.toString().split('').reverse().join('');
 console.log(reversed);





let km = prompt ("entrer la distance")
let mile = km / 1.609
console.log(mile) 



 let euro = prompt ("entre euro" )
 let mad = euro * 10.61
console.log(euro)
