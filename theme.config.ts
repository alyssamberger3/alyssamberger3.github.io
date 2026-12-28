import { defineThemeConfig } from '@utils/defineThemeConfig'
import previewImage from '@assets/img/social-preview-image.png'

// The site uses a single accent color
const accent = '#70307e'

export default defineThemeConfig({
  name: 'Alyssa Berger',
  id: 'accessible-astro-starter',
  seo: {
    title: 'Alyssa Berger | UX Accessibility Designer',
    description:
      'Portfolio of Alyssa Berger, a UX accessibility designer and researcher and Section 508 Trusted Tester.',
    author: 'Alyssa Berger',
    image: previewImage, // Can also be a string e.g. '/social-preview-image.png',
  },
  colors: {
    primary: accent,
    secondary: accent,
    neutral: '#b9bec4',
    outline: '#ff4500',
  },
  navigation: {
    darkmode: true,
    items: [
      {
        type: 'link',
        label: 'Home',
        href: '/',
      },
      {
        type: 'link',
        label: 'Experience',
        href: '/#experience',
      },
      {
        type: 'link',
        label: 'Projects',
        href: '/#projects',
      },
      {
        type: 'link',
        label: 'Publications',
        href: '/#publications',
      },
      {
        type: 'link',
        label: 'Download resume PDF, opens in new tab',
        href: '/files/alyssa-berger-resume.pdf',
        icon: 'lucide:file-down',
        external: true,
      },
    ],
  },
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/incluud/',
      icon: 'lucide:github',
    },
    {
      label: 'Bluesky',
      href: 'https://bsky.app/profile/incluud.dev',
      icon: 'lucide:bot-message-square',
    },
    {
      label: 'Open Collective',
      href: 'https://opencollective.com/incluud',
      icon: 'lucide:hand-heart',
    },
  ],
  analytics: {
    goatcounter: 'alyssabergerorg',
  },
})
