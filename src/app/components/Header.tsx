import { Link, NavLink } from 'react-router';
import { Accessibility, BookOpen, BriefcaseBusiness, ChevronDown, Home, LayoutDashboard, Menu, Moon, ShieldCheck, Sparkles, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const navItems = [
  { path: '/', label: 'Início', icon: Home },
  { path: '/diagnostico', label: 'Diagnóstico', icon: ShieldCheck },
  { path: '/consultoria', label: 'Consultoria', icon: BriefcaseBusiness },
  { path: '/treinamentos', label: 'Treinamentos', icon: Sparkles },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  {
    label: 'Recursos',
    icon: BookOpen,
    children: [
      { path: '/blog', label: 'Artigos e guias' },
      { path: '/blog?category=Legislação', label: 'Legislação' },
      { path: '/blog?category=Tecnologia', label: 'Tecnologia' },
      { path: '/blog?category=Boas Práticas', label: 'Boas práticas' },
    ],
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourceOpen, setResourceOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const resourceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('accesspro-theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme ?? (prefersDark ? 'dark' : 'light');

    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resourceRef.current && !resourceRef.current.contains(event.target as Node)) {
        setResourceOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResourceOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    window.localStorage.setItem('accesspro-theme', nextTheme);
  };

  return (
    <header className="bg-background/95 border-b border-border sticky top-0 z-40 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" aria-label="AccessPro - página inicial">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Accessibility className="w-6 h-6 text-white" />
            </div>
            <span className="font-semibold text-lg text-primary">AccessPro</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="relative" onMouseLeave={() => setResourceOpen(false)} ref={resourceRef}>
                    <button
                      type="button"
                      onMouseEnter={() => setResourceOpen(true)}
                      onClick={() => setResourceOpen((prev) => !prev)}
                      className="flex items-center gap-1 px-4 py-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground font-medium"
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {resourceOpen && (
                      <div className="absolute top-full left-0 mt-2 w-56 rounded-lg border border-border bg-popover shadow-lg py-2 z-50">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.path}
                            onClick={() => setResourceOpen(false)}
                            className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-md transition-colors font-medium ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background hover:bg-accent"
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-accent"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-1" aria-label="Navegação principal mobile">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="space-y-1">
                    <div className="px-4 py-2 font-medium text-foreground flex items-center gap-2"><item.icon className="w-4 h-4" />{item.label}</div>
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `block px-8 py-2 rounded-md transition-colors ${
                            isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-accent hover:text-accent-foreground'
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}

            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center gap-2 px-4 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
