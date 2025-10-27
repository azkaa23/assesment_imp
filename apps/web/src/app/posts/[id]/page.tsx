"use client";
import { useEffect, useState } from "react";
import { API, api, auth } from "@/lib/api";

export default function PostDetail({ params }: { params: { id: string } }) {
  const [p, setP] = useState<any>(null);
  const [err, setErr] = useState("");

  async function load() {
    const res = await fetch(`${API}/posts/${params.id}`);
    if (res.ok) setP(await res.json());
  }

  async function del() {
    setErr("");
    try {
      await api(`/posts/${params.id}`, { method: "DELETE" });
      location.href = "/";
    } catch (e: any) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  if (!p) return <div className="p-4">Loading...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{p.title}</h1>
      <div className="opacity-60 text-sm">{new Date(p.createdAt).toLocaleString()}</div>
      <p className="whitespace-pre-wrap">{p.content}</p>

      <div className="flex gap-2">
        <a className="btn btn-outline" href={`/posts/${p.id}/edit`}>Edit</a>
        <button className="btn btn-error" onClick={del} disabled={!auth.isLoggedIn()}>Delete</button>
        {err && <span className="text-error text-sm">{err}</span>}
      </div>
    </div>
  );
}
