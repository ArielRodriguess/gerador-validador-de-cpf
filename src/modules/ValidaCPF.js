export default class ValidaCPF {
  constructor(cpfEnviado) {
    Object.defineProperty(this, "cpfLimpo", {
      get: () => cpfEnviado.replace(/\D+/g, ""),
    })
  }

  validacao() {
    if (typeof this.cpfLimpo === "undefined") return false
    if (this.cpfLimpo.length !== 11) return false
    if (this.isSequencia()) return false
    let cpf = this.cpfLimpo.slice(0, -2)

    const primeiroDigito = ValidaCPF.geraDigito(cpf)
    cpf += primeiroDigito
    const segundoDigito = ValidaCPF.geraDigito(cpf)
    cpf += segundoDigito
    const eValido = this.cpfLimpo === cpf
    return eValido
  }

  isSequencia() {
    return this.cpfLimpo === this.cpfLimpo[0].repeat(11)
  }

  static geraDigito(cpfImcompleto) {
    const numeros = Array.from(String(cpfImcompleto)).map(Number)
    let regressivo = numeros.length + 1

    const cpfReduzido = numeros
      .map((valor) => {
        let multiplicacao = valor * regressivo
        regressivo--
        return multiplicacao
      })
      .reduce((total, valor) => (total += valor), 0)

    const digito = 11 - (cpfReduzido % 11)
    return digito > 9 ? "0" : String(digito)
  }
}
