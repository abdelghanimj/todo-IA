"use client";

import { apiFetch } from "../../../services/api";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function EditTask() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch task
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await apiFetch(`/tasks/${id}`);
        setTitle(data.title);
      } catch (err) {
        console.error(err);
        toast.error("Error fetching task ❌");
      }
    };

    if (id) fetchTask();
  }, [id]);

  // 🔹 Update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiFetch(`/tasks/${id}`, {
        method: "PUT", // أو PATCH حسب Laravel
        body: JSON.stringify({
          title,
        }),
      });

      toast.success("Task updated ✅");

      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);

    } catch (err) {
      console.error(err);
      toast.error("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-4 text-center">
          Edit Task
        </h2>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          disabled={loading}
          className={`w-full py-2 rounded text-white ${
            loading
              ? "bg-gray-400"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Updating..." : "Update Task"}
        </button>
      </form>
    </div>
  );
}