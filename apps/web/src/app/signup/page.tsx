"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: any) {
    e.preventDefault();
    setMsg("");
    try {
      await api("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, name }),
      });
      location.href = "/signin";
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 bg-base-100 shadow-lg p-8 rounded-2xl">
      <h1 className="text-3xl font-bold text-center mb-6 text-primary">Sign Up</h1>
      <form onSubmit={submit} className="space-y-4">
        <input
          placeholder="Name"
          className="input input-bordered w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="input input-bordered w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {msg && <div className="text-error text-sm">{msg}</div>}
        <button className="btn btn-primary w-full">Register</button>
      </form>
      <p className="text-sm text-center mt-4">
        Already have an account?{" "}
        <a href="/signin" className="link link-primary">
          Sign In
        </a>
      </p>
    </div>
  );
}
