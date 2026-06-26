import { Accessibility, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Accessibility className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-primary">AccessPro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Soluções profissionais para acessibilidade, inclusão e conformidade empresarial.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Links rápidos</h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Início</Link></li>
              <li><Link to="/diagnostico" className="text-muted-foreground hover:text-primary transition-colors">Diagnóstico</Link></li>
              <li><Link to="/consultoria" className="text-muted-foreground hover:text-primary transition-colors">Consultoria</Link></li>
              <li><Link to="/treinamentos" className="text-muted-foreground hover:text-primary transition-colors">Treinamentos</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Recursos</h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Artigos e guias</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Legislação</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Boas práticas</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Contato</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:contato@accesspro.com.br" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>contato@accesspro.com.br</span>
                </a>
              </li>
              <li>
                <a href="tel:+5511999999999" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>(11) 99999-9999</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 AccessPro. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
