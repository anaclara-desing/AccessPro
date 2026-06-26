import { AlertTriangle, CheckCircle, Target, TrendingDown, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const monthlyData = [
  { month: 'Jan', score: 45, incidents: 12 },
  { month: 'Fev', score: 52, incidents: 10 },
  { month: 'Mar', score: 58, incidents: 8 },
  { month: 'Abr', score: 64, incidents: 6 },
  { month: 'Mai', score: 72, incidents: 4 },
  { month: 'Jun', score: 78, incidents: 3 },
];

const categoryData = [
  { category: 'Física', score: 85 },
  { category: 'Digital', score: 72 },
  { category: 'Atendimento', score: 68 },
  { category: 'RH', score: 90 },
];

const complianceData = [
  { name: 'Conforme', value: 75, color: '#1e3a8a' },
  { name: 'Em andamento', value: 18, color: '#60a5fa' },
  { name: 'Pendente', value: 7, color: '#bfdbfe' },
];

const trainingData = [
  { name: 'Libras para Atendimento', completed: 24, total: 30 },
  { name: 'Atendimento Acessível', completed: 45, total: 50 },
  { name: 'Acessibilidade Digital e WCAG', completed: 12, total: 15 },
  { name: 'Gestão Inclusiva', completed: 8, total: 10 },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard de Acessibilidade</h1>
          <p className="text-muted-foreground">Acompanhe métricas, evolução e conformidade em um painel executivo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-primary text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +12%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">78%</div>
            <p className="text-sm text-muted-foreground">Índice geral de acessibilidade</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-primary text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +8%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">89</div>
            <p className="text-sm text-muted-foreground">Ações concluídas</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-primary text-sm font-medium">
                <TrendingDown className="w-4 h-4" />
                -65%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">3</div>
            <p className="text-sm text-muted-foreground">Incidentes no mês</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-primary text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +24
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">89</div>
            <p className="text-sm text-muted-foreground">Colaboradores treinados</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Evolução do índice de acessibilidade</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis dataKey="month" stroke="#1e3a8a" />
                <YAxis stroke="#1e3a8a" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="score" stroke="#1e3a8a" strokeWidth={2} name="Índice (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Pontuação por categoria</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis dataKey="category" stroke="#1e3a8a" />
                <YAxis stroke="#1e3a8a" />
                <Tooltip />
                <Bar dataKey="score" fill="#2563eb" name="Pontuação (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Status de conformidade</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={complianceData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {complianceData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-4">
              {complianceData.map((item) => (
                <div key={item.name} className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} aria-hidden="true"></div>
                    <span className="text-2xl font-bold">{item.value}%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Progresso dos treinamentos</h2>
            <div className="space-y-4">
              {trainingData.map((training) => (
                <div key={training.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{training.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {training.completed}/{training.total}
                    </span>
                  </div>
                  <div className="w-full bg-blue-50 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${(training.completed / training.total) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Taxa de conclusão geral</p>
              <p className="text-2xl font-bold text-primary">
                {Math.round(
                  (trainingData.reduce((acc, t) => acc + t.completed, 0) /
                    trainingData.reduce((acc, t) => acc + t.total, 0)) *
                    100
                )}
                %
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-primary rounded-lg p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold mb-2">Próxima auditoria: 15/06/2026</h2>
              <p className="text-blue-50">
                Continue implementando melhorias para alcançar a meta de 85% até a próxima avaliação.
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
