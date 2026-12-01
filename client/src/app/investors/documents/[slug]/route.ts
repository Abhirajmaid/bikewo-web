import { GetObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { APPLICATION_FILES_PREFIX } from "@/lib/cms/db";
import { bucketName, getS3, s3Configured } from "@/lib/s3";
import { getInvestorDocumentBySlug } from "@/lib/strapi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

const MEDIA_PREFIX = "/api/media/";
const PRIVATE_PREFIXES = ["cms/", APPLICATION_FILES_PREFIX];

function notFound() {
  return NextResponse.json({ error: "Document not found" }, { status: 404 });
}

/**
 * Permanent link to an investor document: /investors/documents/<slug>.pdf
 *
 * The slug is fixed when the entry is created, so this address never changes.
 * It looks up the entry's current PDF on every request, which means replacing
 * the PDF in the admin updates what this link opens without changing the link.
 */
export async function GET(request: Request, { params }: Params) {
  const { slug: raw } = await params;
  let slug = raw;
  try {
    slug = decodeURIComponent(raw);
  } catch {
    return notFound();
  }
  slug = slug.replace(/\.pdf$/i, "");
  if (!slug) return notFound();

  let doc;
  try {
    doc = await getInvestorDocumentBySlug(slug);
  } catch {
    return NextResponse.json({ error: "Document service unavailable" }, { status: 502 });
  }
  if (!doc?.href) return notFound();

  const href = doc.href;

  // A PDF uploaded through the admin lives in the bucket: serve it from here so
  // the address in the browser stays the permanent one.
  if (href.startsWith(MEDIA_PREFIX)) {
    if (!s3Configured()) {
      return NextResponse.json({ error: "Bucket not configured" }, { status: 503 });
    }
    let key: string;
    try {
      key = href
        .slice(MEDIA_PREFIX.length)
        .split("?")[0]
        .split("/")
        .map(decodeURIComponent)
        .join("/");
    } catch {
      return notFound();
    }
    if (!key || key.includes("..") || PRIVATE_PREFIXES.some((p) => key.startsWith(p))) {
      return notFound();
    }
    try {
      const out = await getS3().send(
        new GetObjectCommand({ Bucket: bucketName(), Key: key }),
      );
      const bytes = await out.Body?.transformToByteArray();
      if (!bytes) return notFound();
      return new NextResponse(Buffer.from(bytes), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${slug}.pdf"`,
          "Content-Length": String(bytes.byteLength),
          // Short cache: a replaced PDF shows up within a minute.
          "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate",
        },
      });
    } catch {
      return notFound();
    }
  }

  // An external link pasted into the entry: send the reader there.
  if (/^https?:\/\//i.test(href)) {
    return NextResponse.redirect(href, 302);
  }
  if (href.startsWith("/")) {
    return NextResponse.redirect(new URL(href, request.url), 302);
  }
  return notFound();
}
