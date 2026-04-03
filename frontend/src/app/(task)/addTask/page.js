'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { apiFetch } from "@/app/services/api";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!title) {
    toast.error("Title is required ❗");
    return;
  }

  setLoading(true);

  try {
    // 🔹 AI
    const aiRes = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    const aiData = await aiRes.json();

    // 🔹 Laravel API
    await apiFetch("/tasks", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        completed: aiData.completed,
      }),
    });

    toast.success("Task added successfully ✅");

    setTitle("");

    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);

  } catch (error) {
    console.error(error);
    toast.error("Something went wrong ❌");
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
          Add Task (AI Powered)
        </h2>

        <input
          type="text"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          disabled={loading}
          className={`w-full py-2 rounded text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>
    </div>
  );
}