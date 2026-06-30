export interface DashboardMetric {
  id: string;
  title: string;
  value: string;
  change: string;
  note: string;
}

export const dashboardSeed: DashboardMetric[] = [
  {
    id: 'accessibility-index',
    title: 'Índice geral de acessibilidade',
    value: '78%',
    change: '+6% vs. último trimestre',
    note: 'Resultado consolidado a partir dos diagnósticos e ações concluídas.',
  },
  {
    id: 'completed-actions',
    title: 'Ações concluídas',
    value: '42',
    change: '+9 esta semana',
    note: 'Ações de adequação física, digital e treinamento em andamento.',
  },
  {
    id: 'incidents',
    title: 'Incidentes relatados',
    value: '3',
    change: '-2 em relação ao mês anterior',
    note: 'Ocorrências com impacto em acessibilidade ou atendimento.',
  },
  {
    id: 'trained-team',
    title: 'Colaboradores treinados',
    value: '86',
    change: '+14 no último ciclo',
    note: 'Equipe de atendimento, RH e operações com capacitação concluída.',
  },
];
