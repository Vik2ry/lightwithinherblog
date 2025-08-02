interface CategoryField {
    name: string;
    title: string;
    type: string;
    validation?: (Rule: any) => any;
    options?: {
        source?: string;
        list?: { title: string; value: string }[];
    };
}

interface CategorySchema {
    name: string;
    title: string;
    type: string;
    fields: CategoryField[];
}

const categorySchema: CategorySchema = {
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
};

export default categorySchema;
