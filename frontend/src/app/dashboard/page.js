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
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false); // ✅ state Edit mode
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const tasksData = await apiFetch("/tasks");
        setTasks(tasksData);

        const userData = await apiFetch("/profile"); // API profile
        setUser(userData);
        setFormData({ name: userData.name, email: userData.email }); // init form

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    try {
      if (token) {
        await apiFetch("/logout", { method: "POST" });
      }
    } catch (err) {
      console.log("Ignore error");
    }
    localStorage.removeItem("token");
    router.push("/");
  };

  // Update form handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
  try {
    const updatedUser = await apiFetch("/settings", {
      method: "PUT",
      body: JSON.stringify(formData),
    });
    setUser(updatedUser.user); // ➡ حيت response فيها { message, user }
    setIsEditing(false);
    alert(updatedUser.message); // ✅ feedback
  } catch (err) {
    console.error(err);
    alert("Failed to update profile");
  }
};

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">My Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Welcome 👋</h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Tasks</h3>
            <p className="text-gray-500">Manage your tasks</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Profile</h3>
            {user ? (
              <p className="text-gray-500">
                Name: {user.name} <br />
                Email: {user.email}
              </p>
            ) : (
              <p className="text-gray-500">Loading profile...</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Settings</h3>

            {/* Edit / View */}
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <p className="text-gray-500">
                  Name: {user.name} <br />
                  Email: {user.email}
                </p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <Link href="/addTask">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition mb-4">
              Add Task
            </button>
          </Link>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-700">
                  <th className="py-2">Task</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length > 0 ? (
                  tasks.map((task) => <TodoList key={task.id} task={task} />)
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-gray-500">
                      No tasks found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}