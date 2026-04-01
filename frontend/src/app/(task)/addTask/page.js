'use client';

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ Call AI
      const aiRes = await fetch("/api/ai", {
        method: "POST",
        body: JSON.stringify({ title }),
      });

      const aiData = await aiRes.json();
      console.log("AI result:", aiData);

      // 2️⃣ Send to Laravel
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:8000/api/tasks",
        {
          title: title,
          completed: aiData.completed, // من AI
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      console.log("Task saved:", response.data);
      alert("Task added successfully!");

      setTitle("");
      router.push("/dashboard"); // رجع لل dashboard
    } catch (error) {
      console.error(error);
      alert("Error adding task");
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

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Add Task
        </button>
      </form>
    </div>
  );
}