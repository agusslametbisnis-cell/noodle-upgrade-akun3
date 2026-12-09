# One Instant Noodle Pack, One Genius Upgrade — Akun 3

Entry for the make.fun competition
`u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993`.

`main.ts` writes a single plain-text sentence — one genius upgrade that
turns a packet of instant noodles into a restaurant-grade bowl — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The gate: the entry must be UTF-8 text of 1 to 180 characters, not only
white space. The program validates the line before writing and throws
instead of producing an invalid entry.

Run locally:

```sh
node --experimental-strip-types main.ts
```

(Or with a TypeScript runner of your choice; the file uses only
`node:fs` and `node:path`.)
