import React, { useState } from 'react';
import { PageRoute, Language, VicharArticle } from '../types';
import { VICHAR_ARTICLES } from '../data/content';
import { ArrowLeft, Share2, Check } from 'lucide-react';

interface ArticleDetailPageProps {
  slug: string;
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onOpenBooking: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  slug,
  setCurrentPage,
  language,
  onOpenBooking
}) => {
  const [copied, setCopied] = useState(false);
  const [articleLang, setArticleLang] = useState<Language>(language);

  const article = VICHAR_ARTICLES.find((a) => a.slug === slug) || VICHAR_ARTICLES[0];
  const paragraphs = articleLang === 'hi' ? article.contentHi : article.content;
  const title = articleLang === 'hi' ? article.titleHi : article.title;
  const pullQuote = articleLang === 'hi' ? article.pullQuoteHi : article.pullQuote;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <article className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-12">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b border-[#d3c091] pb-6">
          <button
            onClick={() => {
              setCurrentPage('vichar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#7a5b25] hover:text-[#211a10] cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to All Essays</span>
          </button>

          <div className="flex items-center gap-3">
            {/* Language toggle specifically for the essay */}
            <div className="flex items-center text-xs font-mono border border-[#d3c091] bg-[#faf5e8]">
              <button
                onClick={() => setArticleLang('en')}
                className={`px-2 py-1 ${articleLang === 'en' ? 'bg-[#7a5b25] text-white font-bold' : 'text-[#5f5443]'}`}
              >
                EN
              </button>
              <button
                onClick={() => setArticleLang('hi')}
                className={`px-2 py-1 font-deva ${articleLang === 'hi' ? 'bg-[#7a5b25] text-white font-bold' : 'text-[#5f5443]'}`}
              >
                हिन्दी
              </button>
            </div>

            <button
              onClick={handleShare}
              className="p-1.5 border border-[#d3c091] text-[#7a5b25] hover:text-[#211a10] bg-[#faf5e8] cursor-pointer"
              title="Share link"
            >
              {copied ? <Check size={14} className="text-emerald-700" /> : <Share2 size={14} />}
            </button>
          </div>
        </div>

        {/* Article Meta Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono text-[#7a5b25]">
            <span className="uppercase">{article.category}</span>
            <span>·</span>
            <span>Issue {article.issueNumber}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>{article.publishedDate}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl text-[#211a10] leading-tight font-normal">
            {title}
          </h1>

          <p className="font-serif italic text-base sm:text-lg text-[#5f5443] leading-relaxed pt-2 border-b border-[#d3c091] pb-6">
            {articleLang === 'hi' ? article.summaryHi : article.summary}
          </p>
        </header>

        {/* Article Content with Drop Cap */}
        <div className="space-y-6 text-base sm:text-lg text-[#211a10] font-serif leading-[1.8]">
          {paragraphs.map((para, idx) => {
            if (idx === 0 && articleLang === 'en') {
              // Classic Drop Cap on the first paragraph
              return (
                <p 
                  key={idx} 
                  className="first-letter:text-5xl first-letter:font-serif first-letter:font-normal first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#7a5b25]"
                >
                  {para}
                </p>
              );
            }

            return <p key={idx}>{para}</p>;
          })}

          {/* Pull Quote */}
          {pullQuote && (
            <figure className="my-10 p-6 sm:p-8 bg-[#faf5e8] border-l-4 border-[#7a5b25] border-y border-r border-[#d3c091]">
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#211a10] leading-relaxed">
                “{pullQuote}”
              </blockquote>
              <figcaption className="mt-3 text-xs font-mono text-[#7a5b25] uppercase tracking-wider">
                — Neelanjan · Vichar Issue {article.issueNumber}
              </figcaption>
            </figure>
          )}
        </div>

        {/* Author Bio Box */}
        <footer className="pt-10 border-t border-[#d3c091] space-y-6">
          <div className="p-6 bg-[#faf5e8] border border-[#d3c091] flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 rounded-full bg-[#efe5ce] border border-[#ab8140] flex items-center justify-center shrink-0">
              <span className="font-serif text-xl text-[#7a5b25]">N</span>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="font-serif text-lg text-[#211a10]">About Neelanjan</h4>
              <p className="text-xs sm:text-sm text-[#5f5443] font-serif leading-relaxed">
                Practitioner of Classical Vedic Astrology trained under the Council of Vedic Astrology curriculum and mentored by Roeland de Loof. Consultations focus on the objective mechanics of time without superstition.
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="px-4 py-2 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Book a Consultation with Neelanjan
                </button>
              </div>
            </div>
          </div>
        </footer>

      </article>
    </div>
  );
};
