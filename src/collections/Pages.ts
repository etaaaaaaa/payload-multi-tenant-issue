import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true },
    {
      name: 'relatedPage',
      type: 'relationship',
      // Including 'homepage' here causes the multi-tenant plugin to throw:
      // "The collection homepage is a global collection and cannot be related
      //  to a tenant enabled collection."
      relationTo: ['pages', 'homepage'],
    },
  ],
}
