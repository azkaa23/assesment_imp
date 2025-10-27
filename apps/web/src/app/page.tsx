"use client";
import { useEffect, useState } from "react";
import { API, auth } from "@/lib/api";

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  async function load(p = 1) {
    const res = await fetch(`${API}/posts?page=${p}&limit=5`);
    const json = await res.json();
    setPosts(json.data ?? []);
    setHasNext(json.hasNext ?? false);
    setPage(p);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary">Posts</h1>
        {auth.isLoggedIn() && (
          <a href="/posts/create" className="btn btn-primary btn-sm">
            + Create Post
          </a>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="alert alert-info shadow-sm">No posts yet. Be the first to create one!</div>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <a
              key={p.id}
              href={`/posts/${p.id}`}
              className="block border border-base-300 bg-base-100 rounded-xl p-4 hover:bg-base-200 transition"
            >
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="text-sm opacity-70">{new Date(p.createdAt).toLocaleString()}</p>
              <p className="line-clamp-2 mt-1 text-base-content/80">{p.content}</p>
            </a>
          ))}
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => load(page - 1)}
          disabled={page === 1}
          className="btn btn-outline btn-sm"
        >
          Prev
        </button>
        <button
          onClick={() => load(page + 1)}
          disabled={!hasNext}
          className="btn btn-outline btn-sm"
        >
          Next
        </button>
      </div>
    </div>
  );
}
