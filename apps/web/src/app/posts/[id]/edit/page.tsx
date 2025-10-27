"use client";
import { useEffect, useState } from "react";
import { API, api } from "@/lib/api";

export default function EditPost({ params }: { params: { id: string } }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  // ambil data lama buat ditampilkan
  async function load() {
    try {
      const res = await fetch(`${API}/posts/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setTitle(data.title);
        setContent(data.content);
      } else {
        setMsg("Failed to load post data.");
      }
    } catch (err) {
      console.error(err);
      setMsg("Error loading post.");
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
      location.href = `/posts/${params.id}`; // kembali ke detail
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-base-100 p-8 rounded-2xl shadow-lg space-y-4">
      <h1 className="text-3xl font-bold text-primary mb-6">Edit Post</h1>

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

      {msg && <div className="text-error text-sm">{msg}</div>}

      <div className="flex gap-3 mt-4">
        <button className="btn btn-primary" onClick={save}>
          Save Changes
        </button>
        <a href={`/posts/${params.id}`} className="btn btn-outline">
          Cancel
        </a>
      </div>
    </div>
  );
}
