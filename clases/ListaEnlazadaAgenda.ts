import { Contacto } from './Contacto.ts'
import { Nodo } from './Nodo.ts'

class ListaEnlazadaAgenda {
  head: Nodo<Contacto> | null

  constructor(nodo: Nodo<Contacto> | null = null) {
    this.head = nodo
  }

  addContact(contact: Contacto) {
    if (!contact.name || contact.name.trim() === '')
      throw new Error('El nombre del contacto no puede estar vacío.')

    if (!contact.phoneNumber || contact.phoneNumber.trim() === '')
      throw new Error('El teléfono del contacto no puede estar vacío.')

    if (!contact.mail || contact.mail.trim() === '')
      throw new Error('El correo electrónico no puede estar vacío.')

    const nodo = new Nodo(contact)

    let current = this.head

    if (!current) {
      this.head = nodo
      return
    }

    while (current.next) {
      current = current.next
    }

    current.next = nodo
  }

  deleteContact(name: string) {
    if (!name || name.trim() === '')
      throw new Error(
        'Debe introducir un texto válido para eliminar un contacto'
      )

    if (!this.head) return

    if (this.head.data.name === name) {
      this.head = this.head.next
      return
    }

    let current = this.head
    while (current.next && current.next.data.name !== name) {
      current = current.next
    }

    if (current.next) current.next = current.next.next
  }

  showAllContacts() {
    let current = this.head
    if (!current) return

    while (current) {
      console.log(current.data.toString())
      current = current.next
    }
  }
}
export { ListaEnlazadaAgenda }
