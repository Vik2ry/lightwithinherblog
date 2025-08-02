# Sanity Studio for Deborah's Blog Site

This is the Sanity Studio for managing content for Deborah Emmanuel's blog site.

## Getting Started

1.  **Navigate to the studio directory:**
    \`\`\`bash
    cd lightwithinher-sanity-studio
    \`\`\`

2.  **Install dependencies:**
    \`\`\`bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    \`\`\`

3.  **Configure Sanity project:**
    If you haven't already, initialize your Sanity project. This will link your local studio to a Sanity project in the cloud.
    \`\`\`bash
    npx sanity init
    \`\`\`
    Follow the prompts to create a new project or connect to an existing one. Make sure to select the correct dataset (e.g., `production`).

4.  **Set up environment variables:**
    Create a `.env` file in this directory (`lightwithinher-sanity-studio`) and add your Sanity project ID and dataset:

    \`\`\`
    SANITY_STUDIO_PROJECT_ID=your_sanity_project_id
    SANITY_STUDIO_DATASET=your_sanity_dataset # e.g., "production"
    \`\`\`

5.  **Start the Sanity Studio:**
    \`\`\`bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    \`\`\`
    The studio will typically open at [http://localhost:3333](http://localhost:3333).

## Content Models

This studio includes the following schema types:

-   **Post**: For blog articles, including title, slug, author, main image, categories, published date, and body content.
-   **Category**: For organizing blog posts.

## Deployment

You can deploy your Sanity Studio to Sanity.io:

\`\`\`bash
npx sanity deploy
