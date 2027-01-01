"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setLikes(likes + 1)}
      className="text-xs text-ink-muted transition-colors hover:text-brand-700"
    >
      ♥ ถูกใจ {likes}
    </button>
  );
}
