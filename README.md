# Reproduction: multi-tenant plugin throws on relationship to `isGlobal` collection

## Steps to reproduce

1. `pnpm install`
2. `pnpm dev`

The server crashes immediately with:

```
Error: The collection homepage is a global collection and cannot be related to a tenant enabled collection.
```

## What's happening

- `Homepage` is configured with `isGlobal: true` in the multi-tenant plugin (one document per tenant).
- `Pages` has a relationship field with `relationTo: ['pages', 'homepage']`.
- The plugin's `addFilterOptionsToFields` function throws unconditionally when it encounters an `isGlobal` collection slug in a relationship field's `relationTo`.

## Why this is wrong

`isGlobal` collections **are** tenant-scoped — they have a tenant field (with `unique: true`). The `addRelationshipFilter` function that adds tenant-based filtering would work correctly for them. The throw is overly restrictive.

## Expected behavior

Relationship fields should be allowed to reference `isGlobal` collections, with the same tenant filtering applied as for regular tenant-enabled collections.
