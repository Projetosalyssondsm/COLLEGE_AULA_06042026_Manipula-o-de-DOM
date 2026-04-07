function alterarTexto() {
    let p = document.querySelector("#texto")
    
    if(p.textContent === "Texto original") {
        p.innerText = "Texto alterado"
        return
    }

    p.innerText = "Texto original"

} 