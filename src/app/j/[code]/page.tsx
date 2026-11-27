import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinClient } from "@/components/JoinClient";

export const metadata: Metadata = {
  title: "Join your class on Zora",
};

async function JoinWithCode({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <JoinClient code={decodeURIComponent(code || "ZR-65A2B5")} />;
}

export default function JoinCodePage({ params }: PageProps<"/j/[code]">) {
  return (
    <Suspense fallback={<JoinClient code="ZR-65A2B5" />}>
      <JoinWithCode params={params} />
    </Suspense>
  );
}
