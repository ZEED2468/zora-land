import type { Metadata } from "next";
import { JoinClient } from "@/components/JoinClient";

export const metadata: Metadata = {
  title: "Join your class on Zora",
};

export default function JoinPage() {
  return <JoinClient code="ZR-65A2B5" />;
}
