import portraitImage from '../assets/images/profile/vikas-portrait.jpg';
import originalImage from '../assets/images/profile/vikas-original.jpg';

export const galleryConfig = {
  note: 'Featuring Vikas Kumar’s supplied portrait alongside dedicated visual slots for workspace and setup photography.',
  items: [
    {
      id: 'editorial-portrait',
      type: 'image',
      src: portraitImage,
      alt: 'Vikas Kumar — Edited editorial portrait',
      title: 'Independent Profile',
      caption: 'Vikas Kumar · Independent Trader & Market Analyst',
      tag: 'Supplied Portrait (Edited)',
      featured: true,
    },
    {
      id: 'original-portrait',
      type: 'image',
      src: originalImage,
      alt: 'Vikas Kumar — Original supplied photograph',
      title: 'Personal Archive',
      caption: 'Original photograph provided by Vikas Kumar',
      tag: 'Original Photo',
      featured: false,
    },
    {
      id: 'workspace-slot',
      type: 'placeholder',
      title: 'Trading Workstation',
      caption: 'Replaceable slot for multi-monitor desk & chart environment photography',
      tag: 'Workspace Slot · Ready for Photo',
      specs: 'Intraday & Swing Charting Setup',
    },
    {
      id: 'journal-slot',
      type: 'placeholder',
      title: 'Analysis & Review Desk',
      caption: 'Replaceable slot for pre-market preparation & trading journal notes',
      tag: 'Environment Slot · Ready for Photo',
      specs: 'Angel One Execution · Post-Session Audit',
    },
  ],
};
