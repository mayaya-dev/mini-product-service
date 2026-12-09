
import { SQL } from "bun";

const db = new SQL({
  adapter: "mysql",
  hostname: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  // Mengizinkan RSA public key retrieval untuk development lokal
  allowPublicKeyRetrieval:
    process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === "true",
});

Bun.serve({
  hostname: "0.0.0.0",
  port: 3000,

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/products") {
      try {
        const products = await db`
          SELECT id, name, price
          FROM products
          ORDER BY id
        `;

        return Response.json(products);
      } catch (error) {
        console.error("Database error:", error);

        return Response.json(
          { message: "Gagal mengambil data produk" },
          { status: 500 }
        );
      }
    }

    return new Response("Mini Product Service");
  },
});
