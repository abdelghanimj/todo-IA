'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Link from "next/link";
import TodoList from "../(task)/TodoList/page";
import { apiFetch } from "../services/api";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }

    const fetchTasks = async () => {
      try {
        const data = await apiFetch("/tasks");
        setTasks(data);
        
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    try {
      if (token) {
        await apiFetch("/logout", {
          method: "POST",
        });
      }
    } catch (err) {
      console.log("Ignore error");
    }
    localStorage.removeItem("token");
    router.push("/");
  };

  // Loader while checking token/API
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
            <p className="text-gray-500">{tasks.user_id}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Settings</h3>
            <p className="text-gray-500">Customize your app</p>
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
                  tasks.map(task => <TodoList key={task.id} task={task} />)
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