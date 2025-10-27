"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  async function save() {
    setMsg("");
    try {
      await api("/posts", {
        method: "POST",
        body: JSON.stringify({ title, content }),
      });
      location.href = "/";
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-base-100 p-8 shadow-lg rounded-2xl">
      <h1 className="text-3xl font-bold mb-6 text-primary">Create Post</h1>
      <input
        className="input input-bordered w-full mb-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="textarea textarea-bordered w-full h-40 mb-3"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      {msg && <div className="text-error text-sm mb-2">{msg}</div>}
      <div className="flex gap-3">
        <button className="btn btn-primary" onClick={save}>
          Publish
        </button>
        <a href="/" className="btn btn-outline">
          Cancel
        </a>
      </div>
    </div>
  );
}
