// Membuat tabel & mengisi data awal (idempotent: aman dijalankan berulang).
// Pemakaian: npm run db:setup   (membaca DATABASE_URL dari .env.local / environment)
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL belum diatur. Jalankan `vercel env pull .env.local` dulu.");
  process.exit(1);
}
const sql = neon(url);
const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));

await sql`
  create table if not exists products (
    id          serial primary key,
    slug        text not null unique,
    name        text not null,
    category    text not null,
    price       integer not null check (price >= 0),
    compare_at  integer check (compare_at >= 0),
    stock       integer not null default 0 check (stock >= 0),
    unit        text not null default 'pcs',
    description text not null default '',
    compatible  text not null default '',
    featured    boolean not null default false,
    image_url   text,
    active      boolean not null default true,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
  )`;

await sql`
  create table if not exists services (
    slug        text primary key,
    name        text not null,
    short       text not null default '',
    image       text not null,
    description text not null default '',
    problems    text[] not null default '{}',
    check_fee   integer not null default 0 check (check_fee >= 0),
    sort        integer not null default 0,
    updated_at  timestamptz not null default now()
  )`;

await sql`
  create table if not exists settings (
    key        text primary key,
    value      jsonb not null,
    updated_at timestamptz not null default now()
  )`;

const [{ count }] = await sql`select count(*)::int as count from products`;
if (count === 0) {
  for (const p of json("../src/data/seed-products.json")) {
    await sql`
      insert into products (slug, name, category, price, compare_at, stock, unit, description, compatible, featured, image_url)
      values (${p.slug}, ${p.name}, ${p.category}, ${p.price}, ${p.compareAt}, ${p.stock}, ${p.unit},
              ${p.description}, ${p.compatible}, ${p.featured}, ${p.imageUrl})`;
  }
  console.log("✓ Produk contoh diisi");
} else {
  console.log(`• Produk sudah ada (${count}), seed dilewati`);
}

let sort = 0;
for (const s of json("../src/data/seed-services.json")) {
  await sql`
    insert into services (slug, name, short, image, description, problems, check_fee, sort)
    values (${s.slug}, ${s.name}, ${s.short}, ${s.image}, ${s.description}, ${s.problems}, ${s.checkFee}, ${sort++})
    on conflict (slug) do nothing`;
}
await sql`
  insert into settings (key, value)
  values ('business', ${JSON.stringify({ address: "", hours: "", mapQuery: "Kota Bandung, Jawa Barat", mapZoom: 11 })}::jsonb)
  on conflict (key) do nothing`;

console.log("✓ Database siap");
