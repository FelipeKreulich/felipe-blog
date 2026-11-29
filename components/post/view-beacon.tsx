"use client";
import { useEffect } from "react";
import { recordView } from "@/lib/post-actions";

// Página em ISR: a contagem tem de vir do navegador. Uma chamada por montagem; falhas são ignoradas.
export function ViewBeacon({ postId }: { postId: string }) {
  useEffect(() => { recordView(postId).catch(() => {}); }, [postId]);
  return null;
}
