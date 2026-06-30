import { Link, useLocation } from 'react-router';

const labels: Record<string, string> = {
  diagnostico: 'Diagnóstico',
  consultoria: 'Consultoria',
  treinamentos: 'Treinamentos',
  dashboard: 'Dashboard',
  blog: 'Recursos',
};

function formatSegment(segment: string) {
  if (segment in labels) {
    return labels[segment];
  }

  return segment
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function PageBreadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  const items = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join('/')}`;
    return {
      label: formatSegment(segment),
      path,
    };
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-6 page-transition">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <li>
          <Link to="/" className="hover:text-primary transition-colors">
            Início
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-2">
            <span className="text-border">/</span>
            {index === items.length - 1 ? (
              <span className="text-foreground font-medium">{item.label}</span>
            ) : (
              <Link to={item.path} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
