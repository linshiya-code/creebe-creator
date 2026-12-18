import type { LucideIcon } from 'lucide-react'
import { Compass, Handshake, PenLine, TrendingUp, Users, Sparkles } from 'lucide-react'

export type Accent = 'brand' | 'warm' | 'crimson' | 'rose' | 'wine'

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Discover', href: '#discover' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'FAQ', href: '#faq' },
]

export interface Feature {
  title: string
  description: string
  icon: LucideIcon
  accent: Accent
}

export const introPoints: Feature[] = [
  {
    title: 'Discover business opportunities',
    description: 'Explore promotional collaborations from businesses looking for creators.',
    icon: Compass,
    accent: 'brand',
  },
  {
    title: 'Create promotional content',
    description: 'Bring your own voice and style to every campaign you choose.',
    icon: PenLine,
    accent: 'warm',
  },
  {
    title: 'Earn performance-based rewards',
    description: 'Rewards depend on eligible campaign performance and campaign rules.',
    icon: TrendingUp,
    accent: 'rose',
  },
]

export const marqueeItems = [
  'Creators × Brands',
  'Real Collabs',
  'Create Content',
  'Get Rewarded',
  'Creator Community',
]

export const benefits: Feature[] = [
  {
    title: 'Business Collaborations',
    description: 'Discover opportunities to work with businesses.',
    icon: Handshake,
    accent: 'brand',
  },
  {
    title: 'Performance-Based Rewards',
    description: 'Earn according to eligible campaign performance.',
    icon: TrendingUp,
    accent: 'warm',
  },
  {
    title: 'Creative Freedom',
    description: 'Create content in your own style.',
    icon: Sparkles,
    accent: 'rose',
  },
  {
    title: 'Simple Participation',
    description: 'Explore campaigns and participate in suitable opportunities.',
    icon: Compass,
    accent: 'crimson',
  },
  {
    title: 'Creator Community',
    description: 'Become part of a growing network of creators.',
    icon: Users,
    accent: 'brand',
  },
]

export interface Step {
  number: string
  title: string
  description: string
}

export const steps: Step[] = [
  { number: '01', title: 'Join', description: 'Register your interest and introduce yourself as a creator.' },
  { number: '02', title: 'Connect', description: 'Explore business opportunities and campaign invitations.' },
  {
    number: '03',
    title: 'Create & Earn',
    description: 'Create eligible promotional content and earn rewards according to campaign rules.',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: 'What is this platform?',
    answer:
      'It is an upcoming creator marketing platform that aims to connect content creators with businesses for promotional collaborations.',
  },
  {
    question: 'Who can join as a creator?',
    answer:
      'Content creators who share their work on social media can register their interest. Specific eligibility may vary by campaign and will be shared at launch.',
  },
  {
    question: 'Is registration free?',
    answer: 'Registering your interest for early access is free.',
  },
  {
    question: 'How do creators earn rewards?',
    answer:
      'Rewards are linked to eligible campaign performance and the rules of each campaign. Rewards and campaign availability are not guaranteed.',
  },
  {
    question: 'Which social media platform is supported initially?',
    answer: 'We expect to start with Instagram. Support for other platforms may follow later.',
  },
  {
    question: 'When will the platform launch?',
    answer:
      "We don't have a public launch date yet. Register your interest and we'll notify you when we launch.",
  },
]

/** Illustrative sample profiles. Fictional people: not real users of the platform. */
export interface MockCreator {
  name: string
  handle: string
  category: string
  city: string
  accent: Accent
  avatar: {
    skin: string
    hair: string
    style: 'curly' | 'bob' | 'short' | 'bun' | 'long'
    shirt: string
    glasses?: boolean
  }
}

export const mockCreators: MockCreator[] = [
  {
    name: 'Aisha R.',
    handle: 'aisha.eats.sample',
    category: 'Food & Cafés',
    city: 'Kochi',
    accent: 'brand',
    avatar: { skin: '#a86b47', hair: '#1a1210', style: 'curly', shirt: '#E51B35' },
  },
  {
    name: 'Rohan M.',
    handle: 'rohan.moves.sample',
    category: 'Fitness',
    city: 'Bengaluru',
    accent: 'warm',
    avatar: { skin: '#c68a5e', hair: '#0f0f0f', style: 'short', shirt: '#080608' },
  },
  {
    name: 'Meera P.',
    handle: 'meera.styles.sample',
    category: 'Fashion',
    city: 'Chennai',
    accent: 'crimson',
    avatar: { skin: '#8d5a3b', hair: '#2b1a12', style: 'bun', shirt: '#E9C9CE', glasses: true },
  },
  {
    name: 'Arjun N.',
    handle: 'arjun.wanders.sample',
    category: 'Travel',
    city: 'Mumbai',
    accent: 'wine',
    avatar: { skin: '#b97a50', hair: '#151010', style: 'short', shirt: '#8F1025', glasses: true },
  },
  {
    name: 'Sana Q.',
    handle: 'sana.glow.sample',
    category: 'Beauty',
    city: 'Hyderabad',
    accent: 'rose',
    avatar: { skin: '#d49a72', hair: '#3a1d12', style: 'long', shirt: '#350811' },
  },
  {
    name: 'Kabir D.',
    handle: 'kabir.unboxed.sample',
    category: 'Tech',
    city: 'Pune',
    accent: 'warm',
    avatar: { skin: '#9c6644', hair: '#0f0f0f', style: 'curly', shirt: '#FF382F', glasses: true },
  },
]

export interface CountryCode {
  code: string
  label: string
}

export const countryCodes: CountryCode[] = [
  { code: '+91', label: 'IN +91' },
  { code: '+971', label: 'AE +971' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
]

/** Tailwind classes per accent, kept in one place so they're statically detectable. */
export const accentClasses: Record<Accent, { bg: string; text: string; border: string; glow: string }> = {
  brand: { bg: 'bg-brand', text: 'text-brand', border: 'border-brand', glow: 'shadow-brand/20' },
  warm: { bg: 'bg-warm', text: 'text-warm', border: 'border-warm', glow: 'shadow-warm/20' },
  crimson: { bg: 'bg-crimson', text: 'text-crimson', border: 'border-crimson', glow: 'shadow-crimson/20' },
  rose: { bg: 'bg-rose', text: 'text-rose', border: 'border-rose', glow: 'shadow-rose/20' },
  wine: { bg: 'bg-wine', text: 'text-wine', border: 'border-wine', glow: 'shadow-wine/20' },
}
