import portraitImage from '../assets/images/profile/vikas-portrait.jpg';
import originalImage from '../assets/images/profile/vikas-original.jpg';

export const galleryConfig = {
  note: 'Portraits of Vikas Kumar.',
  items: [
    {
      id: 'editorial-portrait',
      type: 'image',
      src: portraitImage,
      alt: 'Vikas Kumar — Editorial portrait',
      title: 'Vikas Kumar',
      caption: 'Independent Trader & Market Analyst',
      featured: true,
    },
    {
      id: 'original-portrait',
      type: 'image',
      src: originalImage,
      alt: 'Vikas Kumar — Candid portrait',
      title: 'Personal Archive',
      caption: 'Banaras Hindu University',
      featured: false,
    },
  ],
};
