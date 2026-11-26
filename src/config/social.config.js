/**
 * SOCIAL LINKS - the only place social URLs are defined.
 * Every component (navbar menu, footer, contact page) reads from this list.
 *
 * - Replace each "TODO" with the real URL.
 * - A link whose url is still "TODO..." or empty is hidden automatically.
 * - Set show: false to hide a platform even if it has a URL.
 * - Order here = order on the site.
 */
export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/fawad-cs',
    show: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/fawad-khan-9ab71544a/',
    show: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/fawadalii12/',
    show: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'TODO: https://www.facebook.com/your-profile',
    show: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    // Format: https://wa.me/<country code + number, digits only>, e.g. https://wa.me/923001234567
    url: 'https://wa.me/923284779126',
    show: true,
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:fawadk.shalmani@gmail.com',
    show: true,
  },
];