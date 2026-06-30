import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle, Loader2, Target, Users } from 'lucide-react';
import { Link } from 'react-router';
import { getDashboardMetrics } from '../services/dashboardService';
import type { DashboardMetric } from '../data/dashboardSeed';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../components/ui/chart';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Índice geral de acessibilidade': Target,
  'Ações concluídas': CheckCircle,
  'Incidentes relatados': AlertTriangle,
  'Colaboradores treinados': Users,
};

const chartData = [
  { month: 'Jan', index: 68, actions: 28, incidents: 5 },
  { month: 'Fev', index: 71, actions: 31, incidents: 4 },
  { month: 'Mar', index: 73, actions: 36, incidents: 4 },
  { month: 'Abr', index: 74, actions: 39, incidents: 3 },
  { month: 'Mai', index: 76, actions: 41, incidents: 3 },
  { month: 'Jun', index: 78, actions: 42, incidents: 2 },
];

const chartConfig = {
  index: {
    label: 'Índice de acessibilidade',
    color: 'var(--color-chart-1)',
  },
  actions: {
    label: 'Ações concluídas',
    color: 'var(--color-chart-2)',
  },
  incidents: {
    label: 'Incidentes',
    color: 'var(--color-chart-3)',
  },
};

export function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    getDashboardMetrics()
      .then((data) => {
        if (isMounted) {
          setMetrics(data);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard de Acessibilidade</h1>
          <p className="text-muted-foreground">Acompanhe métricas, evolução e conformidade em um painel executivo.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-muted animate-pulse" />
                  <div className="h-4 w-24 rounded bg-muted animate-pulse" />
                </div>
                <div className="h-8 w-20 rounded bg-muted animate-pulse mb-3" />
                <div className="h-4 w-32 rounded bg-muted animate-pulse" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric) => {
              const Icon = iconMap[metric.title] ?? Target;

              return (
                <div key={metric.id} className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-primary text-sm font-medium">
                      {metric.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold mb-1">{metric.value}</div>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Resumo dos indicadores</h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Atualizando' : 'Atualizado'}
              </div>
            </div>
            <div className="space-y-4">
              {metrics.map((metric) => (
                <div key={`${metric.id}-note`} className="rounded-lg border border-border bg-blue-50/40 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{metric.title}</p>
                      <p className="text-sm text-muted-foreground">{metric.note}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{metric.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Evolução dos indicadores</h2>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorIndex" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="monotone" dataKey="index" stroke="var(--color-chart-1)" fill="url(#colorIndex)" strokeWidth={3} />
                  <Area type="monotone" dataKey="actions" stroke="var(--color-chart-2)" fill="transparent" strokeWidth={2} />
                  <Area type="monotone" dataKey="incidents" stroke="var(--color-chart-3)" fill="transparent" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>

        <div className="mt-6 bg-primary rounded-lg p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold mb-2">Próxima auditoria: a definir</h2>
              <p className="text-blue-50">
                O calendário de auditoria será informado com base no plano de conformidade da sua organização.
              </p>
            </div>
            <Link to="/diagnostico" className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap">
              Atualizar diagnóstico
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
