"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TodoList from "../(task)/TodoList/page";
import { apiFetch } from "../../app/services/api";

export default function Dashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [totale, setTotale] = useState([]);
  const [user, setUser] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // Settings
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  // ================= FETCH DATA =================
  const fetchData = async (page = 1) => {
    try {
      const tasksData = await apiFetch(`/tasks?page=${page}`);
      setTasks(tasksData.data.data);
        setTotale(tasksData.total);
      setCurrentPage(tasksData.data.current_page);
      setLastPage(tasksData.data.last_page);

      const userData = await apiFetch("/profile");
      setUser(userData);
      setFormData({ name: userData.name, email: userData.email });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }

    fetchData(currentPage);
  }, [currentPage]);

  // ================= LOGOUT =================
  

  // ================= SETTINGS =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await apiFetch("/settings", {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      setUser(res.user);
      setIsEditing(false);
      alert(res.message);
    } catch (err) {
      alert("Update failed");
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
     

      <div className="p-6">

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">

          {/* Tasks */}
          <div className="bg-white p-4 shadow rounded">
            <h3 className="font-bold">Tasks</h3>
            <p>Total: {totale}</p>
          </div>

          {/* Profile */}
          <div className="bg-white p-4 shadow rounded">
            <h3 className="font-bold mb-2">Profile</h3>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>

          {/* Settings */}
          <div className="bg-white p-4 shadow rounded">
            <h3 className="font-bold mb-2">Settings</h3>

            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border p-2"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border p-2"
                />

                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-3 py-1"
                >
                  Save
                </button>

                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-300 px-3 py-1"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-500 text-white px-3 py-1"
              >
                Edit
              </button>
            )}
          </div>
        </div>

        {/* TASKS TABLE */}
        <div className="bg-white p-4 shadow rounded">
          <div className="flex justify-between mb-4">
            <h3 className="font-bold">Tasks</h3>
            <Link href="/addTask">
              <button className="bg-blue-500 text-white px-3 py-1">
                Add Task
              </button>
            </Link>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>Task</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <TodoList key={task.id} task={task} />
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-4">
                    No tasks found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div className="flex justify-center mt-4 gap-2">
            <button
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-300"
            >
              Prev
            </button>

            <span>
              {currentPage} / {lastPage}
            </span>

            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === lastPage}
              className="px-3 py-1 bg-gray-300"
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}