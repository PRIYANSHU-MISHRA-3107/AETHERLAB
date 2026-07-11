const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

const res = await fetch(`${base}/api/products/seed`, { method: "POST" });
const data = await res.json();
console.log(data);
