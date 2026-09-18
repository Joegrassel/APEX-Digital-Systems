create table if not exists stripe_events (
  id text primary key,
  type text not null,
  livemode boolean not null default false,
  received_at timestamptz not null default now()
);

create table if not exists stripe_orders (
  id text primary key,
  product_id text,
  email text,
  amount_cents integer,
  currency text,
  mode text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

create index if not exists stripe_orders_product_idx on stripe_orders (product_id);
create index if not exists stripe_events_received_idx on stripe_events (received_at desc);
