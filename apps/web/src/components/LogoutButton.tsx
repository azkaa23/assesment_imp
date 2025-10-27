"use client";

export default function LogoutButton() {
  function handleLogout() {
    localStorage.removeItem("token");
    location.href = "/";
  }

  return (
    <button className="btn btn-outline btn-sm" onClick={handleLogout}>
      Sign Out
    </button>
  );
}
