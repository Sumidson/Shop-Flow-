import type { Metadata } from "next";
import { SandboxAuth } from "@/components/sandbox-auth";
export const metadata: Metadata = { title: "Create an account" };
export default function RegisterPage() { return <SandboxAuth mode="register" />; }
