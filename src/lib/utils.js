export const cn = (...c) => c.filter(Boolean).join(' ');
export const formatPrice = (n) => '৳' + Number(n || 0).toLocaleString('en-BD');
export const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
