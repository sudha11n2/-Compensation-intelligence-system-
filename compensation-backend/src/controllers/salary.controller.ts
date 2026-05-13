import { Request, Response } from "express";
import { salarySchema } from "../utils/validation";

import {
  createSalary,
  fetchSalaries,
  fetchCompanyData,
  compareSalary,
} from "../services/salary.service";

export const ingestSalary = async (req: Request, res: Response) => {
  try {
    const parsed = salarySchema.parse(req.body);

    const result = await createSalary(parsed);

    res.json(result);
  } catch (err: any) {
    res.status(400).json({
      error: err.message,
    });
  }
};

export const getSalaries = async (req: Request, res: Response) => {
  const data = await fetchSalaries(req.query);

  res.json(data);
};

export const getCompanyData = async (
  req: Request,
  res: Response
) => {
const data = await fetchCompanyData(
  String(req.params.company)
);
  res.json(data);
};

export const compareSalaries = async (
  req: Request,
  res: Response
) => {
  try {
    const { id1, id2 } = req.query;

    const result = await compareSalary(
       String(id1),
        String(id2)
    );

    res.json(result);
  } catch (err: any) {
    res.status(400).json({
      error: err.message,
    });
  }
};