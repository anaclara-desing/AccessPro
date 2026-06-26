import { ArrowRight, Award, CheckCircle, Target, Users } from 'lucide-react';
import { Link } from 'react-router';

const reasons = [
  {
    icon: Users,
    title: 'Atendimento para mais pessoas',
    text: 'Acessibilidade amplia o alcance da empresa e melhora a experiência de clientes, colaboradores e visitantes.',
  },
  {
    icon: Target,
    title: 'Conformidade com normas',
    text: 'Ajudamos a mapear requisitos da LBI, da Lei de Cotas, da NBR 9050 e das diretrizes WCAG para canais digitais.',
  },
  {
    icon: Award,
    title: 'Reputação e governança',
    text: 'Empresas acessíveis demonstram responsabilidade social, fortalecem indicadores ESG e reduzem riscos operacionais.',
  },
];

const solutions = [
  {
    to: '/diagnostico',
    title: 'Diagnóstico Empresarial',
    text: 'Avalie acessibilidade física, digital, atendimento e RH com recomendações prioritárias.',
    action: 'Iniciar diagnóstico',
  },
  {
    to: '/consultoria',
    title: 'Consultoria Virtual',
    text: 'Receba orientação inicial sobre normas, custos, implantação e próximos passos.',
    action: 'Acessar consultoria',
  },
  {
    to: '/treinamentos',
    title: 'Treinamentos Corporativos',
    text: 'Capacite equipes em atendimento acessível, Libras, WCAG, tecnologias assistivas e compliance.',
    action: 'Ver treinamentos',
  },
  {
    to: '/dashboard',
    title: 'Dashboard de Métricas',
    text: 'Acompanhe indicadores de evolução, conformidade e treinamentos concluídos.',
    action: 'Ver dashboard',
  },
  {
    to: '/blog',
    title: 'Artigos e Guias',
    text: 'Consulte conteúdos sobre legislação, boas práticas, tecnologia e inclusão.',
    action: 'Explorar recursos',
  },
];

export function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Acessibilidade profissional para empresas
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-50">
              Diagnóstico, consultoria e treinamentos para tornar sua operação mais inclusiva, acessível e preparada para auditorias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/diagnostico"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Fazer diagnóstico
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/treinamentos"
                className="inline-flex items-center justify-center gap-2 bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-950 transition-colors border border-blue-200"
              >
                Conhecer treinamentos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que investir em acessibilidade?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Acessibilidade não é apenas obrigação legal. É qualidade de serviço, segurança, reputação e inclusão real.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <article key={reason.title} className="bg-card p-6 rounded-lg border border-border">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Soluções AccessPro</h2>
            <p className="text-lg text-muted-foreground">
              Um fluxo simples para diagnosticar, planejar, treinar e acompanhar melhorias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution) => (
              <Link key={solution.to} to={solution.to} className="group bg-card p-6 rounded-lg border border-border hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground mb-4">{solution.text}</p>
                <div className="flex items-center gap-2 text-primary font-medium">
                  {solution.action}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}

            <div className="bg-primary p-6 rounded-lg text-white">
              <h3 className="text-xl font-semibold mb-3">Acessibilidade sempre ativa</h3>
              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Alto contraste</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Ajuste de tamanho da fonte</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Leitura por voz</span>
                </li>
              </ul>
              <p className="text-sm text-blue-50">
                O painel de acessibilidade permanece disponível no canto inferior direito.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
