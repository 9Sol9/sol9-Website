# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Search discovery and Netlify builds

`npm run build` builds the client application, then prerenders the real React
pages into HTML with page-specific metadata and restaurant structured data.
Netlify serves these static pages before the existing SPA fallback. Client-side
navigation remains available. No separate content is shown to crawlers.

Page titles, descriptions, canonical URLs and business details are maintained in
`src/lib/seoData.ts`. Keep opening hours consistent with the visible Contact page.
The prerender step generates the deployed sitemap from these public page
configurations. Keep `public/sitemap.xml` and `public/llms.txt` aligned when adding
or removing pages. Only Home, Dinner, Drinks and Contact are public. Other page source files are
retained for later use, but their routes are disabled and return a noindex 404
through Netlify. Only the four public pages are included in the sitemap.

Run `npm run test:seo` after a production build to check the generated content,
unique metadata, canonical URLs, structured data and crawler discovery files.
`llms.txt` is a supplementary summary, not a requirement or guarantee of inclusion
in AI search. The sitemap can be submitted in Google Search Console after deploy.
