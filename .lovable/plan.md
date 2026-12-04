# Christmas SOL page

## What will change
- Remove the festive promotion from the Dinner page.
- Add a dedicated `/christmas-sol/` page with the supplied festive menu artwork and the provided introduction, menu, booking button, and dining notes.
- Add “Christmas SOL” to the shared top navigation on desktop and mobile.
- Register the page’s route, metadata, canonical URL, and generated sitemap entry consistently.
- Keep the existing SevenRooms booking destination and reservation tracking behavior.

## Technical details
- Reuse the site's existing page, SEO, navigation, and footer patterns.
- Keep menu details and the stated date and price available as typed page data, with focused tests for the date and price.
- Keep the uploaded artwork as a Lovable Asset and a public fallback for Netlify image delivery.
- Run the targeted tests, production build, and a preview check of the new page and navigation.
