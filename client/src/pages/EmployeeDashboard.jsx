import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function EmployeeDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/employee/feedback", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFeedbacks(res.data.feedback || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar title="Employee Dashboard" />

      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">
            My Performance Feedback
          </h2>

          {feedbacks.length === 0 ? (
            <p className="text-gray-500">
              No feedback available.
            </p>
          ) : (
            <table className="w-full border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border">Cycle</th>
                  <th className="p-3 border">Manager</th>
                  <th className="p-3 border">Ownership</th>
                  <th className="p-3 border">Communication</th>
                  <th className="p-3 border">Quality</th>
                  <th className="p-3 border">Teamwork</th>
                  <th className="p-3 border">Initiative</th>
                  <th className="p-3 border">Comment</th>
                </tr>
              </thead>

              <tbody>
                {feedbacks.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-3 border">
                      {item.cycle?.month}/{item.cycle?.year}
                    </td>

                    <td className="p-3 border">
                      {item.manager?.name}
                    </td>

                    <td className="p-3 border text-center">
                      {item.ownershipScore}
                    </td>

                    <td className="p-3 border text-center">
                      {item.communicationScore}
                    </td>

                    <td className="p-3 border text-center">
                      {item.qualityScore}
                    </td>

                    <td className="p-3 border text-center">
                      {item.teamworkScore}
                    </td>

                    <td className="p-3 border text-center">
                      {item.initiativeScore}
                    </td>

                    <td className="p-3 border">
                      {item.overallComment || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}