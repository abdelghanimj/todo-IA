"use client";

import React, { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [isLogged, setIsLogged] = useState(false);
  const [role, setRole] = useState(null);

  // ================= CHECK AUTH =================
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const userRole = localStorage.getItem("role");

      setIsLogged(!!token);
      setRole(userRole);
    };

    checkAuth();

    // 🔥 تحديث تلقائي إذا تبدل localStorage
    window.addEventListener("storage", checkAuth);

    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  // ================= LOGOUT =================
  const handleLogout = async () => {
    try {
      await apiFetch("/logout", { method: "POST" });
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setIsLogged(false);
    setRole(null);

    router.push("/");
  };

  // ❌ ما يبانش إلا ما كاينش login
  if (!isLogged) return null;

  // ================= UI =================
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      
      {/* LEFT */}
      <h1 className="text-xl font-bold text-blue-600 cursor-pointer"
          onClick={() => router.push("/dashboard")}
      >
        My App
      </h1>

      {/* CENTER LINKS */}
      <div className="flex items-center gap-6">
        
        {/* USER DASHBOARD */}
        <button
          onClick={() => router.push("/dashboard")}
          className="text-gray-700 hover:text-blue-600 transition"
        >
          Dashboard
        </button>

        {/* ADMIN LINK */}
        {role === "admin" && (
          <button
            onClick={() => router.push("/admin/dashboard")}
            className="text-purple-600 font-semibold hover:text-purple-800 transition"
          >
            Admin Panel
          </button>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        
        {/* ROLE BADGE */}
        <span className={`px-3 py-1 rounded text-sm font-semibold
          ${role === "admin" ? "bg-purple-100 text-purple-700" : "bg-gray-200 text-gray-700"}
        `}>
          {role}
        </span>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}