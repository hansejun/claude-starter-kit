# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development
npm run dev              # Start development server on localhost:3000

# Build & Production
npm run build           # Build for production
npm run start           # Run production server

# Code Quality
npm run lint            # Run ESLint
npm run format          # Format all code with Prettier
npm run format:check    # Check formatting without changes
```

## Architecture Overview

### TailwindCSS v4 Configuration (No Config File)

This project uses **TailwindCSS v4**, which does NOT use `tailwind.config.js`. All configuration is done via CSS:

- **Theme customization**: Edit `src/app/globals.css` using `@theme inline { }` directive
- **PostCSS plugin**: Uses `@tailwindcss/postcss` (see `postcss.config.mjs`)
- **Color customization**: Modify CSS variables in `@theme` block (e.g., `--color-primary`, `--color-secondary`)
- **No config file needed**: Do not create or look for `tailwind.config.js/ts`

### shadcn/ui Component System

Components are managed via `components.json` configuration:

- **Installation**: `npx shadcn@latest add [component-name]`
- **Location**: All UI components go to `src/components/ui/`
- **Import paths**: Use `@/components/ui/*` aliases
- **Styling**: Components use `cn()` utility from `src/lib/utils.ts` for className merging
- **Base color**: Set to `neutral` (defined in `components.json`)
- **Icon library**: Uses `lucide-react`

### Component Organization Pattern

```
src/components/
├── ui/          # shadcn/ui components (auto-generated, do not manually create)
├── layout/      # Persistent layout components (Header, Footer)
├── providers/   # React context providers (ThemeProvider)
└── landing/     # Page-specific section components
```

**Key principle**:

- `ui/` components are managed by shadcn CLI
- Custom components go in `layout/` or page-specific directories
- Landing page sections are compositional units that combine ui/ components

### Page Structure

- **Home (`/`)**: Composed of 3 sections - Hero, Features, CTA (all in `src/components/landing/`)
- **Showcase (`/showcase`)**: Client component demonstrating all installed UI components with tabs

### Git Hooks (Husky + lint-staged)

Pre-commit automatically runs:

1. ESLint with auto-fix on `*.{js,jsx,ts,tsx}`
2. Prettier on all staged files

Configuration in `package.json` under `lint-staged` key.

## Important Technical Details

### Theme System

Uses `next-themes` for dark/light mode management:

- **Provider**: `ThemeProvider` in `src/components/providers/theme-provider.tsx` (wraps app in `app/layout.tsx`)
- **Toggle Component**: `ThemeToggle` in `src/components/layout/theme-toggle.tsx` (Moon/Sun icon in header)
- **Configuration**: Theme colors defined in `src/app/globals.css` using CSS variables
- **SSR**: Mounted state check prevents hydration mismatches

Toggle component uses `next-themes` hook:

```typescript
const { theme, setTheme } = useTheme();
```

### MCP (Model Context Protocol) Servers

Configured in `.mcp.json` for Claude Code integration:

- `context7`: Documentation and code examples lookup
- `executeautomation-playwright-server`: Browser automation and testing
- `sequential-thinking`: Multi-step reasoning support

MCP servers enhance Claude Code's capabilities with external tools and data sources.

### Import Aliases (tsconfig.json)

- `@/*` maps to `src/*`
- Always use path aliases for imports: `@/components/*`, `@/lib/*`, `@/types/*`

### Styling Patterns

1. **TailwindCSS classes**: Use utility classes directly
2. **Class merging**: Use `cn()` from `@/lib/utils` when combining conditional classes
3. **Theme colors**: Reference via Tailwind class names (e.g., `text-primary`, `bg-secondary`)
4. **Dark mode**: Uses custom variant `@custom-variant dark (&:is(.dark *))`

### Type Definitions

Shared types live in `src/types/index.ts`:

- `NavItem`: Navigation menu items
- `Feature`: Feature card data structure

### Client vs Server Components

- Default: Server Components
- `'use client'` directive used for:
  - Interactive components (Header with mobile menu)
  - Theme management (ThemeProvider, ThemeToggle)
  - Showcase page (uses Dialog, Sheet, Tabs)
