/**
 * Testimonials Configuration
 * Set `enabled: false` to hide the section completely until genuine testimonials are supplied.
 * When `enabled: true`, entries marked `isPlaceholder: true` are clearly labeled as placeholders.
 */
export const testimonialsConfig = {
  enabled: false,
  isPlaceholderMode: true,
  placeholderNotice:
    'Placeholder slots reserved for genuine peer or colleague feedback. No fabricated endorsements are published.',
  items: [
    {
      id: 'placeholder-1',
      isPlaceholder: true,
      label: 'Placeholder Entry 01 — Pending Verification',
      quote:
        'Reserved for a genuine reflection from a market peer or collaborator on Vikas Kumar’s analytical process and discipline.',
      author: 'Awaiting Genuine Submission',
      role: 'Peer / Market Participant',
    },
    {
      id: 'placeholder-2',
      isPlaceholder: true,
      label: 'Placeholder Entry 02 — Pending Verification',
      quote:
        'Reserved for verified feedback regarding market discussions, chart reviews, and collaborative learning.',
      author: 'Awaiting Genuine Submission',
      role: 'Trading Community Connection',
    },
    {
      id: 'placeholder-3',
      isPlaceholder: true,
      label: 'Placeholder Entry 03 — Pending Verification',
      quote:
        'Reserved for an authentic testimonial once provided and confirmed by the client.',
      author: 'Awaiting Genuine Submission',
      role: 'Professional Contact',
    },
  ],
};
