# **App Name**: Rikki Cooke Consulting

## Core Features:

- Audience Segmentation: Persistent audience toggle in header & mobile menu to switch between Corporate (CSR, RAP, Social Impact) and NFP audiences, persisting selection via URL, localStorage, and banner prompt.
- Dynamic Content Rendering: Dynamically render audience-specific content (hero, proof points, services, case studies, testimonials, CTAs, contact form) based on the selected segment using the <SegmentProvider> context and <AudienceGuard> component.
- Lead Capture & Notification: Implement lead capture form with audience-aware fields and submission to Firestore, triggering a Firebase Function to send email notifications to admin.
- AI-Powered Message Personalization: Use a generative AI tool that helps tailor contact form confirmation messages based on the user's selected audience segment and message content, improving user engagement.

## Style Guidelines:

- Primary color: Forest green (#1F3A2E) to convey trust, growth, and social responsibility, suitable for both corporate and NFP contexts.
- Background color: Desaturated light green (#EDE7E3), providing a soft, neutral base for content.
- Accent color: Muted light green (#A3C9A8) for highlights and calls to action, ensuring a gentle contrast.
- Headline font: 'Playfair' (serif) for headings to convey elegance and credibility. Note: currently only Google Fonts are supported.
- Body font: 'Lato' (sans-serif) for body text to maintain readability and a modern, approachable feel. Note: currently only Google Fonts are supported.
- Utilize lucide-react icons for a consistent and modern visual language throughout the site. Note: currently only Google Fonts are supported.
- Employ a grid-based layout with generous whitespace to create a polished, minimalist design and ensure optimal readability.
- Incorporate subtle fade and slide animations (Framer Motion) during audience switching for a smooth and engaging user experience.