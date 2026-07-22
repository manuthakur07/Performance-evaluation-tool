import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

export default function HRDashboard() {
  const [stats, setStats] = useState({
    employees: 0,
    managers: 0,
    activeCycles: 0,
  });

  const [cycles, setCycles] = useState([]);

  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const companyId = 1;

  useEffect(() => {
    fetchDashboard();
    fetchCycles();
  }, []);

  const token = localStorage.getItem("token");

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/hr/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCycles = async () => {
    try {
      const res = await api.get("/hr/cycles", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCycles(res.data.cycles);
    } catch (err) {
      console.error(err);
    }
  };

  const createCycle = async () => {
    if (!month || !year) {
      return alert("Fill all fields");
    }

    try {
      await api.post(
        "/hr/cycle",
        {
          month: Number(month),
          year: Number(year),
          companyId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMonth("");
      setYear("");

      fetchDashboard();
      fetchCycles();

      alert("Feedback Cycle Created");
    } catch (err) {
      console.error(err);
    }
  };

  const closeCycle = async (id) => {
    try {
      await api.patch(
        `/hr/cycle/${id}/close`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchDashboard();
      fetchCycles();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <Navbar title="HR Dashboard" />

      <div className="max-w-7xl mx-auto p-8">

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <DashboardCard
            title="Employees"
            value={stats.employees}
          />

          <DashboardCard
            title="Managers"
            value={stats.managers}
          />

          <DashboardCard
            title="Active Cycles"
            value={stats.activeCycles}
          />

        </div>

        <div className="bg-white rounded-xl shadow p-6 mb-10">

          <h2 className="text-2xl font-bold mb-5">
            Create Feedback Cycle
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              className="border rounded-lg p-3"
              placeholder="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />

            <input
              className="border rounded-lg p-3"
              placeholder="Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />

            <button
              onClick={createCycle}
              className="bg-indigo-700 text-white rounded-lg"
            >
              Create
            </button>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">
            Feedback Cycles
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">Month</th>
                <th className="text-left p-3">Year</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Action</th>

              </tr>

            </thead>

            <tbody>

              {cycles.map((cycle) => (

                <tr
                  key={cycle.id}
                  className="border-b"
                >

                  <td className="p-3">{cycle.month}</td>

                  <td className="p-3">{cycle.year}</td>

                  <td className="p-3">

                    {cycle.isClosed ? (
                      <span className="text-red-500 font-semibold">
                        Closed
                      </span>
                    ) : (
                      <span className="text-green-600 font-semibold">
                        Active
                      </span>
                    )}

                  </td>

                  <td className="p-3">

                    {!cycle.isClosed && (
                      <button
                        onClick={() => closeCycle(cycle.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Close
                      </button>
                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}