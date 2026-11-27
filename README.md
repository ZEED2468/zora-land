# Zora — Course Registration, Made Clear

Zora is the class companion for Nigerian university students, class reps, and department advisers. One shareable link replaces hundreds of group-chat messages, guiding every student through registration steps, deadlines, and private on-device CGPA planning.

## Key Features

- **Class-First Route**: One verified join link (`/j/[code]`) connects the entire class without WhatsApp clutter.
- **Step-by-Step Clearance**: Clear registration checklists with countdown alerts so students never miss a faculty deadline.
- **Rep Verification & Privacy**: Class reps approve classmates by matric number and see aggregate completion counts—never personal grades or student names.
- **Private CGPA Target**: Plan semester target grades and course units privately on-device.
- **Zero Money Handled**: Zora tracks registration steps only; all fee payments happen externally.

## Tech Stack

- **Framework**: Next.js 16.4.6 (App Router, Turbopack)
- **UI**: React 19, Tailwind CSS v4, custom CSS design tokens
- **Language**: TypeScript 5
- **Package Manager**: `pnpm`

## Project Structure

```text
src/
├── app/
│   ├── api/waitlist/     # Waitlist submission API route
│   ├── j/[code]/         # Short invite link route (/j/<code>)
│   ├── join/             # Class join flow
│   ├── privacy/          # Privacy policy
│   ├── terms/            # Terms of service
│   ├── waitlist/         # Early-access waitlist page
│   ├── globals.css       # Design tokens, responsive rules & animations
│   ├── layout.tsx        # Root layout & fonts (Gabarito, DM Sans, DM Mono)
│   └── page.tsx          # Main landing page
├── components/
│   ├── icons/            # Reusable SVG icon components
│   ├── sections/         # Modular landing page sections
│   ├── Footer.tsx
│   ├── HeroFilm.tsx      # Auto-playing hero app preview carousel
│   ├── JoinClient.tsx
│   ├── Navbar.tsx        # Responsive header & full-screen mobile menu
│   ├── StoryRoute.tsx    # Scroll-driven registration route story
│   └── WaitlistForm.tsx
├── data/                 # Centralized landing & FAQ content
└── types/                # Shared TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Run ESLint
pnpm lint

# Create a production build
pnpm build

# Start the production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
