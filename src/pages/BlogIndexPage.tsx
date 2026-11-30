import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/blog';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { SeoHead } from '../components/SeoHead';

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
  ];

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesQuery =
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <SeoHead
        title="Dental Health Blog | Dr. Archana Sharma, Naraina Vihar"
        description="Read educational dental care guides covering routine checkups, oral hygiene, toothache causes, root canal preparation, and children's dental care."
        canonicalPath="/blog/"
        breadcrumbs={breadcrumbs}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#21A6A1]">Patient Education</p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
              Dental Health Blog
            </h1>
            <p className="mt-3 text-base text-[#667085]">
              Initial educational draft articles prepared for clinical review. Content is for
              general oral health awareness and does not replace an in-person dental exam.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search dental blog articles
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#667085]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-lg border border-[#123B63]/20 bg-white pl-9 pr-3.5 py-2.5 text-sm text-[#243447] focus:border-[#2477B8] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F8FC] p-1.5 border border-[#123B63]/10 w-fit"
        >
          {['All', ...BLOG_CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-[#123B63] shadow-xs'
                    : 'text-[#667085] hover:text-[#123B63]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#123B63]/12 bg-white hover:border-[#2477B8]/40 hover:shadow-sm transition-all"
            >
              <div>
                <div
                  className={`aspect-[16/10] w-full overflow-hidden ${
                    article.featuredImageFit === 'contain'
                      ? 'bg-white p-2 border-b border-[#123B63]/8'
                      : 'bg-[#F4F8FC]'
                  }`}
                >
                  <ClinicImage
                    src={article.featuredImage}
                    webpSrc={article.featuredImageWebp}
                    alt={article.featuredImageAlt}
                    width={article.featuredImageWidth}
                    height={article.featuredImageHeight}
                    fit={article.featuredImageFit || 'cover'}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    fallbackTitle={article.title}
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
                    <span className="font-medium text-[#21A6A1]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    {article.isDraft && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Editorial Draft</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2.5 font-display text-xl font-semibold text-[#123B63]">
                    <Link to={`/blog/${article.slug}/`} className="hover:text-[#2477B8]">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#123B63]/8 flex items-center justify-between">
                <span className="text-xs text-[#667085]">{article.publishedDate}</span>
                <Link
                  to={`/blog/${article.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] hover:text-[#123B63]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
