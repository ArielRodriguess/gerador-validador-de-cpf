import ValidaCPF from "./ValidaCPF.js"

export default class GeraCPF {
  static rand(min = 100000000, max = 999999999) {
    return String(Math.round(Math.random() * (max - min) + min))
  }

  static geraNovoCPF() {
    let cpf
    const cpfSemDigito = GeraCPF.rand()
    const digito1 = ValidaCPF.geraDigito(cpfSemDigito)
    cpf = cpfSemDigito + digito1
    const digito2 = ValidaCPF.geraDigito(cpf)
    cpf = cpf + digito2
    return GeraCPF.cpfFormatado(cpf)
  }

  static cpfFormatado(cpf) {
    return (
      cpf.slice(0, 3) +
      "." +
      cpf.slice(3, 6) +
      "." +
      cpf.slice(6, 9) +
      "-" +
      cpf.slice(9, 11)
    )
  }
}
