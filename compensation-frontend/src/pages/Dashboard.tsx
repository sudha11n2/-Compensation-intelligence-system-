

import { useEffect, useState } from "react";
import API from "../api/salaryApi";
import Navbar from "../components/Navbar";
import SalaryCard from "../components/SalaryCard";
import SalaryChart from "../components/SalaryChart";


interface SalaryData {
  role: string;
  location: string;
  experience: number;
  salary: number;
}

const Dashboard = () => {
    const [role, setRole] = useState("");
const [location, setLocation] = useState("");
const [exp, setExp] = useState("");
  const [data, setData] = useState<SalaryData[]>([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  fetchData(role, location, exp);
}, [role, location, exp]);

const fetchData = async (r: string, l: string, e: string) => {
  try {
    const res = await API.get("/salaries", {
      params: {
        role: r,
        location: l,
        exp: e,
      },
    });

    console.log("DATA:", res.data); // debug
    setData(res.data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  const avgSalary =
    data.reduce((acc, cur) => acc + cur.salary, 0) / data.length || 0;

  if (loading) {
    return (
      <div className="text-white bg-slate-950 min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
         <div className="flex gap-4 p-8">
      <input
        className="p-2 bg-slate-800"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        className="p-2 bg-slate-800"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <input
        className="p-2 bg-slate-800"
        placeholder="Experience"
        value={exp}
        onChange={(e) => setExp(e.target.value)}
      />
    </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SalaryCard
            title="Average Salary"
            value={`₹${avgSalary.toFixed(1)} LPA`}
          />

          <SalaryCard
            title="Total Records"
            value={data.length.toString()}
          />

          <SalaryCard title="Top Role" value={data[0]?.role || "-"} />
        </div>

        <div className="mt-8">
          <SalaryChart />
        </div>

        <div className="mt-8 bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4">Salary Data</h2>

          {data.map((item, i) => (
            <div key={i} className="border-b border-slate-700 py-3">
              <p className="font-semibold">{item.role}</p>
              <p className="text-gray-400">
                {item.location} • {item.experience} yrs
              </p>
              <p className="text-cyan-400 font-bold">
                ₹{item.salary} LPA
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;