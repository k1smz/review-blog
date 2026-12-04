import type { Metadata } from "next";
import { ViewportInspector } from "@/components/viewport-inspector";

export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false },
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Lab: レスポンシブ検証</h1>
      <ViewportInspector />
    </div>
  );
}
