# Perfecto's AutoSales

A lead generation website for Perfecto's AutoSales, a car dealership located in Fajardo, Puerto Rico. The site features a hero section, a quick pre-approval form powered by Netlify Forms, and feature highlights.

## Tech Stack

- **Framework**: TanStack Start (React 19, TanStack Router)
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4
- **Forms**: Netlify Forms (serverless form handling)
- **Language**: TypeScript (strict mode)
- **Deployment**: Netlify

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs on port 3000. For full Netlify feature emulation (including forms), use:

```bash
netlify dev
```

## Project Structure

```
src/
  components/
    ApprovalForm.tsx    # Lead capture form with Netlify Forms integration
  routes/
    __root.tsx          # Root layout with metadata
    index.tsx           # Landing page (hero, form, features, footer)
  styles.css            # Global styles and animations
  router.tsx            # TanStack Router configuration
public/
  __forms.html          # Static form skeleton for Netlify Forms detection
  logo.png              # Business logo
  favicon.ico           # Site favicon
```
