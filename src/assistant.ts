import { faqs } from './answers'

export type Reply = { text: string; next: string[]; handoff?: boolean }

const start = ['See products', 'Pricing', 'How long?', 'Talk to a person']

const topics: (Reply & { words: string[] })[] = [
  { words: ['price', 'prices', 'pricing', 'cost', 'costs', 'much', 'budget', 'quote', 'cheap', 'fee', 'rs', 'lkr', 'keeyada', 'kiyada'], text: faqs[0].a, next: ['What do you build?', 'How long?', 'Talk to a person'], handoff: true },
  { words: ['long', 'time', 'days', 'weeks', 'when', 'deadline', 'fast', 'quick'], text: faqs[1].a, next: ['Pricing', 'Talk to a person'] },
  { words: ['gym', 'fitness', 'member', 'members', 'trainer'], text: 'Our gym system handles members, fees and check-ins from one desk. You can try it in the Products section.', next: ['Pricing', 'Can you customise it?', 'Talk to a person'] },
  { words: ['lms', 'learning', 'course', 'courses', 'class', 'classes', 'tuition', 'teach', 'teacher', 'lessons', 'school'], text: 'Our learning platform covers lessons, quizzes and student progress, under your own name.', next: ['Pricing', 'What is Paadam?', 'Talk to a person'] },
  { words: ['paadam', 'padam', 'student', 'students', 'study', 'tracker', 'subscription'], text: 'Paadam is our study tracker for O/L and A/L students. It plans the week, times study sessions and shows progress. It works by subscription.', next: ['How do I join Paadam?', 'See products'] },
  { words: ['join', 'subscribe'], text: 'Message us on WhatsApp and we will help you get access.', next: ['Pricing', 'See products'], handoff: true },
  { words: ['portfolio', 'cv', 'personal'], text: 'We design personal portfolios that look like you, on your own domain.', next: ['Pricing', 'How long?'] },
  { words: ['store', 'shop', 'ecommerce', 'sell', 'orders'], text: 'We build online stores with products, orders and stock in one place.', next: ['Pricing', 'How long?', 'Talk to a person'] },
  { words: ['customise', 'customize', 'custom', 'change', 'changes'], text: faqs[2].a, next: ['Pricing', 'Talk to a person'] },
  { words: ['support', 'after', 'maintenance', 'hosting', 'domain', 'fix', 'fixes'], text: faqs[4].a, next: ['Pricing', 'Talk to a person'] },
  { words: ['phone', 'mobile', 'responsive', 'phones'], text: faqs[3].a, next: ['See products', 'Pricing'] },
  { words: ['product', 'products', 'demo', 'build', 'services', 'service', 'website', 'websites', 'site', 'system', 'systems', 'software', 'app'], text: 'We build websites, gym systems, learning platforms, online stores and portfolios. Which one is closest?', next: ['Gym system', 'Learning platform', 'Online store', 'Portfolio'] },
  { words: ['person', 'human', 'call', 'contact', 'whatsapp', 'number', 'talk', 'agent'], text: 'Sure. Tap below to open WhatsApp and talk to our team.', next: ['Pricing', 'See products'], handoff: true },
  { words: ['hi', 'hello', 'hey', 'ayubowan', 'morning', 'evening'], text: 'Hello! What would you like to build?', next: start },
  { words: ['thanks', 'thank', 'ok', 'okay', 'great', 'bye'], text: 'Happy to help. Message us on WhatsApp any time.', next: start, handoff: true },
]

export const greeting: Reply = {
  text: 'Hi, I am the Zentalogic assistant. I give quick automatic answers, and our team is one tap away on WhatsApp.',
  next: start,
}

export function answer(input: string): Reply {
  const words = input.toLowerCase().replace(/e-commerce/g, 'ecommerce').match(/[a-z]+/g) ?? []
  let best: Reply | null = null
  let top = 0
  for (const topic of topics) {
    const score = words.filter((word) => topic.words.includes(word)).length
    if (score > top) {
      top = score
      best = topic
    }
  }
  return best ?? { text: 'I am not sure about that one. Our team can answer it on WhatsApp.', next: start, handoff: true }
}
