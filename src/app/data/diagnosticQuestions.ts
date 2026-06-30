import { Monitor, ShieldCheck, Truck, Users } from 'lucide-react';

export interface DiagnosticQuestionCategory {
  category: string;
  icon: typeof ShieldCheck;
  items: string[];
}

export const diagnosticQuestions: DiagnosticQuestionCategory[] = [
  {
    category: 'Acessibilidade física',
    icon: Truck,
    items: [
      'Há rota acessível da entrada até as áreas de atendimento, com largura e desnível adequados?',
      'Os banheiros acessíveis atendem aos critérios da NBR 9050 e estão bem sinalizados?',
      'Existe sinalização visual e tátil em pontos importantes da circulação e atendimento?',
      'As portas, corredores e mobiliário permitem circulação segura com cadeira de rodas?',
      'Há vagas reservadas, sinalizadas e próximas ao acesso principal, com circulação acessível?',
    ],
  },
  {
    category: 'Acessibilidade digital',
    icon: Monitor,
    items: [
      'O site pode ser navegado apenas com teclado, sem bloqueios de foco ou navegação?',
      'Imagens informativas possuem texto alternativo adequado e os ícones têm descrição clara?',
      'As cores e o contraste são suficientes para leitura confortável, incluindo textos e botões?',
      'Formulários possuem rótulos claros, mensagens de erro acessíveis e validação consistente?',
      'Vídeos, áudios e materiais multimídia possuem legendas, transcrição ou alternativa textual?',
    ],
  },
  {
    category: 'Atendimento e comunicação',
    icon: Users,
    items: [
      'A equipe recebeu treinamento em atendimento acessível, inclusão e comunicação respeitosa?',
      'Há canal claro para solicitar apoio, Libras, atendimento prioritário ou formatos alternativos?',
      'Documentos importantes estão disponíveis em formatos acessíveis e legíveis?',
      'A comunicação com clientes evita termos inadequados e segue boas práticas de linguagem inclusiva?',
      'A empresa possui orientação formal sobre atendimento inclusivo e protocolos de acolhimento?',
    ],
  },
  {
    category: 'Conformidade e gestão',
    icon: ShieldCheck,
    items: [
      'Há processo estruturado para contratação de pessoas com deficiência e acompanhamento dos critérios legais?',
      'A empresa acompanha o cumprimento da Lei de Cotas, quando aplicável, com registro e monitoramento?',
      'Gestores e líderes recebem orientação sobre adaptações razoáveis, acessibilidade e responsabilidades?',
      'O ambiente de trabalho e os processos internos são ajustados às necessidades dos colaboradores?',
      'Existem indicadores de inclusão e acessibilidade acompanhados periodicamente com ações de melhoria?',
    ],
  },
];
