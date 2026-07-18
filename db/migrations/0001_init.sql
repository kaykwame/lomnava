-- 0001_init.sql — v1 schema: categories + products
--
-- v2 tables (orders, order_items, order_status enum) are deliberately NOT
-- created here; their sketch lives in ARCHITECTURE.md so naming stays coherent.
--
-- Access posture: this database is reached exclusively through the server-side
-- query layer in src/lib/server/db/ using DATABASE_URL. There is no public API
-- surface. v1 application code performs reads only.

create table categories (
	id         uuid primary key default gen_random_uuid(),
	slug       text not null unique,
	name_en    text not null,
	name_nl    text not null,
	sort_order integer not null default 0
);

create table products (
	id             uuid primary key default gen_random_uuid(),
	category_id    uuid not null references categories(id) on delete restrict,
	slug           text not null unique,
	name           text not null, -- dish names are proper nouns (Kenkey, Waakye) — not translated
	description_en text not null,
	description_nl text not null,
	price_cents    integer not null check (price_cents > 0), -- EUR
	image_url      text,
	is_available   boolean not null default true,
	is_featured    boolean not null default false,
	sort_order     integer not null default 0,
	created_at     timestamptz not null default now(),
	updated_at     timestamptz not null default now()
);

create index products_category_id_idx on products (category_id);

create or replace function set_updated_at() returns trigger
language plpgsql as $$
begin
	new.updated_at := now();
	return new;
end;
$$;

create trigger products_set_updated_at
	before update on products
	for each row execute function set_updated_at();
