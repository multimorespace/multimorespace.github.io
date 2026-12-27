// Only explicitly reviewed articles may be added here. Never import private drafts in Worker code.
export const publishedArticles = [];
export const approvedArticles = publishedArticles.filter(a =>
  a.status === 'published' && Boolean(a.reviewer) &&
  /^\d{4}-\d{2}-\d{2}$/.test(a.published || '') &&
  /^\d{4}-\d{2}-\d{2}$/.test(a.updated || '') &&
  /^[a-z0-9-]+$/.test(a.slug || '') &&
  Array.isArray(a.sections) && a.sections.length >= 3);
