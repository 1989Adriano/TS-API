import Customer from "../models/customerModel";

const customers: Customer[] = [];

async function getCustomer(id: number): Promise<Customer | undefined> {
  return new Promise((resolve, reject) => {
    return resolve(customers.find((c) => c.id === id));
  });
}

async function getCustomers(): Promise<Customer[]> {
  return new Promise((resolve, reject) => {
    return resolve(customers);
  });
}

async function addCustomer(
  customer: Pick<Customer, "name" | "cpf">,
): Promise<Customer> {
  return new Promise((resolve, reject) => {
    if (!customer.name || !customer.cpf)
      return reject(new Error(`Invalid customer.`));

    const newCustomer = new Customer(customer.name, customer.cpf);
    customers.push(newCustomer);

    return resolve(newCustomer);
  });
}

async function updateCustomer(
  id: number,
  customerData: Partial<Pick<Customer, "name" | "cpf">>,
): Promise<Customer | undefined> {
  return new Promise((resolve) => {
    const index = customers.findIndex((c) => c.id === id);
    const existingCustomer = customers[index];

    if (index === -1) return resolve(undefined);

    if (!existingCustomer) return resolve(undefined);

    if (customerData.name && existingCustomer.name !== customerData.name)
      existingCustomer.name = customerData.name;

    if (customerData.cpf && existingCustomer.cpf !== customerData.cpf)
      existingCustomer.cpf = customerData.cpf;

    return resolve(existingCustomer);
  });
}

async function deleteCustomer(id: number): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const index = customers.findIndex((c) => c.id === id);
    if (index === -1) return resolve(false);

    customers.splice(index, 1);

    return resolve(true);
  });
}

export default {
  getCustomer,
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
};
