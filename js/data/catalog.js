/**
 * IQRA Free Digital Library — Complete Catalog (100% Free, Zero Paywalls)
 */
export const CATEGORIES = [
  { id: 'all', label: 'All Books', icon: 'grid' },
  { id: 'spirituality', label: 'Spirituality', icon: 'moon' },
  { id: 'novel', label: 'Novels', icon: 'feather' }
];

export const BOOKS = [
  {
    id: 'khwaab',
    title: 'Khwaab ki Tabeer',
    author: 'Classical Anthology',
    category: 'spirituality',
    cover: 'images/covers/khwaab.jpg',
    rating: 4.9,
    pages: 142,
    readTime: '35 min',
    language: 'English / Urdu',
    year: 2026,
    featured: true,
    tags: ['Dreams', 'Reflection', 'Wisdom'],
    description:
      'A serene guide to classical dream interpretation, symbolic reflection, and spiritual stillness. Explore how timeless scholars categorized visions, fleeting thoughts, and meaningful dreams with humility and clarity.',
    downloadUrl: 'books/khwaab.pdf',
    downloadLabel: 'Download PDF',
    chapters: []
  },
  {
    id: 'ai2',
    title: 'Adhura Ishq',
    author: 'Shaik Jahash Ahmed',
    category: 'novel',
    cover: 'images/covers/adhura-ishq.jpg',
    rating: 4.8,
    pages: 164,
    readTime: '32 min',
    language: 'English / Hinglish',
    year: 2025,
    featured: true,
    tags: ['Romance', 'Drama', 'Modern Fiction'],
    description:
      'An intimate contemporary novel about unspoken letters, monsoon evenings, and the bittersweet grace of feelings that linger long after two paths gently part.',
    downloadUrl: 'books/ai2.pdf',
    downloadLabel: 'Download PDF',
    chapters: []
  },
  {
    id: 'pd2',
    title: 'Pichla Darwaza',
    author: 'Ahmed',
    category: 'novel',
    cover: 'images/covers/pichla-darwaza.jpg',
    rating: 4.6,
    pages: 138,
    readTime: '28 min',
    language: 'English / Hinglish',
    year: 2025,
    featured: true,
    tags: ['Mystery', 'Old Town', 'Suspense'],
    description:
      'Behind the ancestral lane stood a weathered arched door nobody dared unlock after dusk. When a lantern glows beneath its frame, secrets preserved for thirty years step back into the courtyard.',
    downloadUrl: 'books/PD2.pdf',
    downloadLabel: 'Download PDF',
    chapters: []
  },
  {
    id: 'cousin-love',
    title: 'Cousin Love',
    author: 'Ahmed',
    category: 'novel',
    cover: 'images/covers/cousin-love.png',
    rating: 4.9,
    pages: 196,
    readTime: '42 min',
    language: 'English',
    year: 2026,
    featured: true,
    tags: ['Love', 'Novel'],
    description:
      'Cousin Love, a love story to download and keep.',
    downloadUrl: 'books/CL2.PDF',
    downloadLabel: 'Download PDF',
    chapters: []
  }
];

export function getBookById(id) {
  return BOOKS.find(b => b.id === id) || BOOKS[0] || null;
}

export function getFeaturedBooks() {
  return BOOKS.filter(b => b.featured);
}

export function getRelatedBooks(book, limit = 4) {
  return BOOKS.filter(b => b.id !== book.id)
    .sort((a, b) => (b.category === book.category ? 1 : 0) - (a.category === book.category ? 1 : 0) || b.rating - a.rating)
    .slice(0, limit);
}

export function filterBooks({ query = '', category = 'all', sort = 'featured' } = {}) {
  const q = query.trim().toLowerCase();
  const filtered = BOOKS.filter(book => {
    const matchCategory = category === 'all' || book.category === category;
    const matchQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q) ||
      book.description.toLowerCase().includes(q) ||
      (book.tags || []).some(t => t.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });

  return filtered.sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'title') return a.title.localeCompare(b.title);
    if (sort === 'pages') return b.pages - a.pages;
    if (sort === 'newest') return b.year - a.year || b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating;
  });
}

export function countByCategory(catId) {
  if (catId === 'all') return BOOKS.length;
  return BOOKS.filter(b => b.category === catId).length;
}