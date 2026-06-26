import { useState } from 'react';
import { AlertCircle, CheckCircle, Circle, Download } from 'lucide-react';

const questions = [
  {
    category: 'Acessibilidade física',
    items: [
      'Há rota acessível da entrada até as áreas de atendimento?',
      'Os banheiros possuem adaptações conforme a NBR 9050?',
      'Existe sinalização visual e tátil em pontos importantes?',
      'As portas e corredores permitem circulação com cadeira de rodas?',
      'Há vagas reservadas, sinalizadas e próximas ao acesso principal?',
    ],
  },
  {
    category: 'Acessibilidade digital',
    items: [
      'O site pode ser navegado apenas com teclado?',
      'Imagens informativas possuem texto alternativo adequado?',
      'As cores têm contraste suficiente para leitura confortável?',
      'Formulários possuem rótulos claros e mensagens de erro acessíveis?',
      'Vídeos e materiais multimídia possuem legendas ou transcrição?',
    ],
  },
  {
    category: 'Atendimento e comunicação',
    items: [
      'A equipe recebeu treinamento em atendimento acessível?',
      'Há canal para solicitar apoio, Libras ou formatos alternativos?',
      'Documentos importantes estão disponíveis em formatos acessíveis?',
      'A comunicação com clientes evita termos inadequados ou capacitistas?',
      'A empresa possui orientação formal sobre atendimento inclusivo?',
    ],
  },
  {
    category: 'Recursos humanos',
    items: [
      'Há processo estruturado para contratação de pessoas com deficiência?',
      'A empresa acompanha o cumprimento da Lei de Cotas, quando aplicável?',
      'Gestores recebem orientação sobre adaptações razoáveis?',
      'O ambiente de trabalho é ajustado às necessidades dos colaboradores?',
      'Existem indicadores de inclusão acompanhados periodicamente?',
    ],
  },
];

export function Diagnostico() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (category: string, index: number, value: boolean) => {
    setAnswers({ ...answers, [`${category}-${index}`]: value });
  };

  const totalQuestions = questions.reduce((acc, cat) => acc + cat.items.length, 0);
  const positiveAnswers = Object.values(answers).filter(Boolean).length;
  const answeredQuestions = Object.keys(answers).length;
  const score = Math.round((positiveAnswers / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (score >= 80) return 'Sua empresa demonstra boa maturidade em acessibilidade. Mantenha auditorias periódicas e melhoria contínua.';
    if (score >= 60) return 'Sua empresa possui boas bases, mas ainda há pontos importantes para organizar e documentar.';
    if (score >= 40) return 'Há lacunas relevantes. Priorize treinamento, diagnóstico técnico e plano de adequação.';
    return 'O cenário exige ação imediata. Comece por rotas acessíveis, atendimento, canais digitais e conformidade legal.';
  };

  const downloadReport = () => {
    const lines = [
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
      'Próximos passos recomendados:',
      '- Validar os pontos críticos com uma auditoria técnica.',
      '- Treinar equipes de atendimento, RH, liderança e tecnologia.',
      '- Definir responsáveis, prazos e evidências para cada ação.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diagnostico-accesspro.txt';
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

        {!showResults ? (
          <div className="space-y-8">
            {questions.map((category, catIndex) => (
              <section key={category.category} className="bg-card p-6 rounded-lg border border-border">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-primary font-bold">
                    {catIndex + 1}
                  </span>
                  {category.category}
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

            <div className="flex justify-center pt-4">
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
              <button
                type="button"
                onClick={downloadReport}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
              >
                <Download className="w-5 h-5" />
                Baixar relatório
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
