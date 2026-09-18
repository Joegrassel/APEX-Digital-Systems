create table if not exists idempotency_keys (
  key text primary key,
  scope text not null,
  fingerprint text not null,
  status text not null,
  status_code integer,
  response_body text,
  locked_at timestamptz not null default now(),
  completed_at timestamptz,
  expires_at timestamptz not null
);

create index if not exists idempotency_keys_expires_idx on idempotency_keys (expires_at);
create index if not exists idempotency_keys_scope_idx on idempotency_keys (scope);
