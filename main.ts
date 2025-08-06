import { Menu } from './clases/Menu.ts'

async function main() {
  const menu = new Menu()
  await menu.mostrar()
}

main()
