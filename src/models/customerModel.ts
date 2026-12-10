export default class Customer {
  public id: number;
  public name: string;
  public cpf: string;

  private static nextID = 1;

  constructor(name: string, cpf: string) {
    this.id = Customer.nextID++;
    this.name = name;
    this.cpf = cpf;
  }
}
