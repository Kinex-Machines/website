const pages = [
  { path: '/privacy/', label: 'Privacy' },
  { path: '/terms/', label: 'Terms' },
  { path: '/imprint/', label: 'Imprint' },
];

export function LegalFooter({ pathname = '/' }: { pathname?: string }) {
  return (
    <footer className="intro-footer">
      <span>Kinex Machines</span>
      <nav aria-label="Legal information">
        {pages.map(({ path, label }) => (
          <a key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
