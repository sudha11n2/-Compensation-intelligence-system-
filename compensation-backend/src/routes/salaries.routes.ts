import express from "express";

const router = express.Router();

const data = [
  { role: "Backend Engineer", location: "Bangalore", experience: 1, salary: 6 },
  { role: "Backend Engineer", location: "Bangalore", experience: 2, salary: 10 },
  { role: "Frontend Engineer", location: "Hyderabad", experience: 2, salary: 8 },
  { role: "DevOps Engineer", location: "Pune", experience: 3, salary: 15 },
];

router.get("/", (req, res) => {
  const { role, location, exp } = req.query;

  let filtered = data;

  if (role) {
    filtered = filtered.filter((item) =>
      item.role.toLowerCase().includes((role as string).toLowerCase())
    );
  }

  if (location) {
    filtered = filtered.filter((item) =>
      item.location.toLowerCase().includes((location as string).toLowerCase())
    );
  }

  if (exp) {
    filtered = filtered.filter(
      (item) => item.experience === Number(exp)
    );
  }

  res.json(filtered);
});

export default router;