import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, Info } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { BLOG_ARTICLES, getBlogBySlug } from '../data/blog';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getBlogBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const related = BLOG_ARTICLES.filter((item) => article.relatedSlugs.includes(item.slug));
  const canonicalPath = `/blog/${article.slug}/`;
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: article.title, path: canonicalPath },
  ];

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        canonicalPath={canonicalPath}
        ogType="article"
        breadcrumbs={breadcrumbs}
        articleSchema={{
          headline: article.title,
          description: article.metaDescription,
          author: article.author,
          image: article.featuredImage,
          url: `${CLINIC_CONFIG.domain}${canonicalPath}`,
        }}
        faqSchema={article.faqs}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />

        {article.isDraft && (
          <div className="mb-6 rounded-xl border border-[#2477B8]/25 bg-[#F4F8FC] p-4 text-xs sm:text-sm text-[#243447] flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
            <p>
              Educational Draft: Prepared as patient oral health information pending clinic
              review and publication confirmation. This article does not constitute personalized
              medical advice.
            </p>
          </div>
        )}

        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
            <span className="font-semibold text-[#21A6A1]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>By {article.author}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#123B63] leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#667085] leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div
          className={`mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[#123B63]/12 ${
            article.featuredImageFit === 'contain' ? 'bg-white p-3' : 'bg-[#F4F8FC]'
          }`}
        >
          <ClinicImage
            src={article.featuredImage}
            webpSrc={article.featuredImageWebp}
            alt={article.featuredImageAlt}
            width={article.featuredImageWidth}
            height={article.featuredImageHeight}
            fit={article.featuredImageFit || 'cover'}
            loading="eager"
            sizes="(max-width: 896px) 100vw, 896px"
            fallbackTitle={article.title}
          />
        </div>

        <div className="mt-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-[#123B63]">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#243447]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {article.faqs.length > 0 && (
          <section className="mt-12 pt-8 border-t border-[#123B63]/10">
            <h2 className="font-display text-2xl font-bold text-[#123B63] mb-4">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={article.faqs} idPrefix={`blog-${article.slug}`} />
          </section>
        )}

        <section className="mt-12 rounded-2xl bg-[#123B63] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-bold">Have a Dental Question?</h2>
            <p className="mt-1.5 text-sm text-white/80">
              Request an appointment enquiry with Dr. Archana Sharma in Naraina Vihar, New Delhi.
            </p>
          </div>
          <Link
            to="/appointment/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </section>

        {related.length > 0 && (
          <section className="mt-12 pt-8 border-t border-[#123B63]/10">
            <h2 className="font-display text-xl font-bold text-[#123B63]">Related Articles</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}/`}
                  className="group rounded-xl border border-[#123B63]/12 bg-[#F4F8FC]/60 p-5 hover:border-[#2477B8]/40 transition-colors"
                >
                  <p className="text-xs font-medium text-[#21A6A1]">{rel.category}</p>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#123B63] group-hover:text-[#2477B8]">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2477B8]">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
