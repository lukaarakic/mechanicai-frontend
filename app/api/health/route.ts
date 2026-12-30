import { NextResponse } from "next/server";
import { apiFetch } from "@/app/lib/api";

// Whether this site reaches the API and shares its INTERNAL_API_SECRET. Check it
// after changing that secret or moving hosts: the API trusts only this site.
export async function GET() {
  const res = await apiFetch<{ trusted: boolean }>("/caller", { auth: false });
  const ok = res.data?.trusted === true;

  return NextResponse.json(
    { api: res.ok, trusted: ok },
    { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
