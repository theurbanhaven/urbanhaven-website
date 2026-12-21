import {
  applicationDefault,
  cert,
  getApps,
  initializeApp
} from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { validate } from "../../blog/field";
import { posts } from "../../blog/posts";

export const runtime = "nodejs";

function database() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Missing Firebase project ID");
  const existing = getApps().find((a) => a.name === "urbanhaven-blog");
  if (existing) return getFirestore(existing);
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!!clientEmail !== !!privateKey) throw new Error("Incomplete credential");
  const credential =
    clientEmail && privateKey
      ? cert({ projectId, clientEmail, privateKey })
      : applicationDefault();
  return getFirestore(
    initializeApp({ projectId, credential }, "urbanhaven-blog")
  );
}

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  const origin = request.headers.get("origin");

  const allowedOrigins = [
    "https://www.theurbanhaven.in",
    "https://theurbanhaven.in",

    ...(process.env.NODE_ENV === "development"
      ? [
          "http://localhost:3000",
          "http://localhost:3001",
          "http://127.0.0.1:3000"
        ]
      : []),

    ...(process.env.BLOG_ORIGIN
      ? [process.env.BLOG_ORIGIN.trim().replace(/\/+$/, "")]
      : [])
  ];

  if (!origin || !allowedOrigins.includes(origin)) {
    console.error("Origin blocked:", origin);

    return Response.json(
      {
        ok: false,
        message: "Origin not allowed"
      },
      {
        status: 403
      }
    );
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (Number(request.headers.get("content-length")) > 8192) return fail(413);
  const id = request.headers.get("idempotency-key") || "";
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id
    )
  )
    return fail(400);
  let lead;
  try {
    const raw = await request.text();
    if (raw.length > 8192) return fail(413);
    lead = validate(JSON.parse(raw));
  } catch {
    return fail(400);
  }
  const post = posts.find((p) => p.slug === lead?.slug);
  if (!lead || !post) return fail(400);
  try {
    await database()
      .collection("blogConsultations")
      .doc(id)
      .create({
        ...lead,
        articleTitle: post.title,
        source: "UrbanHaven Blog",
        status: "new",
        createdAt: FieldValue.serverTimestamp()
      });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    const code = (error as { code?: unknown })?.code;
    if (code === 6) return Response.json({ ok: true });
    console.error(
      "Blog consultation write failed",
      code ?? "check server configuration"
    );
    return fail(503);
  }
}
