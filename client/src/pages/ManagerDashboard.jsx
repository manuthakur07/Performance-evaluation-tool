import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function ManagerDashboard() {
  const [team, setTeam] = useState([]);
  const [cycles, setCycles] = useState([]);

  const [form, setForm] = useState({
    employeeId: "",
    cycleId: "",
    ownershipScore: 5,
    communicationScore: 5,
    qualityScore: 5,
    teamworkScore: 5,
    initiativeScore: 5,
    overallComment: "",
  });

  useEffect(() => {
    fetchTeam();
    fetchCycles();
  }, []);

  const token = localStorage.getItem("token");

  const fetchTeam = async () => {
    try {
      const res = await api.get("/manager/team", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTeam(res.data.employees || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCycles = async () => {
    try {
      const res = await api.get("/manager/cycles", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCycles(res.data.cycles || []);
    } catch (err) {
      console.error(err);
    }
  };

  const submitFeedback = async () => {
    try {
      await api.post(
        "/manager/feedback",
        {
          employeeId: Number(form.employeeId),
          cycleId: Number(form.cycleId),

          ownershipScore: form.ownershipScore,
          ownershipComment: "",

          communicationScore: form.communicationScore,
          communicationComment: "",

          qualityScore: form.qualityScore,
          qualityComment: "",

          teamworkScore: form.teamworkScore,
          teamworkComment: "",

          initiativeScore: form.initiativeScore,
          initiativeComment: "",

          overallComment: form.overallComment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Feedback Submitted Successfully");

      setForm({
        employeeId: "",
        cycleId: "",
        ownershipScore: 5,
        communicationScore: 5,
        qualityScore: 5,
        teamworkScore: 5,
        initiativeScore: 5,
        overallComment: "",
      });
    } catch (err) {
      console.error(err);
      alert("Submission Failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar title="Manager Dashboard" />

      <div className="max-w-7xl mx-auto p-8">

        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-5">
            Team Members
          </h2>

          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
              </tr>
            </thead>

            <tbody>
              {team.map((emp) => (
                <tr key={emp.id} className="border-t">
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.email}</td>
                  <td className="p-3">{emp.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
                <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">
            Submit Feedback
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <select
              className="border rounded-lg p-3"
              value={form.employeeId}
              onChange={(e) =>
                setForm({ ...form, employeeId: e.target.value })
              }
            >
              <option value="">Select Employee</option>

              {team.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3"
              value={form.cycleId}
              onChange={(e) =>
                setForm({ ...form, cycleId: e.target.value })
              }
            >
              <option value="">Select Feedback Cycle</option>

              {cycles.map((cycle) => (
                <option key={cycle.id} value={cycle.id}>
                  {cycle.month}/{cycle.year}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3"
              value={form.ownershipScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  ownershipScore: Number(e.target.value),
                })
              }
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <option key={i} value={i}>
                  Ownership Score - {i}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3"
              value={form.communicationScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  communicationScore: Number(e.target.value),
                })
              }
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <option key={i} value={i}>
                  Communication Score - {i}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3"
              value={form.qualityScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  qualityScore: Number(e.target.value),
                })
              }
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <option key={i} value={i}>
                  Quality Score - {i}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3"
              value={form.teamworkScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  teamworkScore: Number(e.target.value),
                })
              }
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <option key={i} value={i}>
                  Teamwork Score - {i}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg p-3 md:col-span-2"
              value={form.initiativeScore}
              onChange={(e) =>
                setForm({
                  ...form,
                  initiativeScore: Number(e.target.value),
                })
              }
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <option key={i} value={i}>
                  Initiative Score - {i}
                </option>
              ))}
            </select>

            <textarea
              rows="4"
              className="border rounded-lg p-3 md:col-span-2"
              placeholder="Overall Comment"
              value={form.overallComment}
              onChange={(e) =>
                setForm({
                  ...form,
                  overallComment: e.target.value,
                })
              }
            />

            <button
              onClick={submitFeedback}
              className="bg-indigo-700 hover:bg-indigo-800 text-white py-3 rounded-lg md:col-span-2"
            >
              Submit Feedback
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}