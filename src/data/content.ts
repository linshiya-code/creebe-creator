import type { LucideIcon } from 'lucide-react'
import { BriefcaseBusiness, Gift, Handshake, TrendingUp } from 'lucide-react'

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Discover', href: '#discover' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'How it works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
]

export interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

export const highlights: Feature[] = [
  {
    title: 'Creator Opportunities',
    description: 'Discover promotional opportunities from businesses.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Performance-Based Rewards',
    description: 'Get rewarded according to eligible campaign performance.',
    icon: TrendingUp,
  },
  {
    title: 'Simple Collaborations',
    description: 'Connect with businesses and participate in campaigns.',
    icon: Handshake,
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
    title: 'Direct Collaborations',
    description: 'Connect with businesses and explore opportunities to create promotional content.',
    icon: Handshake,
  },
  {
    title: 'Performance-Based Rewards',
    description: 'Your eligible campaign performance helps determine your rewards.',
    icon: TrendingUp,
  },
  {
    title: 'Free to Join',
    description: 'Register your interest and become part of our upcoming creator community.',
    icon: Gift,
  },
]

export interface Step {
  title: string
  description: string
}

export const steps: Step[] = [
  { title: 'Register', description: 'Share your name, city, email and optional Instagram handle.' },
  { title: 'Verify', description: 'Confirm your WhatsApp number with a one-time code.' },
  { title: 'Get notified', description: "We'll let you know the moment the platform launches." },
  { title: 'Create & earn', description: 'Collaborate with businesses and earn rewards based on eligible performance.' },
]

export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'What is Creebe?',
    answer:
      'An upcoming creator marketing platform that connects content creators with businesses for real collaborations.',
  },
  {
    question: 'Is it free to join?',
    answer: 'Yes. Registering your interest for early access is free.',
  },
  {
    question: 'How do rewards work?',
    answer: 'Rewards are based on eligible campaign performance. Details will be shared as the platform launches.',
  },
  {
    question: 'Why do I need to verify WhatsApp?',
    answer: "We use your verified WhatsApp number to notify you when we launch. It's confirmed with a one-time code.",
  },
  {
    question: 'Do I need a large following?',
    answer: 'Tell us about yourself and your Instagram handle (optional). Eligibility for campaigns will be explained at launch.',
  },
]

/** Illustrative sample profiles. Fictional people: not real users of the platform. */
export interface MockCreator {
  name: string
  handle: string
  category: string
  city: string
  /** Optional real photograph. When set it replaces the illustrated portrait. */
  image?: string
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
    avatar: { skin: '#a86b47', hair: '#1a1210', style: 'curly', shirt: '#4a0f1a' },
  },
  {
    name: 'Rohan M.',
    handle: 'rohan.moves.sample',
    category: 'Fitness',
    city: 'Bengaluru',
    avatar: { skin: '#c68a5e', hair: '#0f0f0f', style: 'short', shirt: '#1b1b1f' },
  },
  {
    name: 'Meera P.',
    handle: 'meera.styles.sample',
    category: 'Fashion',
    city: 'Chennai',
    avatar: { skin: '#8d5a3b', hair: '#2b1a12', style: 'bun', shirt: '#8f1025', glasses: true },
  },
  {
    name: 'Arjun N.',
    handle: 'arjun.wanders.sample',
    category: 'Travel',
    city: 'Mumbai',
    avatar: { skin: '#b97a50', hair: '#151010', style: 'short', shirt: '#2a2024', glasses: true },
  },
  {
    name: 'Sana Q.',
    handle: 'sana.glow.sample',
    category: 'Beauty',
    city: 'Hyderabad',
    avatar: { skin: '#d49a72', hair: '#3a1d12', style: 'long', shirt: '#e8dfe0' },
  },
  {
    name: 'Kabir D.',
    handle: 'kabir.unboxed.sample',
    category: 'Tech',
    city: 'Pune',
    avatar: { skin: '#9c6644', hair: '#0f0f0f', style: 'curly', shirt: '#350811', glasses: true },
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
