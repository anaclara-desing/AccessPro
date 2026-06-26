import { useState } from 'react';
import { Send, Bot, User, Lightbulb, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const suggestedTopics = [
  'Como adequar meu site às normas WCAG?',
  'Quais adaptações físicas são obrigatórias?',
  'Como treinar minha equipe em Libras?',
  'Qual o custo médio de implementação?',
  'Como cumprir a Lei de Cotas?',
];

const mockResponses: Record<string, string> = {
  default: 'Para começar, recomendo um diagnóstico inicial, definição de prioridades e plano de ação com responsáveis e prazos. Posso orientar sobre acessibilidade digital, física, comunicação, treinamentos ou RH.',
  wcag: 'Para adequar um site às WCAG, priorize navegação por teclado, foco visível, textos alternativos, contraste adequado, formulários com rótulos, mensagens de erro claras e compatibilidade com leitores de tela.',
  fisica: 'Em acessibilidade física, verifique rotas acessíveis, rampas, portas e circulação, banheiros adaptados, sinalização visual e tátil, balcões de atendimento e vagas reservadas conforme a NBR 9050.',
  libras: 'Para treinar a equipe em Libras, comece com vocabulário de atendimento, frases frequentes, prática supervisionada e orientação sobre quando acionar intérpretes ou canais alternativos.',
  custo: 'O custo depende do porte da empresa, estado atual e escopo. Uma boa prática é separar ações imediatas, melhorias de médio prazo e adaptações estruturais, sempre com orçamento e evidências documentadas.',
  cotas: 'A Lei de Cotas exige percentuais de contratação de pessoas com deficiência para empresas com 100 ou mais empregados. Além de contratar, é essencial garantir acessibilidade, adaptação razoável e retenção.',
};

export function Consultoria() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Olá! Sou o consultor virtual da AccessPro. Posso ajudar com legislação, diagnóstico, treinamentos, acessibilidade digital, adaptações físicas e plano de ação.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const currentInput = input;
    setMessages((prev) => [...prev, { role: 'user', content: currentInput }]);

    setTimeout(() => {
      const lowerInput = currentInput.toLowerCase();
      let response = mockResponses.default;

      if (lowerInput.includes('wcag') || lowerInput.includes('site') || lowerInput.includes('digital')) response = mockResponses.wcag;
      if (lowerInput.includes('física') || lowerInput.includes('rampa') || lowerInput.includes('banheiro')) response = mockResponses.fisica;
      if (lowerInput.includes('libras') || lowerInput.includes('treina')) response = mockResponses.libras;
      if (lowerInput.includes('custo') || lowerInput.includes('preço') || lowerInput.includes('investimento')) response = mockResponses.custo;
      if (lowerInput.includes('cota') || lowerInput.includes('8.213')) response = mockResponses.cotas;

      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    }, 500);

    setInput('');
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Consultoria Virtual</h1>
          <p className="text-lg text-muted-foreground">
            Tire dúvidas e receba orientações iniciais sobre acessibilidade empresarial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="h-[500px] overflow-y-auto p-6 space-y-4" aria-live="polite">
                {messages.map((message, index) => (
                  <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-lg ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-blue-50'}`}>
                      <p className="whitespace-pre-line">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Digite sua pergunta sobre acessibilidade..."
                    className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Pergunta para consultoria virtual"
                  />
                  <button type="button" onClick={handleSend} className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors" aria-label="Enviar pergunta">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h2 className="font-semibold">Tópicos sugeridos</h2>
              </div>
              <div className="space-y-2">
                {suggestedTopics.map((topic) => (
                  <button key={topic} type="button" onClick={() => setInput(topic)} className="w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors text-sm border border-border">
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-lg p-6 text-white">
              <h2 className="font-semibold mb-3">Próximos passos</h2>
              <ul className="space-y-2 text-sm mb-5">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />Faça o diagnóstico completo</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />Priorize ações de maior impacto</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />Capacite a equipe</li>
              </ul>
              <Link to="/diagnostico" className="inline-flex w-full justify-center bg-white text-primary px-4 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Iniciar diagnóstico
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
