# Frontend Project

Next.js product catalog scaffold with TailwindCSS, reusable components, local static image assets, Redux store support, ESLint, Prettier, and Jest.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start local development server:
   ```bash
   npm run dev
   ```

3. Run linting:
   ```bash
   npm run lint
   ```

4. Run tests:
   ```bash
   npm run test
   ```

## Project structure

- `pages/` - page routes using Next.js Pages Router
- `components/` - reusable UI components (buttons, header, cards)
- `public/images/` - static SVG assets used in product cards
- `data/` - local product catalog data used by `getStaticProps`
- `styles/` - global Tailwind CSS styles
- `store/` - Redux Toolkit store and slices
- `__tests__/` - Jest + React Testing Library tests
