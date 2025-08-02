interface PostField {
    name: string;
    title: string;
    type: string;
    validation?: (Rule: any) => any;
    options?: Record<string, any>;
    rows?: number;
    of?: Array<Record<string, any>>;
    to?: Array<Record<string, any>>;
}

interface PostPreview {
    select: {
        title: string;
        media: string;
        subtitle: string;
    };
}

interface PostSchema {
    name: string;
    title: string;
    type: string;
    fields: PostField[];
    preview: PostPreview;
}

const postSchema: PostSchema = {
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
            name: "publishedAt",
            title: "Published At",
            type: "datetime",
            validation: (Rule) => Rule.required(),
        },
    ],
    preview: {
        select: {
            title: "title",
            media: "featuredImage",
            subtitle: "category.title",
        },
    },
};

export default postSchema;
