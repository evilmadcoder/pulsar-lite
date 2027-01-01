import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { generateCollections } from '@sensinum/astro-strapi-loader';

// 1. Keep Pulsar Lite's existing local Markdown blog so existing pages don't break yet
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

// 2. Load your Strapi collections (plural API IDs: articles, authors, categories)
const strapiCollections = await generateCollections(
  {
    url: import.meta.env.STRAPI_URL,
    token: import.meta.env.STRAPI_TOKEN,
  },
  [
    {
      name: 'articles',
      idGenerator: (row) => String(row.slug),
    },
    {
      name: 'authors',
    },
    {
      name: 'categories',
    },
    {
      name: 'pages',
      idGenerator: (row) => String(row.pageSlug),
      query: {
        filters: {
          isActive: {
            $ne: false,
          },
        },
        populate: {
          pageMetaData: {
            populate: '*',
          },
          customJsonLd: {
            populate: '*',
          },
          pageLinksColumn: {
            filters: {
              isActive: {
                $ne: false,
              },
            },
            populate: {
              footerLinks: {
                filters: {
                  isActive: {
                    $ne: false,
                  },
                },
                populate: '*',
              },
            },
          },
          blocks: {
            populate: '*',
          },
        },
      },
    },
    {
      name: 'homepage',
      query: {
        populate: {
          homePageMeta: {
            populate: '*',
          },
          customJsonLd: {
            populate: '*',
          },
          section: {
            on: {
              'code.code-showcase': {
                filters: {
                  isActive: {
                    $eq: true,
                  },
                },
                populate: '*',
              },
            },
          },
        },
      },
    },
    {
      name: 'global',
      query: {
        populate: {
          businessInfo: {
            populate: '*',
          },
          header: {
            populate: {
              links: {
                filters: {
                  isActive: {
                    $eq: true,
                  },
                },
                populate: '*',
              },
              emc_logo: {
                populate: '*',
              },
              socials: {
                filters: {
                  isActive: {
                    $eq: true,
                  },
                },
                populate: '*',
              },
            },
          },
          footer: {
            populate: {
              columns: {
                filters: {
                  isActive: {
                    $eq: true,
                  },
                },
                populate: {
                  footerLinks: {
                    filters: {
                      isActive: {
                        $eq: true,
                      },
                    },
                    populate: '*',
                  },
                },
              },
            },
          },
        },
      },
    },
  ]
);

export const collections = {
  blog,
  ...strapiCollections,
};
