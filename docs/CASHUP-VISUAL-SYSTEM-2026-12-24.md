# CASHUP Visual System

## Brand foundations
- Primary canvas: deep forest black-green (#07110B).
- Surfaces: layered evergreen panels (#101D14 / #15271B).
- Primary action and positive state: CASHUP emerald (#42E890).
- Premium accent: warm gold (#E7C56A), reserved for premium and high-value emphasis.
- Text: soft white (#F4FFF7); secondary text: muted sage (#A8BBAE).
- Rounded geometry: 18px primary surfaces; consistent thin green borders; restrained elevation.

## Interface principles
1. One shared visual language across the web home, Games, Ecosystem and Readiness screens.
2. Use the original SVG symbol library in cashup-icons.svg for product navigation and section icons; avoid mixing emoji artwork into primary navigation.
3. Keep status meaning consistent: active, beta/testing, planned. A page or concept record alone never means operational.
4. Prioritize mobile-first layouts, readable contrast, 44px-class touch targets, visible keyboard focus and reduced-motion preferences.
5. Keep wallet balances and reward states explicitly demonstrative until the ledger and reward systems are verified.
6. Do not show fictional ratings, partner logos, user counts, revenue, availability or financial rewards.
7. New product areas inherit these tokens and icon rules; do not create isolated palettes without design review.

## Icon library
The SVG sprite provides consistent 24x24 outline symbols for movement, games, rewards, commerce, community, wallet, profile, premium, tags, video, audio, travel, food, home, mobility, AI, sports, outdoor, family, work and global services.

## Current implementation boundary
The shared stylesheet is linked across all 56 HTML pages currently registered in this integration branch, including the home, games, ecosystem, agent, legal and operational pages. The home-screen product/sector icons use 21 SVG symbols across 27 icon placements. A CI assertion checks that every CASHUP HTML page loads the shared stylesheet. This is a foundation, not a claim that every one of the 84 registered modules has a finished visual design or operational screen. Each remaining module must be reviewed for information hierarchy, responsive behavior, accessibility, empty/loading/error states, and real data before release.
