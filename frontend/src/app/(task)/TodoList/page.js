'use client';

import Link from "next/link";
import axios from "axios";
import { apiFetch } from "@/app/services/api";

export default function TodoList({ task }) {

  const handleDelete = async () => {
    

    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      await apiFetch(`/tasks/${task.id}`, {
        method: "DELETE",
       
      });

      alert("Task deleted ✅");

      // reload page (simple way)
      window.location.reload();

    } catch (err) {
      console.error(err);
      alert("Error deleting task ❌");
    }
  };

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="py-2">{task.title}</td>

      <td>
        <span
          className={`px-2 py-1 rounded text-sm ${
            task.completed
              ? "bg-green-100 text-green-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </td>

      <td className="text-gray-500">
        {new Date(task.created_at).toLocaleDateString()}
      </td>

      <td>
        <Link href={`/editTask/${task.id}`}>
          <button className="text-blue-600 hover:underline">Edit</button>
        </Link>

        <button
          onClick={handleDelete}
          className="text-red-600 hover:underline ml-4"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}