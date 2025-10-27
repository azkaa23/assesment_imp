"use client";
import { useEffect, useState } from "react";
import { API, api } from "@/lib/api";

export default function EditPage({ params }: { params: { id: string } }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  // load post lama
  async function load() {
    try {
      const res = await fetch(`${API}/posts/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setTitle(data.title || "");
        setContent(data.content || "");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // simpan hasil edit
  async function save() {
    setMsg("");
    try {
      await api(`/posts/${params.id}`, {
        method: "PATCH",
        body: JSON.stringify({ title, content }),
      });
      location.href = `/posts/${params.id}`; // balik ke halaman detail
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-4 mt-6">
      <h1 className="text-2xl font-bold">Edit Post</h1>

      <input
        className="input input-bordered w-full"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="textarea textarea-bordered w-full h-40"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex items-center gap-3">
        <button className="btn btn-primary" onClick={save}>
          Save Changes
        </button>
        <a href={`/posts/${params.id}`} className="btn btn-outline">
          Cancel
        </a>
        {msg && <span className="text-error text-sm">{msg}</span>}
      </div>
    </div>
  );
}
