// Sanity CMS Setup Script
// Run this script to set up your Sanity project

import { createClient } from "@sanity/client"

const client = createClient({
  projectId: "your-project-id", // Replace with your Sanity project ID
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-01-01",
  token: "your-sanity-token", // Replace with your Sanity token
})

// Blog Post Schema
const blogPostSchema = {
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {
          type: "block",
        },
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
        {
          type: "object",
          name: "video",
          title: "Video",
          fields: [
            {
              name: "url",
              title: "Video URL",
              type: "url",
            },
            {
              name: "caption",
              title: "Caption",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "isScheduled",
      title: "Schedule for Later",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "scheduledFor",
      title: "Scheduled For",
      type: "datetime",
      hidden: ({ document }) => !document?.isScheduled,
    },
    {
      name: "seo",
      title: "SEO Settings",
      type: "object",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "featuredImage",
      subtitle: "category.title",
    },
  },
}

// Category Schema
const categorySchema = {
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
      },
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "color",
      title: "Color",
      type: "string",
      options: {
        list: [
          { title: "Purple", value: "purple" },
          { title: "Pink", value: "pink" },
          { title: "Blue", value: "blue" },
          { title: "Green", value: "green" },
        ],
      },
    },
  ],
}

console.log("Sanity schemas ready for setup:")
console.log("1. Blog Post Schema:", JSON.stringify(blogPostSchema, null, 2))
console.log("2. Category Schema:", JSON.stringify(categorySchema, null, 2))
console.log("\nNext steps:")
console.log("1. Create a new Sanity project at sanity.io")
console.log("2. Add these schemas to your Sanity studio")
console.log("3. Update the projectId and token in your environment variables")
