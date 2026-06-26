import { useParams, Link, Navigate } from 'react-router';
import { Calendar, User, Clock, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { articles } from '../data/articles';

export function BlogPost() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) return <Navigate to="/blog" replace />;

  const shareArticle = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: article.title, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    window.alert('Link copiado para a área de transferência.');
  };

  const saveArticle = () => {
    const saved = JSON.parse(window.localStorage.getItem('accesspro-saved-articles') || '[]') as string[];
    if (!saved.includes(article.slug)) {
      window.localStorage.setItem('accesspro-saved-articles', JSON.stringify([...saved, article.slug]));
    }
    window.alert('Artigo salvo neste navegador.');
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Voltar aos recursos
        </Link>

        <article>
          <div className="mb-6">
            <span className="inline-block px-4 py-1 bg-blue-50 text-primary rounded-full text-sm font-medium mb-4">
              {article.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{article.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>{article.author}</span></div>
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{article.date}</span></div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{article.readTime} de leitura</span></div>
            </div>

            <div className="flex gap-3 mb-8">
              <button type="button" onClick={shareArticle} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-blue-50 transition-colors">
                <Share2 className="w-4 h-4" />
                Compartilhar
              </button>
              <button type="button" onClick={saveArticle} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-blue-50 transition-colors">
                <Bookmark className="w-4 h-4" />
                Salvar
              </button>
            </div>
          </div>

          <div className="relative h-96 bg-muted rounded-lg overflow-hidden mb-8">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{article.excerpt}</p>

            {article.fullContent.map((section) => (
              <section key={section.heading || section.paragraphs[0]} className="mb-8">
                {section.heading && <h2 className="text-2xl font-bold mb-4 mt-8">{section.heading}</h2>}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mb-4 text-foreground/90 leading-relaxed">{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 mb-4 space-y-2">
                    {section.list.map((item) => <li key={item} className="text-foreground/90">{item}</li>)}
                  </ul>
                )}
              </section>
            ))}

            {article.conclusion && (
              <div className="mt-12 p-6 bg-blue-50 rounded-lg border-l-4 border-primary">
                <h2 className="font-semibold mb-3">Conclusão</h2>
                <p className="text-foreground/90">{article.conclusion}</p>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
