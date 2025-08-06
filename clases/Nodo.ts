class Nodo<T> {
  public data: T
  public next: Nodo<T> | null

  constructor(data: T) {
    this.data = data
    this.next = null
  }
}
export { Nodo }
