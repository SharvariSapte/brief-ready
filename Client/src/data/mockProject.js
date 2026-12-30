// SAMPLE DATA ONLY. Your API should return this same shape.
export const mockProject = {
  id: '1',
  title: 'Website for Sunrise Bakery',
  receivedAt: '2 days ago',
  updatedAt: '5 min ago',
  status: 'review', // 'review' | 'client_review' | 'changes_requested' | 'approved'
  version: 1,
  request: 'I need a modern website for my bakery where people can order. Make it fast and beautiful.',
  summary: {
    confirmed: ['Bakery business', 'modern website'],
    unclear: ['"fast"', '"order" method', 'design style'],
    missing: ['Launch date', 'content details'],
  },
  risk: {
    count: 2,
    text: 'The request mentions “fast” and “beautiful”, which may have different expectations.',
    suggestion: 'Clarify the design style and timeline.',
  },
  overview: 'A modern website for Sunrise Bakery to showcase products and enable orders.',
  mustHaves: ['Product showcase', 'Order system'],
  niceToHaves: ['Blog section', 'Loyalty program'],
  questions: [
    'What does “modern” look like for you? (e.g. minimal, bold, etc.)',
    'How should customers place orders? (WhatsApp, cart, etc.)',
    'What is your expected launch date?',
  ],
  checklist: ['Requirements are clear', 'Timeline is realistic', 'Scope is well defined'],
  clientNotes: '',
}
