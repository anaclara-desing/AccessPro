import http from 'node:http';

const PORT = Number(process.env.PORT) || 3001;

const dashboardSeed = [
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

let dashboardMetrics = dashboardSeed;

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

const server = http.createServer((req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api/dashboard') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(dashboardMetrics));
      return;
    }

    if (req.method === 'PUT') {
      let body = '';

      req.on('data', (chunk) => {
        body += chunk;
      });

      req.on('end', () => {
        try {
          const parsed = JSON.parse(body || '[]');
          dashboardMetrics = parsed;
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify(dashboardMetrics));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Payload inválido.' }));
        }
      });
      return;
    }
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Rota não encontrada.' }));
});

server.listen(PORT, () => {
  console.log(`Backend de dashboard ativo em http://localhost:${PORT}`);
});
