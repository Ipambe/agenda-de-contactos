import inquirer from 'inquirer'
import { ListaEnlazadaAgenda } from './ListaEnlazadaAgenda.ts'
import { Contacto } from './Contacto.ts'

interface IOption {
  option: 'add' | 'delete' | 'list' | 'exit'
}

class Menu {
  private agenda: ListaEnlazadaAgenda

  constructor() {
    this.agenda = new ListaEnlazadaAgenda()
  }

  async mostrar() {
    let exit = false
    while (!exit) {
      const { option } = await this.mostrarOpciones()

      switch (option) {
        case 'add':
          await this.agregarContacto()
          break
        case 'delete':
          await this.eliminarContacto()
          break
        case 'list':
          this.listarContactos()
          break
        case 'exit':
          exit = true
          console.log('Cerrando aplicación...')
          break
      }
    }
  }

  private async mostrarOpciones(): Promise<IOption> {
    return await inquirer.prompt<IOption>([
      {
        type: 'list',
        name: 'option',
        message: '¿Qué deseas hacer?',
        choices: [
          { name: 'Agregar contacto', value: 'add' },
          { name: 'Eliminar contacto', value: 'delete' },
          { name: 'Listar contactos', value: 'list' },
          { name: 'Salir', value: 'exit' }
        ]
      }
    ])
  }

  private async agregarContacto() {
    const { name, phoneNumber, mail } = await inquirer.prompt([
      { type: 'input', name: 'name', message: 'Nombre:' },
      { type: 'input', name: 'phoneNumber', message: 'Teléfono:' },
      { type: 'input', name: 'mail', message: 'Correo electrónico:' }
    ])
    try {
      this.agenda.addContact(new Contacto(name, phoneNumber, mail))
      console.log('Contacto agregado correctamente.')
    } catch (err: any) {
      console.log('Error:', err.message)
    }
  }

  private async eliminarContacto() {
    const { name } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Nombre del contacto a eliminar:'
      }
    ])
    try {
      this.agenda.deleteContact(name)
      console.log('Contacto eliminado (si existía).')
    } catch (err: any) {
      console.log('Error:', err.message)
    }
  }

  private listarContactos() {
    console.log('Contactos en la agenda:')
    this.agenda.showAllContacts()
  }
}

export { Menu }
