import { Router } from "express";
import {
  ingestSalary,
  getSalaries,
  getCompanyData,
  compareSalaries,
} from "../controllers/salary.controller";

const router = Router();

router.post("/ingest-salary", ingestSalary);
router.get("/salaries", getSalaries);
router.get("/company/:company", getCompanyData);
router.get("/compare", compareSalaries);

export default router;