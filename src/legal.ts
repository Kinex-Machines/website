export const legalPages = {
  '/privacy/': {
    title: 'Privacy',
    description: 'How Kinex Machines handles website visits and information you share by email.',
  },
  '/terms/': {
    title: 'Terms',
    description: 'Terms for using the Kinex Machines informational website.',
  },
  '/imprint/': {
    title: 'Imprint',
    description: 'Company information and contact details for Kinex Machines.',
  },
} as const;

export type LegalPath = keyof typeof legalPages;

export function normalizePath(pathname: string) {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '');
  return path ? `${path}/` : '/';
}

export function isLegalPath(pathname: string): pathname is LegalPath {
  return Object.hasOwn(legalPages, pathname);
}
