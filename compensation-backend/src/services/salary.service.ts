import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createSalary = async (data: any) => {
  const normalizedCompany = data.company.trim().toLowerCase();

  const bonus = data.bonus || 0;
  const stock = data.stock || 0;

  const total = data.baseSalary + bonus + stock;
  
  const existing = await prisma.salary.findFirst({
  where: {
    company: normalizedCompany,
    role: data.role,
    level: data.level,
    location: data.location,
    experienceYears: data.experienceYears,
  },
});

if (existing) {
  throw new Error("Duplicate salary entry");
}

  return prisma.salary.create({
    
    data: {
      ...data,
      company: normalizedCompany,
      bonus,
      stock,
      totalCompensation: total,
    },
  });
};

export const fetchSalaries = async (query: any) => {
  return prisma.salary.findMany({
    where: {
      company: query.company,
      role: query.role,
      level: query.level,
      location: query.location,
    },
    orderBy: {
      totalCompensation: "desc",
    },
  });
};

export const fetchCompanyData = async (company: string) => {
  const normalized = company.trim().toLowerCase();

  const salaries = await prisma.salary.findMany({
    where: { company: normalized },
  });

const totals = salaries
  .map((s: any) => s.totalCompensation)
  .sort((a: number, b: number) => a - b);
  const median =
    totals.length % 2 === 0
      ? (totals[totals.length / 2] + totals[totals.length / 2 - 1]) / 2
      : totals[Math.floor(totals.length / 2)];

  const levelDistribution: Record<string, number> = {};

salaries.forEach((s: any) => {
        levelDistribution[s.level] = (levelDistribution[s.level] || 0) + 1;
  });

  return { salaries, median, levelDistribution };
};

export const compareSalary = async (
  id1: string,
  id2: string
) => {
  const salary1 = await prisma.salary.findUnique({
    where: { id: id1 },
  });

  const salary2 = await prisma.salary.findUnique({
    where: { id: id2 },
  });

  if (!salary1 || !salary2) {
    throw new Error("Salary entry not found");
  }

  return {
    salary1,
    salary2,

    difference: {
      baseSalary:
        salary1.baseSalary - salary2.baseSalary,

      bonus:
        salary1.bonus - salary2.bonus,

      stock:
        salary1.stock - salary2.stock,

      totalCompensation:
        salary1.totalCompensation -
        salary2.totalCompensation,
    },
  };
};