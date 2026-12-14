import { Request, Response, NextFunction } from "express";
import Customer from "../models/customerModel";
import customerRepository from "../repositories/customerRepository";

async function getCustomer(req: Request, res: Response, next: NextFunction) {
  const id =
    typeof req.params.id === "string" ? parseInt(req.params.id, 10) : NaN;
  const customer = await customerRepository.getCustomer(id);
  if (customer) res.json(customer);
  else res.sendStatus(404);
}

async function getCustomers(req: Request, res: Response, next: NextFunction) {
  const customers = await customerRepository.getCustomers();
  res.json(customers);
}

async function postCustomer(req: Request, res: Response, next: NextFunction) {
  const customer = req.body as Customer;
  if (!customer?.name || !customer?.cpf) return res.sendStatus(400);

  const result = await customerRepository.addCustomer(customer);
  res.status(201).json(result);
}

async function patchCustomer(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const customerData = req.body as Partial<Customer>;
  if (!customerData || (!customerData.name && !customerData.cpf))
    return res.sendStatus(400);

  const result = await customerRepository.updateCustomer(id, customerData);
  if (!result) return res.sendStatus(404);
  res.json(result);
}

async function deleteCustomer(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const result = await customerRepository.deleteCustomer(id);
  if (result) res.sendStatus(204);
  else res.sendStatus(404);
}


export default {
  getCustomer,
  getCustomers,
  postCustomer,
  patchCustomer,
  deleteCustomer,
};
