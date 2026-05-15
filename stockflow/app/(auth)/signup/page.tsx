"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    organizationName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch(
      "/api/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await res.json();

    setLoading(false);

    if (data.success) {
      router.push("/dashboard");
    } else {
      alert(data.error);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded border p-6"
      >
        <h1 className="text-2xl font-bold">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Organization Name"
          className="w-full border p-2"
          value={form.organizationName}
          onChange={(e) =>
            setForm({
              ...form,
              organizationName:
                e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black p-2 text-white"
        >
          {loading
            ? "Creating..."
            : "Create Account"}
        </button>
      </form>
    </div>
  );
}