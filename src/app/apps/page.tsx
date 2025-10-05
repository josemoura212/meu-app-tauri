"use client";

import { useEffect, useState } from "react";
import { useUser } from "../core/hooks/user-hook";

interface User {
  id: number;
  name: string;
}

export default function Apps() {
  const { user$, page$, changePage } = useUser();
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState<string>("home");

  useEffect(() => {
    const userSub = user$.subscribe(setUser);
    const pageSub = page$.subscribe(setPage);
    return () => {
      userSub.unsubscribe();
      pageSub.unsubscribe();
    };
  }, [user$, page$]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <h1 className="text-3xl font-bold underline">Apps</h1>
      {user && <p>User: {user.name}</p>}
      <p>Current Page: {page}</p>
      <button
        onClick={() => changePage("home")}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded mr-2"
      >
        Home
      </button>
      <button
        onClick={() => changePage("profile")}
        className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
      >
        Profile
      </button>
      {page === "home" && <div className="mt-4">Home Content</div>}
      {page === "profile" && <div className="mt-4">Profile Content</div>}
    </div>
  );
}
