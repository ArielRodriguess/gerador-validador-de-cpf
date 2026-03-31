import "./assets/css/style.css"
import GeraCPF from "./modules/GeraCPF.js"
import ValidaCPF from "./modules/ValidaCPF.js"

const buttonGeracao = document.querySelector("#gerarCPF")
buttonGeracao.addEventListener("click", () => {
  const divResultado = document.querySelector(".cpfGeradoResultado")
  divResultado.innerHTML = ""

  const cpfGerado = GeraCPF.geraNovoCPF()
  const p = document.createElement("p")

  p.innerText = cpfGerado
  p.classList.add("successes")
  divResultado.appendChild(p)
})

const buttonValidacao = document.querySelector("#buttonValidar")
buttonValidacao.addEventListener("click", () => {
  const inputValidaCPF = document.querySelector("#validaCPF").value
  const valicaoCPF = new ValidaCPF(inputValidaCPF)

  const resultadoValidacao = document.querySelector("#resultadoValidacao")
  resultadoValidacao.innerHTML = ""
  const p = document.createElement("p")

  if (valicaoCPF.validacao()) {
    p.innerHTML = `O CPF <strong>${inputValidaCPF}</strong> é válido.`
    p.classList.add("successes")
  } else {
    p.innerText = `CPF inválido.`
    p.classList.add("bad")
  }
  resultadoValidacao.appendChild(p)
})
