'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "../../src/app/services/api"; // تأكد من path

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  // ✅ check token
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      router.push("/dashboard");
    } else {
      setLoading(false);
    }
  }, [router]);

  // ✅ handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ handle submit
  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSubmitting(true);

  try {
    const data = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (!data?.access_token) {
      throw new Error("Token not received");
    }

    // ✅ حفظ التوكن
    localStorage.setItem("token", data.access_token);

    // ✅ حفظ role (اختياري)
    localStorage.setItem("role", data.role);
    console.log("User role:", data.role);
    // ✅ redirect حسب role
    if (data.role === "admin") {
      router.push("/admin/dashboard");
    } else {
      router.push("/dashboard");
    }

    // 🔥 أو الطريقة الثانية (إذا استعملت redirect من backend)
    // router.push(data.redirect);

  } catch (err) {
    setError(err.message || "Login failed");
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        {/* ✅ error message */}
        {error && (
          <div className="mb-4 text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          
          {/* email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="
              Saisir votre email
              "
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Saisir votre mot de passe"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {submitting ? "Logging in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-500">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}