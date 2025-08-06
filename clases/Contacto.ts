class Contacto {
  public name: string
  public phoneNumber: string
  public mail: string

  constructor(name: string, phoneNumber: string, mail: string) {
    this.name = name
    this.phoneNumber = phoneNumber
    this.mail = mail
  }

  toString() {
    return `${this.name} - ${this.phoneNumber} - ${this.mail}`
  }
}

export { Contacto }
