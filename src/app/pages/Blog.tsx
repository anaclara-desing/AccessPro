import { Calendar, User, ArrowRight, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { articles } from '../data/articles';

const categories = ['Todos', 'Legislação', 'Tecnologia', 'Boas Práticas', 'Notícias', 'Casos de Sucesso'];

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [email, setEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'Todos' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Artigos e Recursos</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conteúdos sobre acessibilidade, legislação, tecnologia e boas práticas empresariais.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar artigos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Buscar artigos"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-muted-foreground" />
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-blue-50 hover:text-primary'
                }`}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary hover:shadow-md transition-all group"
            >
              <div className="relative h-48 bg-muted overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-sm font-medium text-primary">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{article.title}</h2>
                <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{article.readTime} de leitura</span>
                  <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                    Ler artigo
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Nenhum artigo encontrado com os filtros selecionados.</p>
          </div>
        )}

        <div className="mt-12 bg-primary rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Receba nossos conteúdos por e-mail</h2>
          <p className="mb-6 text-blue-50">
            Inscreva-se para receber artigos e novidades sobre acessibilidade empresarial.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            onSubmit={(event) => {
              event.preventDefault();
              setNewsletterMessage('Inscrição registrada. Obrigado!');
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Seu e-mail"
              className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="E-mail para newsletter"
              required
            />
            <button type="submit" className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Inscrever
            </button>
          </form>
          {newsletterMessage && <p className="mt-4 text-sm text-blue-50" role="status">{newsletterMessage}</p>}
        </div>
      </div>
    </div>
  );
}
