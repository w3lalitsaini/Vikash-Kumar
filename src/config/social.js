export const socialConfig = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@riys_joe_goldberg',
    url: 'https://www.instagram.com/riys_joe_goldberg/',
    enabled: true,
    description: 'Market reflections, chart studies, and daily discipline.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+91 89050 10347',
    url: 'https://wa.me/918905010347',
    enabled: true,
    description: 'Direct message for professional inquiries and connections.',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'vikashkumar53296@gmail.com',
    url: 'mailto:vikashkumar53296@gmail.com',
    enabled: true,
    description: 'Send a direct email for discussions and collaborations.',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '',
    url: '',
    enabled: false,
    description: 'Not configured.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '',
    url: '',
    enabled: false,
    description: 'Not configured.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '',
    url: '',
    enabled: false,
    description: 'Not configured.',
  },
];

export const getEnabledSocials = () =>
  socialConfig.filter((item) => item.enabled && item.url);
