# Deborah's Blog Site

This is a blog site for Deborah Emmanuel, built with Next.js and Sanity.

## Features

- Blog post listing
- Individual blog post pages
- About page
- Contact page
- Gallery page
- Privacy policy page
- "Who this is for" page
- Responsive design
- Sanity CMS integration for blog posts

## Getting Started

1.  **Clone the repository:**
    \`\`\`bash
    git clone <repository-url>
    cd deborahs-blog-site
    \`\`\`

2.  **Install dependencies:**
    \`\`\`bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    \`\`\`

3.  **Set up Sanity:**
    This project integrates with Sanity.io for content management.
    You will need to set up your Sanity project and configure the environment variables.

    Navigate to the `lightwithinher-sanity-studio` directory and follow its `README.md` for setting up your Sanity studio.

    Once your Sanity project is set up, create a `.env.local` file in the root of this project with the following environment variables:

    \`\`\`
    NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
    NEXT_PUBLIC_SANITY_DATASET=your_sanity_dataset # e.g., "production"
    NEXT_PUBLIC_SANITY_API_VERSION=2023-05-03 # or the latest API version
    \`\`\`

4.  **Run the development server:**
    \`\`\`bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    \`\`\`

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `app/`: Next.js App Router pages and API routes.
-   `components/`: Reusable React components.
-   `lib/`: Utility functions and Sanity client configuration.
-   `public/`: Static assets like images.
-   `lightwithinher-sanity-studio/`: Sanity Studio project for content management.
-   `styles/`: Global CSS styles.

## Deployment

This project can be easily deployed to Vercel. Ensure your environment variables are configured on Vercel.
