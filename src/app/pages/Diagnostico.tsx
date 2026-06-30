import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, Circle, ChevronDown, Download } from 'lucide-react';
import { diagnosticQuestions } from '../data/diagnosticQuestions';

const questions = diagnosticQuestions;

export function Diagnostico() {
  const [answers, setAnswers] = useState<Record<string, boolean>>(() => {
    const stored = localStorage.getItem('accesspro-diagnostic-answers');
    return stored ? JSON.parse(stored) : {};
  });
  const [showResults, setShowResults] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);

  useEffect(() => {
    localStorage.setItem('accesspro-diagnostic-answers', JSON.stringify(answers));
  }, [answers]);

  const handleAnswer = (category: string, index: number, value: boolean) => {
    setAnswers({ ...answers, [`${category}-${index}`]: value });
  };

  const totalQuestions = questions.reduce((acc, cat) => acc + cat.items.length, 0);
  const positiveAnswers = Object.values(answers).filter(Boolean).length;
  const answeredQuestions = Object.keys(answers).length;
  const score = Math.round((positiveAnswers / totalQuestions) * 100);
  const progress = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;

  const getScoreMessage = () => {
    if (score >= 80) return 'Sua empresa demonstra boa maturidade em acessibilidade. Mantenha auditorias periódicas e melhoria contínua.';
    if (score >= 60) return 'Sua empresa possui boas bases, mas ainda há pontos importantes para organizar e documentar.';
    if (score >= 40) return 'Há lacunas relevantes. Priorize treinamento, diagnóstico técnico e plano de adequação.';
    return 'O cenário exige ação imediata. Comece por rotas acessíveis, atendimento, canais digitais e conformidade legal.';
  };

  const clearAnswers = () => {
    setAnswers({});
    setShowResults(false);
  };

  const getReportLines = () => [
    'Relatório de Diagnóstico de Acessibilidade - AccessPro',
    '',
    `Pontuação geral: ${score}%`,
    `Perguntas respondidas: ${answeredQuestions}/${totalQuestions}`,
    '',
    getScoreMessage(),
    '',
    'Respostas:',
    ...questions.flatMap((category) => [
      '',
      category.category,
      ...category.items.map((item, index) => {
        const value = answers[`${category.category}-${index}`];
        const status = value === undefined ? 'Não respondido' : value ? 'Sim' : 'Não';
        return `- ${item} ${status}`;
      }),
    ]),
    '',
    'Recomendações com base em referências aplicáveis:',
    '- Verificar conformidade com a NBR 9050 para acessibilidade física e a Lei Brasileira de Inclusão.',
    '- Revisar critérios de acessibilidade digital com base nas diretrizes WCAG e práticas de usabilidade.',
    '- Avaliar os processos de atendimento e RH para garantir acessibilidade, adaptação razoável e formação contínua.',
    '- Definir responsáveis, prazos e evidências para cada ação.',
  ];

  const downloadReport = (format: 'txt' | 'csv' | 'doc' = 'txt') => {
    const reportLines = getReportLines();

    let content = '';
    let fileName = 'diagnostico-accesspro';
    let mimeType = 'text/plain;charset=utf-8';

    if (format === 'csv') {
      const csvRows = [
        ['Categoria', 'Pergunta', 'Resposta'],
        ...questions.flatMap((category) =>
          category.items.map((item, index) => {
            const value = answers[`${category.category}-${index}`];
            const status = value === undefined ? 'Não respondido' : value ? 'Sim' : 'Não';
            return [category.category, item, status];
          }),
        ),
      ];

      content = csvRows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
      fileName += '.csv';
      mimeType = 'text/csv;charset=utf-8';
    } else if (format === 'doc') {
      content = reportLines.join('\r\n');
      fileName += '.doc';
      mimeType = 'application/msword;charset=utf-8';
    } else {
      content = reportLines.join('\n');
      fileName += '.txt';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Diagnóstico de Acessibilidade</h1>
          <p className="text-lg text-muted-foreground">
            Avalie pontos essenciais da sua empresa e gere um relatório inicial com recomendações.
          </p>
        </div>

        <section className="mb-8 rounded-xl border border-border bg-blue-50/60 p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold">Referências e base do diagnóstico</h2>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {answeredQuestions}/{totalQuestions} respondidas
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Este checklist é um ponto de partida para organização interna e não substitui auditoria técnica formal.
          </p>
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground mb-2">
              <span>Progresso</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/70">
              <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-white p-3 border border-border">
              <span className="font-medium text-primary block mb-1">NBR 9050</span>
              <span className="text-muted-foreground">Acessibilidade em ambientes físicos e edifícios.</span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-border">
              <span className="font-medium text-primary block mb-1">WCAG</span>
              <span className="text-muted-foreground">Diretrizes para acessibilidade digital e conteúdo web.</span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-border">
              <span className="font-medium text-primary block mb-1">Lei Brasileira de Inclusão</span>
              <span className="text-muted-foreground">Garantia de acesso, participação e inclusão em serviços e ambientes.</span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-border">
              <span className="font-medium text-primary block mb-1">Lei de Cotas</span>
              <span className="text-muted-foreground">Requisitos relacionados à contratação de pessoas com deficiência, quando aplicável.</span>
            </div>
          </div>
        </section>

        {!showResults ? (
          <div className="space-y-8">
            {questions.map((category, catIndex) => (
              <section key={category.category} className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition-all duration-300">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-primary font-bold shadow-sm">
                    {catIndex + 1}
                  </span>
                  <span className="flex items-center gap-2">
                    <category.icon className="w-5 h-5 text-primary" />
                    {category.category}
                  </span>
                </h2>
                <div className="space-y-4">
                  {category.items.map((question, qIndex) => (
                    <div key={question} className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50/60 transition-colors">
                      <span className="text-muted-foreground mt-1">{qIndex + 1}.</span>
                      <div className="flex-1">
                        <p className="mb-3">{question}</p>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => handleAnswer(category.category, qIndex, true)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                              answers[`${category.category}-${qIndex}`] === true
                                ? 'bg-primary border-primary text-primary-foreground'
                                : 'border-border hover:bg-blue-50'
                            }`}
                            aria-pressed={answers[`${category.category}-${qIndex}`] === true}
                          >
                            {answers[`${category.category}-${qIndex}`] === true ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                            Sim
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAnswer(category.category, qIndex, false)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                              answers[`${category.category}-${qIndex}`] === false
                                ? 'bg-blue-50 border-primary text-primary'
                                : 'border-border hover:bg-blue-50'
                            }`}
                            aria-pressed={answers[`${category.category}-${qIndex}`] === false}
                          >
                            {answers[`${category.category}-${qIndex}`] === false ? <AlertCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                            Não
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={clearAnswers}
                className="px-6 py-3 rounded-lg border border-border font-semibold hover:bg-blue-50 transition-colors"
              >
                Limpar respostas
              </button>
              <button
                type="button"
                onClick={() => setShowResults(true)}
                disabled={answeredQuestions === 0}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Ver resultado do diagnóstico
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <section className="bg-blue-50 border-2 border-blue-200 rounded-lg p-8 text-center">
              <div className="text-6xl font-bold mb-2 text-primary">{score}%</div>
              <p className="text-xl text-muted-foreground mb-4">Índice inicial de acessibilidade</p>
              <p className="text-lg font-semibold text-primary">{getScoreMessage()}</p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Recomendações prioritárias</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                  <span>Realizar auditoria técnica de acessibilidade física e digital.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                  <span>Treinar equipes de atendimento, RH, liderança e tecnologia.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                  <span>Definir plano de ação com responsáveis, prazos e evidências.</span>
                </li>
              </ul>
            </section>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => setShowResults(false)}
                className="flex-1 bg-muted text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Refazer diagnóstico
              </button>
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => setShowDownloadOptions((prev) => !prev)}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                  aria-haspopup="menu"
                  aria-expanded={showDownloadOptions}
                >
                  <Download className="w-5 h-5" />
                  Baixar relatório
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showDownloadOptions && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-card shadow-lg z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setShowDownloadOptions(false);
                        downloadReport('csv');
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-sm hover:bg-accent"
                    >
                      <span>Excel</span>
                      <span className="text-muted-foreground">.csv</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowDownloadOptions(false);
                        downloadReport('doc');
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-sm hover:bg-accent"
                    >
                      <span>Word</span>
                      <span className="text-muted-foreground">.doc</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
