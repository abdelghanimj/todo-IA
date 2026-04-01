'use client';

export default function TodoList({ task }) {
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
    </tr>
  );
}