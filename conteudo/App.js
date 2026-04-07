//Manipulação de DOM
//Capturar Elementos

//obs: se for teg => innerHTMl com as 2 Crases`` => tegs dentro de tegs
//obs: se for teg => innerText com as aspas => para inserir texto

//Captura elementos por ID
let section = document.querySelector("#identificador")
let body = document.querySelector("body")
//Captura elementos por Classe
//let section1 = document.querySelectior(".identicador")
//captura elementos por Tags
// let section3=document.querySelector("section")

section.classList.add("oisom")
body.classList.add("Testando")

//Remove classes
section.classList.remove("oisom")
body.classList.remove("Testando")

// //Escrevendao dentro de tags
// let h1 = document.querySelector("#titulo")
// h1.innerText = "Aprenda a sonegar imposto com: 85 988683396"

// //Criando TAGS
// section.innerHTML +=` <h2>algumas coisa</h2>`
