import type { LucideIcon } from 'lucide-react'
import { BriefcaseBusiness, Gift, Handshake, TrendingUp } from 'lucide-react'

export type Accent = 'cyan' | 'orange' | 'purple' | 'lime' | 'pink'

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Discover', href: '#discover' },
  { label: 'Benefits', href: '#benefits' },
]

export interface Feature {
  title: string
  description: string
  icon: LucideIcon
  accent: Accent
}

export const highlights: Feature[] = [
  {
    title: 'Creator Opportunities',
    description: 'Discover promotional opportunities from businesses.',
    icon: BriefcaseBusiness,
    accent: 'cyan',
  },
  {
    title: 'Performance-Based Rewards',
    description: 'Get rewarded according to eligible campaign performance.',
    icon: TrendingUp,
    accent: 'orange',
  },
  {
    title: 'Simple Collaborations',
    description: 'Connect with businesses and participate in campaigns.',
    icon: Handshake,
    accent: 'purple',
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
    accent: 'cyan',
  },
  {
    title: 'Performance-Based Rewards',
    description: 'Your eligible campaign performance helps determine your rewards.',
    icon: TrendingUp,
    accent: 'orange',
  },
  {
    title: 'Free to Join',
    description: 'Register your interest and become part of our upcoming creator community.',
    icon: Gift,
    accent: 'lime',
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
    accent: 'cyan',
    avatar: { skin: '#a86b47', hair: '#1a1210', style: 'curly', shirt: '#ff781a' },
  },
  {
    name: 'Rohan M.',
    handle: 'rohan.moves.sample',
    category: 'Fitness',
    city: 'Bengaluru',
    accent: 'orange',
    avatar: { skin: '#c68a5e', hair: '#0f0f0f', style: 'short', shirt: '#050505' },
  },
  {
    name: 'Meera P.',
    handle: 'meera.styles.sample',
    category: 'Fashion',
    city: 'Chennai',
    accent: 'purple',
    avatar: { skin: '#8d5a3b', hair: '#2b1a12', style: 'bun', shirt: '#dfff35', glasses: true },
  },
  {
    name: 'Arjun N.',
    handle: 'arjun.wanders.sample',
    category: 'Travel',
    city: 'Mumbai',
    accent: 'pink',
    avatar: { skin: '#b97a50', hair: '#151010', style: 'short', shirt: '#19c8e5', glasses: true },
  },
  {
    name: 'Sana Q.',
    handle: 'sana.glow.sample',
    category: 'Beauty',
    city: 'Hyderabad',
    accent: 'lime',
    avatar: { skin: '#d49a72', hair: '#3a1d12', style: 'long', shirt: '#a64cf0' },
  },
  {
    name: 'Kabir D.',
    handle: 'kabir.unboxed.sample',
    category: 'Tech',
    city: 'Pune',
    accent: 'orange',
    avatar: { skin: '#9c6644', hair: '#0f0f0f', style: 'curly', shirt: '#ff5fa2', glasses: true },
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
  cyan: { bg: 'bg-cyan', text: 'text-cyan', border: 'border-cyan', glow: 'shadow-cyan/20' },
  orange: { bg: 'bg-orange', text: 'text-orange', border: 'border-orange', glow: 'shadow-orange/20' },
  purple: { bg: 'bg-purple', text: 'text-purple', border: 'border-purple', glow: 'shadow-purple/20' },
  lime: { bg: 'bg-lime', text: 'text-lime', border: 'border-lime', glow: 'shadow-lime/20' },
  pink: { bg: 'bg-pink', text: 'text-pink', border: 'border-pink', glow: 'shadow-pink/20' },
}
