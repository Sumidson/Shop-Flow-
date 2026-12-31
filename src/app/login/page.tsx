import type { Metadata } from "next";
import { SandboxAuth } from "@/components/sandbox-auth";
export const metadata: Metadata = { title: "Sign in" };
export default function LoginPage() { return <SandboxAuth mode="login" />; }
