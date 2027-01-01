import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ArticleBlock, type Article, type ArticleSection } from '@/components/ArticleBlock';
import { ArticleModal } from '@/components/ArticleModal';
import { getArticlesBySection, getRelatedArticles } from '@/data/articles';
import { Search, type LucideIcon } from 'lucide-react';

export interface CategorySubtopic {
  name: string;
  icon: LucideIcon;
  keywords: string[];
}

interface CategoryPageProps {
  section: ArticleSection;
  breadcrumb: string;
  title: string;
  description: string;
  searchPlaceholder: string;
  latestHeading: string;
  emptyHeading: string;
  emptyDescription: string;
  emptyIcon: LucideIcon;
  subcategories: CategorySubtopic[];
}

export function CategoryPage({
  section,
  breadcrumb,
  title,
  description,
  searchPlaceholder,
  latestHeading,
  emptyHeading,
  emptyDescription,
  emptyIcon: EmptyIcon,
  subcategories,
}: CategoryPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const sectionArticles = getArticlesBySection(section);

  const filteredArticles = sectionArticles.filter((article) => {
    const q = searchTerm.toLowerCase();
    return (
      searchTerm === '' ||
      article.title.toLowerCase().includes(q) ||
      article.body.toLowerCase().includes(q) ||
      article.tags?.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  const countForSubcategory = (keywords: string[]) => {
    return sectionArticles.filter((article) => {
      const haystack = [
        article.title,
        article.body,
        ...(article.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
    }).length;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="ml-0 lg:ml-[260px] min-h-screen">
        <header className="bg-card border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="mb-6">
              <nav className="text-sm text-muted-foreground mb-2">
                <span>Home</span> <span className="mx-2">/</span>{' '}
                <span className="text-accent">{breadcrumb}</span>
              </nav>
              <h1 className="text-4xl font-bold text-foreground mb-3">{title}</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">{description}</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {subcategories.map((category) => {
                const count = countForSubcategory(category.keywords);
                return (
                  <div
                    key={category.name}
                    className="p-4 bg-muted/20 border border-border rounded-lg hover:border-accent/30 transition-colors duration-150"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <category.icon size={20} className="text-accent" />
                      <span className="text-sm font-medium text-foreground">{category.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {count} article{count !== 1 ? 's' : ''}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-6">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <EmptyIcon size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {searchTerm ? 'No articles found' : emptyHeading}
              </h3>
              <p className="text-muted-foreground">
                {searchTerm
                  ? `No ${breadcrumb.toLowerCase()} articles match "${searchTerm}"`
                  : emptyDescription}
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-2">{latestHeading}</h2>
                <p className="text-muted-foreground">
                  {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
                  {searchTerm && ` matching "${searchTerm}"`}
                </p>
              </div>

              <div className="grid gap-6">
                {filteredArticles.map((article) => (
                  <ArticleBlock
                    key={article.id}
                    article={article}
                    onReadMore={setSelectedArticle}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        relatedArticles={selectedArticle ? getRelatedArticles(selectedArticle) : []}
      />
    </div>
  );
}
