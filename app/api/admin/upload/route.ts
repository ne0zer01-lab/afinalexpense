import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const requiredKey = process.env.ADMIN_ACCESS_KEY;
  if (requiredKey) {
    const provided = req.headers.get("x-admin-key");
    if (provided !== requiredKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (kind === "headshot") {
      const ext = path.extname(file.name).toLowerCase() || ".jpg";
      if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
        return NextResponse.json({ error: "Upload a JPG, PNG, or WebP image" }, { status: 400 });
      }
      const dir = path.join(process.cwd(), "public", "images");
      fs.mkdirSync(dir, { recursive: true });
      const filename = `advisor-headshot${ext}`;
      fs.writeFileSync(path.join(dir, filename), buffer);
      return NextResponse.json({ ok: true, path: `/images/${filename}` });
    }

    if (kind === "guide-pdf") {
      if (path.extname(file.name).toLowerCase() !== ".pdf") {
        return NextResponse.json({ error: "Upload a PDF file" }, { status: 400 });
      }
      const dir = path.join(process.cwd(), "public", "downloads");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "life-insurance-buyers-guide.pdf"), buffer);
      return NextResponse.json({
        ok: true,
        path: "/downloads/life-insurance-buyers-guide.pdf",
      });
    }

    return NextResponse.json({ error: "Invalid upload kind" }, { status: 400 });
  } catch (err) {
    console.error("[Admin Upload] Error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
