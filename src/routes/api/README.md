# api/ — reserved for the v2 ordering surface

Empty by design in v1. When ordering is built, the JSON endpoints live here:

```
api/
├── orders/+server.ts        # POST: place an order (validate items against products,
│                            #   snapshot unit_price_cents, insert orders + order_items)
└── orders/[id]/+server.ts   # GET (staff): order detail · PATCH (staff): status change
```

Rules already established for this surface:

- Handlers call `src/lib/server/db/` modules only — no inline SQL.
- Writes require the session auth introduced with the admin console; the public
  POST endpoint validates and rate-limits before touching the database.
- Order status values come from the `order_status` enum sketched in ARCHITECTURE.md.
