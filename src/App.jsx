import React, { useState } from "react";
import AuthPage from "./AuthPage";
import LostFoundApp from "./LostFoundApp";

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <AuthPage onAuth={(u) => setUser(u)} />;
  }

  // Define admin check (e.g. email containing admin or staff)
  const isAdmin = user.email ? (user.email.toLowerCase().includes("admin") || user.email.toLowerCase().includes("staff")) : false;

  return <LostFoundApp user={user} isAdmin={isAdmin} onSignOut={() => setUser(null)} />;
}