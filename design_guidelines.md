# Design Guidelines for savemycareer.ai

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern SaaS and productivity platforms like Linear, Notion, and Framer, emphasizing clean aesthetics with professional authority to communicate expertise in career transformation.

## Core Design Elements

### Color Palette
**Primary Colors (Dark Mode):**
- Background: 15 8% 8% (deep charcoal)
- Surface: 220 10% 12% (elevated dark gray)
- Primary Brand: 220 85% 65% (vibrant blue - represents transformation and future)
- Text Primary: 0 0% 98% (near white)

**Primary Colors (Light Mode):**
- Background: 0 0% 98% (clean white)
- Surface: 220 20% 96% (subtle gray)
- Primary Brand: 220 85% 55% (professional blue)
- Text Primary: 220 15% 15% (dark charcoal)

**Accent Colors:**
- Success: 142 70% 50% (emerald green for growth/success)
- Warning: 38 95% 60% (amber for urgency/transformation)

### Typography
- **Primary Font:** Inter (Google Fonts) - modern, highly readable
- **Headings:** Font weights 600-700, sizes from text-2xl to text-6xl
- **Body:** Font weight 400-500, sizes text-base to text-lg
- **Arabic Support:** Ensure proper RTL layout and Arabic web fonts

### Layout System
**Spacing Primitives:** Consistently use Tailwind units of 4, 6, 8, 12, 16, 24
- Small gaps: p-4, m-6
- Medium spacing: p-8, my-12
- Large sections: py-16, px-24

### Component Library
**Navigation:**
- Clean header with logo, navigation links, and language switcher
- Sticky navigation on scroll with subtle backdrop blur

**Hero Section:**
- Large typography with gradient text treatment on "super employee"
- Compelling mission statement with clear value proposition
- Primary CTA button prominently placed

**Content Sections:**
- Card-based layouts with subtle borders and shadows
- Progressive disclosure of information
- Clean form design with proper validation states

**Forms:**
- Floating labels or clear placeholder text
- Consistent input styling with focus states
- Multi-step or single-page waiting list form

## Marketing Page Specific Guidelines

### Color and Visual Treatment
- **Gradients:** Subtle blue-to-purple gradients (220 85% 65% to 280 70% 60%) in hero backgrounds and accent elements
- **Background Treatments:** Geometric patterns or subtle grid overlays in hero section
- **Contrast:** High contrast for readability, especially for Arabic text

### Minimal and Impactful Design
**Page Structure (Maximum 4 sections):**
1. **Hero Section:** Mission statement, value proposition, primary CTA
2. **Core Value Section:** "Super Employee" concept explanation
3. **Social Proof/Future Vision:** Why traditional specialization is changing
4. **Waiting List CTA:** Final conversion with form

### Multi-Language Considerations
- **RTL Support:** Proper Arabic text direction and layout mirroring
- **Language Switcher:** Prominent but non-intrusive toggle in header
- **Typography:** Ensure Arabic fonts render clearly with appropriate line heights

### Images
**Hero Image:** Yes - implement a large hero background featuring abstract professional/tech imagery (blurred office, digital transformation concepts, or geometric patterns)
- **Placement:** Full-width hero section background with overlay
- **Treatment:** Subtle overlay to ensure text readability
- **Style:** Modern, professional, slightly futuristic to align with "future job market" messaging

**Supporting Images:** Minimal use - focus on typography and clean layouts over imagery

### Key Design Principles
1. **Professional Authority:** Design should convey expertise and trustworthiness
2. **Future-Forward:** Modern aesthetics that suggest innovation and transformation
3. **Accessibility:** High contrast ratios, proper focus states, screen reader support
4. **Performance:** Optimized for fast loading across all devices
5. **Conversion-Focused:** Clear visual hierarchy leading to waiting list signup

The design should feel premium yet approachable, communicating both the urgency of job market changes and the confidence that savemycareer.ai provides the solution.