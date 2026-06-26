import { Award, BookOpen, Clock, FileText, ShieldCheck, Users, Video } from 'lucide-react';

const contactEmail = 'contato@accesspro.com.br';

const courses = [
  {
    title: 'Atendimento Acessível e Inclusivo',
    duration: '8 horas',
    format: 'Online ao vivo',
    audience: 'Equipes de atendimento, recepção e relacionamento',
    level: 'Fundamental',
    description: 'Capacitação prática para atender pessoas com deficiência com respeito, autonomia e comunicação clara.',
    topics: ['Comunicação inclusiva', 'Atendimento a diferentes deficiências', 'Condutas recomendadas', 'Simulações práticas'],
    icon: Users,
  },
  {
    title: 'Libras para Atendimento ao Cliente',
    duration: '40 horas',
    format: 'Online com prática guiada',
    audience: 'Atendimento, RH, vendas e suporte',
    level: 'Básico',
    description: 'Introdução à Língua Brasileira de Sinais com foco em situações reais do ambiente corporativo.',
    topics: ['Alfabeto manual', 'Saudações e orientação', 'Vocabulário empresarial', 'Prática de atendimento'],
    icon: Video,
  },
  {
    title: 'Acessibilidade Digital e WCAG',
    duration: '16 horas',
    format: 'Online ao vivo',
    audience: 'Design, tecnologia, produto e marketing',
    level: 'Intermediário',
    description: 'Boas práticas para criar sites, sistemas e conteúdos digitais alinhados às WCAG 2.2 e ao eMAG.',
    topics: ['HTML semântico', 'Contraste e foco visível', 'ARIA quando necessário', 'Testes com teclado e leitores de tela'],
    icon: BookOpen,
  },
  {
    title: 'Gestão Inclusiva para Lideranças',
    duration: '12 horas',
    format: 'Presencial ou online',
    audience: 'Gestores, RH e lideranças de área',
    level: 'Estratégico',
    description: 'Preparação de líderes para contratar, desenvolver e reter profissionais com deficiência.',
    topics: ['Cultura inclusiva', 'Processo seletivo acessível', 'Adaptações razoáveis', 'Indicadores de inclusão'],
    icon: Award,
  },
  {
    title: 'Tecnologias Assistivas no Trabalho',
    duration: '6 horas',
    format: 'Online gravado',
    audience: 'RH, TI, facilities e gestores',
    level: 'Fundamental',
    description: 'Visão prática sobre recursos que ampliam autonomia e produtividade de colaboradores com deficiência.',
    topics: ['Leitores de tela', 'Ampliação e contraste', 'Reconhecimento de voz', 'Dispositivos adaptados'],
    icon: FileText,
  },
  {
    title: 'Legislação, Cotas e Compliance',
    duration: '4 horas',
    format: 'Online gravado',
    audience: 'Jurídico, RH, compliance e diretoria',
    level: 'Executivo',
    description: 'Panorama das principais obrigações brasileiras e como estruturar evidências de conformidade.',
    topics: ['Lei Brasileira de Inclusão', 'Lei de Cotas', 'NBR 9050', 'Plano de ação e documentação'],
    icon: ShieldCheck,
  },
];

function courseMailto(courseTitle: string) {
  const subject = encodeURIComponent(`Interesse no treinamento: ${courseTitle}`);
  const body = encodeURIComponent(
    `Olá, equipe AccessPro.\n\nTenho interesse no treinamento "${courseTitle}".\n\nEmpresa:\nNúmero de participantes:\nFormato preferido:\nMelhor contato:\n`
  );
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

export function Treinamentos() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Treinamentos em Acessibilidade Empresarial</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Programas objetivos para equipes que precisam atender melhor, cumprir normas e manter uma cultura acessível no dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">6</div>
            <p className="text-muted-foreground">programas disponíveis</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">100%</div>
            <p className="text-muted-foreground">conteúdo com foco prático</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">WCAG</div>
            <p className="text-muted-foreground">referências técnicas atuais</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <article key={course.title} className="bg-card border border-border rounded-lg p-6 hover:border-primary hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
                    <p className="text-sm text-muted-foreground">{course.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-primary rounded-full text-sm">{course.level}</span>
                  <span className="px-3 py-1 bg-muted rounded-full text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </span>
                  <span className="px-3 py-1 bg-muted rounded-full text-sm">{course.format}</span>
                </div>

                <p className="text-sm font-medium mb-2">Indicado para: {course.audience}</p>
                <ul className="space-y-1 mb-5">
                  {course.topics.map((topic) => (
                    <li key={topic} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true"></span>
                      {topic}
                    </li>
                  ))}
                </ul>

                <a
                  href={courseMailto(course.title)}
                  className="inline-flex w-full items-center justify-center bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                >
                  Solicitar treinamento
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-12 bg-primary rounded-lg p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Treinamento personalizado para sua empresa</h2>
            <p className="mb-6 text-blue-50">
              Adaptamos carga horária, exemplos e exercícios ao seu setor, porte e nível atual de maturidade em acessibilidade.
            </p>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent('Solicitação de treinamento personalizado AccessPro')}`}
              className="inline-flex bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Solicitar proposta personalizada
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
