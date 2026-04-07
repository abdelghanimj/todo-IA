"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/app/services/api";
import Link from "next/link";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const usersPerPage = 5;

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    
  });

  // ================= FETCH =================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const data = await apiFetch("/users");

        const usersData = data?.stats?.users || data?.users || data || [];

        setUsers(usersData.filter(u=> u.role !== "admin")); // hide superadmin

        setStats({
          totalUsers: usersData.length,
          totalAdmins: usersData.filter(u => u.role === "admin").length,
          totalTasks: data.tasks?.length || 0,
        });

      } catch (err) {
        console.error(err);
        toast.error(err.message || "Error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!confirm("Delete this user?")) return;

    try {
      const res = await apiFetch(`/users/${id}`, {
        method: "DELETE",
      });

      toast.success(res.message || "Deleted");
      setUsers(prev => prev.filter(u => u.id !== id));

    } catch (err) {
      toast.error(err.message || "Error");
    }
  };

  // ================= FILTER =================
  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedUsers = filteredUsers.slice(
    (page - 1) * usersPerPage,
    page * usersPerPage
  );

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
          Welcome to Admin Dashboard  
        </h1>

      
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition border-l-4 border-blue-500">
          <p className="text-gray-500">Total Users</p>
          <h2 className="text-3xl font-bold text-blue-600">{stats.totalUsers}</h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition border-l-4 border-purple-500">
          <p className="text-gray-500">Admins</p>
          <h2 className="text-3xl font-bold text-purple-600">{stats.totalAdmins}</h2>
        </div>

       

      </div>

      {/* SEARCH + ADD */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
        <input
          type="text"
          placeholder="🔍 Search user..."
          className="border rounded-lg px-4 py-2 w-full md:w-72 focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />

        <Link href="/admin/addUser">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg shadow transition">
            + Add User
          </button>
        </Link>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <tr key={user.id} className="border-t hover:bg-gray-50 transition">

                  <td className="p-4 font-medium">{user.name}</td>
                  <td>{user.email}</td>

                  <td>
                    <span className={`px-3 py-1 text-xs rounded-full font-semibold
                      ${user.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-gray-200 text-gray-700"}
                    `}>
                      {user.role}
                    </span>
                  </td>

                  <td>
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-4 p-4 border-t">

          <button
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Prev
          </button>

          <span className="font-semibold">{page}</span>

          <button
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}