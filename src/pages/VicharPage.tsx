import React, { useState } from 'react';
import { PageRoute, Language, VicharArticle } from '../types';
import { VICHAR_ARTICLES } from '../data/content';
import { Search } from 'lucide-react';

interface VicharPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onReadArticle: (slug: string) => void;
}

export const VicharPage: React.FC<VicharPageProps> = ({
  setCurrentPage,
  language,
  onReadArticle
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Vimshottari Dasha', 'Muhurat & Timing', 'Classical Principles', 'Graha Archetypes'];

  const filteredArticles = VICHAR_ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.titleHi.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const featured = filteredArticles[0];
  const remaining = filteredArticles.slice(1);

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="border-b border-[#d3c091] pb-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
            <span className="w-5 h-[1px] bg-[#ab8140]" />
            <span>{language === 'hi' ? 'विचार: ज्योतिषीय शोध पत्र' : 'Vichar: The Scholarly Journal'}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
            {language === 'hi' ? 'विचार एवं शोध लेख' : 'Essays on Classical Jyotish'}
          </h1>
          <p className="font-serif text-sm sm:text-base text-[#5f5443] max-w-2xl">
            {language === 'hi'
              ? 'महर्षि पराशर, काल चक्र, ग्रह स्वभाव और मुहूर्त विज्ञान पर प्रामाणिक आलेख।'
              : 'Rigorous inquiries into the mechanics of Vimshottari Dasha, planetary archetypes, and the authentic philosophical foundation of Vedic astrology.'}
          </p>

          {/* Filter Bar + Search */}
          <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 transition-colors cursor-pointer border border-[#d3c091] ${
                    selectedCategory === cat
                      ? 'bg-[#7a5b25] text-white font-semibold'
                      : 'bg-[#faf5e8] text-[#5f5443] hover:text-[#211a10]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a5b25]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search essays..."
                className="w-full pl-9 pr-3 py-1.5 bg-[#faf5e8] border border-[#d3c091] text-xs font-mono text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
              />
            </div>
          </div>
        </div>

        {/* Featured Article (Large) */}
        {featured && (
          <div
            onClick={() => onReadArticle(featured.slug)}
            className="group cursor-pointer p-8 sm:p-12 bg-[#faf5e8] border border-[#d3c091] shadow-[8px_8px_0px_0px_rgba(171,129,64,0.14)] space-y-6 transition-all hover:border-[#7a5b25]"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#7a5b25]">
              <span className="uppercase">Featured Essay · Issue {featured.issueNumber}</span>
              <span>{featured.readTime} · {featured.publishedDate}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#211a10] group-hover:text-[#7a5b25] transition-colors leading-tight">
              {language === 'hi' ? featured.titleHi : featured.title}
            </h2>

            <p className="text-base text-[#5f5443] font-serif leading-relaxed max-w-3xl">
              {language === 'hi' ? featured.summaryHi : featured.summary}
            </p>

            {featured.pullQuote && (
              <div className="border-l-2 border-[#ab8140] pl-4 py-1 italic font-serif text-sm sm:text-base text-[#7a5b25]">
                “{language === 'hi' ? featured.pullQuoteHi : featured.pullQuote}”
              </div>
            )}

            <div className="pt-4 flex items-center justify-between text-xs font-mono text-[#7a5b25]">
              <span>Category: {featured.category}</span>
              <span className="font-semibold group-hover:translate-x-1 transition-transform">Read Full Article →</span>
            </div>
          </div>
        )}

        {/* Secondary Articles Grid (Asymmetric 6/3/3 style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {remaining.map((article) => (
            <div
              key={article.id}
              onClick={() => onReadArticle(article.slug)}
              className="group cursor-pointer p-6 bg-[#faf5e8] border border-[#d3c091] hover:border-[#7a5b25] transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#7a5b25]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-serif text-xl text-[#211a10] group-hover:text-[#7a5b25] transition-colors leading-snug">
                  {language === 'hi' ? article.titleHi : article.title}
                </h3>

                <p className="text-xs text-[#5f5443] font-serif leading-relaxed line-clamp-3">
                  {language === 'hi' ? article.summaryHi : article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#d3c091]/50 flex items-center justify-between text-xs font-mono text-[#7a5b25]">
                <span>Issue {article.issueNumber}</span>
                <span className="group-hover:translate-x-1 transition-transform">Read →</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
