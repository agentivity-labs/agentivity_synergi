// Fake Apps, in the exact shapes of the marketplace API, for working offline and for tests. Used only when MARKETPLACE_FIXTURES=1
// (see apps.ts). Never used in production.
import type { AppDetail, AppPicture } from './app-types'

const AUTHOR = { id: 'example-studio', name: 'Example Studio', url: 'https://example.com', avatarUrl: null, bio: 'A fictional author, used by the offline fixtures.' }
const DATE = '2026-12-01T09:00:00Z'

/** A picture that needs no network, of a given size and colour. */
function picture(width: number, height: number, fill: string, alt: string): AppPicture {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${fill}"/>` +
    `<rect x="${width * 0.3}" y="${height * 0.25}" width="${width * 0.4}" height="${height * 0.5}" rx="${Math.min(width, height) * 0.05}" fill="#FFC83D"/></svg>`
  return { imageUrl: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg), alt, width, height }
}

/** A round portrait that needs no network. */
const face = (fill: string): string =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${fill}"/><circle cx="32" cy="26" r="12" fill="#FFE2C4"/><rect x="14" y="42" width="36" height="22" rx="11" fill="#FFE2C4"/></svg>`)

const shot = (index: number) => picture(780, 1688, index % 2 ? '#1F2F4D' : '#152844', `Screen ${index + 1} of the app`)

export const APP_FIXTURES: AppDetail[] = [
  {
    id: 'example-coach',
    version: '1.0.0',
    name: 'Example Coach',
    tagline: 'A team of AI coaches plans your week with you, in the chat.',
    description:
      'A fictional app, used by the offline fixtures. You tell the coaches what you want, they answer with widgets in the chat, and the plan changes when your week does.\n\nEvery change comes as a card you approve before it applies.',
    tags: ['fitness', 'coaching', 'chat'],
    language: 'en',
    author: AUTHOR,
    links: { code: 'https://git.example.org/example/coach', page: 'https://coach.example.com', demo: 'https://demo.coach.example.com' },
    codeLicense: 'MIT',
    sdk: 'react',
    templateId: 'support-desk',
    cover: picture(1200, 800, '#152844', 'Example Coach: three screens of the app'),
    publishedAt: DATE,
    updatedAt: DATE,
    media: {
      cover: picture(1200, 800, '#152844', 'Example Coach: three screens of the app'),
      promo: [],
      screenshots: [0, 1, 2].map(shot),
    },
    template: { id: 'support-desk', name: 'Support Desk', tagline: 'Answers customers, hands the hard cases to a person.', coverUrl: null },
    team: {
      count: 7,
      noun: 'coaches',
      lead: 'Head Coach',
      members: [
        { name: 'Training Coach', role: 'Picks the exercises', imageUrl: face('#2F6BF0') },
        { name: 'Head Coach', role: 'Talks with you', imageUrl: face('#E5263F') },
        { name: 'Food Coach', role: 'Plans the meals', imageUrl: face('#A56BE0') },
        { name: 'Safety Coach', role: 'Checks for risks', imageUrl: null },
      ],
    },
  },
  {
    id: 'example-ledger',
    version: '0.3.0',
    name: 'Example Ledger',
    tagline: 'Your receipts, read and filed while you talk to it.',
    description: 'A fictional app with its own site and repository, used by the offline fixtures to show an App with a promo in every ratio.',
    tags: ['finance', 'receipts'],
    language: 'en',
    author: { id: 'jane-doe', name: 'Jane Doe', url: null, avatarUrl: null, bio: null },
    links: { code: 'https://codeberg.example/jane/ledger', page: null, demo: null },
    codeLicense: 'Apache-2.0',
    sdk: 'flutter',
    templateId: null,
    cover: picture(1200, 800, '#2A3B5C', 'Example Ledger'),
    publishedAt: '2026-11-20T09:00:00Z',
    updatedAt: '2026-11-20T09:00:00Z',
    media: {
      cover: picture(1200, 800, '#2A3B5C', 'Example Ledger'),
      promo: (
        [
          ['16:9', 1920, 1080],
          ['1:1', 1080, 1080],
          ['9:16', 1080, 1920],
        ] as const
      ).map(([ratio, width, height]) => ({
        ratio,
        width,
        height,
        durationS: 15,
        posterUrl: picture(width, height, '#2A3B5C', '').imageUrl,
        mp4: null,
        gif: { url: picture(width, height, '#2A3B5C', '').imageUrl, bytes: 2_400_000 },
      })),
      screenshots: [],
    },
    template: null,
    team: null,
  },
]
