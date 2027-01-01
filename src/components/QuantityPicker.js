"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="flex items-center border border-brand-300 bg-surface">
      <button
        type="button"
        aria-label="ลดจำนวน"
        onClick={() => setQty(Math.max(0, qty - 1))}
        className="flex h-7 w-7 items-center justify-center text-sm text-brand-700 transition-colors hover:bg-surface-tint"
      >
        −
      </button>
      <span className="w-7 text-center text-xs font-medium text-brand-900">
        {qty}
      </span>
      <button
        type="button"
        aria-label="เพิ่มจำนวน"
        onClick={() => setQty(qty + 1)}
        className="flex h-7 w-7 items-center justify-center text-sm text-brand-700 transition-colors hover:bg-surface-tint"
      >
        +
      </button>
    </div>
  );
}
