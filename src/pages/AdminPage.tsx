import React, { useState, useEffect } from 'react';
import { PageRoute, Language, VicharArticle, BookingSubmission } from '../types';
import { VICHAR_ARTICLES, SERVICES_DATA } from '../data/content';
import { Plus, Edit3, Trash2, Check, Clock, Calendar, Users, BookOpen, Settings } from 'lucide-react';

interface AdminPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
}

export const AdminPage: React.FC<AdminPageProps> = ({ setCurrentPage, language }) => {
  const [activeTab, setActiveTab] = useState<'articles' | 'fees' | 'bookings' | 'availability'>('articles');
  
  // Articles state
  const [articles, setArticles] = useState<VicharArticle[]>(VICHAR_ARTICLES);
  const [editingArticle, setEditingArticle] = useState<VicharArticle | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newTitleHi, setNewTitleHi] = useState('');
  const [newCategory, setNewCategory] = useState('Vimshottari Dasha');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');

  // Bookings state from localStorage
  const [bookings, setBookings] = useState<BookingSubmission[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('neelanjan_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    if (editingArticle) {
      const updated = articles.map((a) =>
        a.id === editingArticle.id
          ? {
              ...a,
              title: newTitle,
              titleHi: newTitleHi || newTitle,
              category: newCategory,
              summary: newSummary,
              content: newContent.split('\n\n')
            }
          : a
      );
      setArticles(updated);
      setEditingArticle(null);
    } else {
      const created: VicharArticle = {
        id: `vichar-${Date.now()}`,
        slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: newTitle,
        titleHi: newTitleHi || newTitle,
        category: newCategory,
        categoryHi: newCategory,
        issueNumber: `0${articles.length + 1}`,
        readTime: '6 min read',
        publishedDate: 'Just now',
        summary: newSummary,
        summaryHi: newSummary,
        content: newContent ? newContent.split('\n\n') : ['First paragraph of classical inquiry.'],
        contentHi: ['शास्त्रीय अनुसंधान का आरंभ।'],
        isPublished: true
      };
      setArticles([created, ...articles]);
    }

    setNewTitle('');
    setNewTitleHi('');
    setNewSummary('');
    setNewContent('');
  };

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
        
        {/* Header */}
        <div className="border-b border-[#d3c091] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#7a5b25] uppercase block mb-1">
              Practitioner Self-Maintenance Desk
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#211a10]">
              Neelanjan Admin Portal
            </h1>
          </div>
          <button
            onClick={() => setCurrentPage('home')}
            className="text-xs font-mono uppercase text-[#7a5b25] hover:underline"
          >
            ← Return to Public Website
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 border-b border-[#d3c091] pb-4">
          {[
            { id: 'articles', label: 'Vichar Journal Articles', icon: <BookOpen size={14} /> },
            { id: 'bookings', label: 'Client Booking Submissions', icon: <Users size={14} /> },
            { id: 'fees', label: 'Service Fees (₹ & $)', icon: <Settings size={14} /> },
            { id: 'availability', label: 'Calendar Windows', icon: <Calendar size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#7a5b25] bg-[#7a5b25] text-white font-bold'
                  : 'border-[#d3c091] bg-[#faf5e8] text-[#5f5443] hover:text-[#211a10]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: ARTICLES MANAGER */}
        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Article Editor Form */}
            <div className="lg:col-span-6 p-6 sm:p-8 bg-[#faf5e8] border border-[#d3c091] space-y-4">
              <h3 className="font-serif text-xl text-[#211a10]">
                {editingArticle ? `Edit Essay: ${editingArticle.title}` : 'Publish New Vichar Essay'}
              </h3>

              <form onSubmit={handleSaveArticle} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a5b25] mb-1">
                    English Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. The Alchemy of Saturn & Rahu"
                    className="w-full p-2 bg-white border border-[#d3c091] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a5b25] mb-1">
                    Hindi Title (हिंदी शीर्षक)
                  </label>
                  <input
                    type="text"
                    value={newTitleHi}
                    onChange={(e) => setNewTitleHi(e.target.value)}
                    placeholder="उदा. शनि एवं राहु का शास्त्रीय प्रभाव"
                    className="w-full p-2 bg-white border border-[#d3c091] text-sm font-deva"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a5b25] mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2 bg-white border border-[#d3c091] text-sm"
                  >
                    <option value="Vimshottari Dasha">Vimshottari Dasha</option>
                    <option value="Muhurat & Timing">Muhurat & Timing</option>
                    <option value="Classical Principles">Classical Principles</option>
                    <option value="Graha Archetypes">Graha Archetypes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a5b25] mb-1">
                    Summary / Abstract *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Brief 2-line thesis..."
                    className="w-full p-2 bg-white border border-[#d3c091] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a5b25] mb-1">
                    Essay Body Paragraphs (separate by double enter)
                  </label>
                  <textarea
                    rows={6}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Write essay paragraphs here..."
                    className="w-full p-2 bg-white border border-[#d3c091] text-sm font-serif"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#7a5b25] text-white text-xs font-mono tracking-wider uppercase"
                  >
                    {editingArticle ? 'Update Essay' : 'Save & Publish'}
                  </button>
                  {editingArticle && (
                    <button
                      type="button"
                      onClick={() => setEditingArticle(null)}
                      className="text-xs font-mono uppercase text-[#5f5443]"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right: Existing Articles List */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-serif text-xl text-[#211a10]">
                Published Essays ({articles.length})
              </h3>
              <div className="space-y-3">
                {articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-4 bg-[#faf5e8] border border-[#d3c091] flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-[#7a5b25]">
                        <span>Issue {art.issueNumber}</span>
                        <span>·</span>
                        <span>{art.category}</span>
                      </div>
                      <h4 className="font-serif text-base text-[#211a10] mt-0.5">{art.title}</h4>
                      <p className="text-xs text-[#5f5443] font-serif line-clamp-1">{art.summary}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setEditingArticle(art);
                          setNewTitle(art.title);
                          setNewTitleHi(art.titleHi);
                          setNewCategory(art.category);
                          setNewSummary(art.summary);
                          setNewContent(art.content.join('\n\n'));
                        }}
                        className="p-1.5 border border-[#d3c091] text-[#7a5b25] hover:bg-white"
                        title="Edit"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => setArticles(articles.filter((a) => a.id !== art.id))}
                        className="p-1.5 border border-[#d3c091] text-red-700 hover:bg-white"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: BOOKINGS LOG */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[#211a10]">
              Client Booking Submissions ({bookings.length})
            </h3>
            {bookings.length === 0 ? (
              <div className="p-10 bg-[#faf5e8] border border-[#d3c091] text-center space-y-2">
                <Users size={32} className="mx-auto text-[#7a5b25] opacity-50" />
                <p className="font-serif text-[#5f5443]">No client bookings submitted in this browser session yet.</p>
                <p className="text-xs font-mono text-[#7a5b25]">Test by submitting the appointment form on the Book page.</p>
              </div>
            ) : (
              <div className="divide-y divide-[#d3c091] border border-[#d3c091] bg-[#faf5e8]">
                {bookings.map((b) => (
                  <div key={b.id} className="p-6 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d3c091]/50 pb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#7a5b25]">{b.id}</span>
                        <span className="font-serif text-lg text-[#211a10] font-semibold">{b.name}</span>
                        <span className="text-xs font-mono uppercase px-2 py-0.5 bg-[#efe5ce] text-[#211a10]">
                          {b.serviceTitle}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-[#7a5b25]">
                        {b.date} at {b.timeSlot}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-[#5f5443]">
                      <div>
                        <span>Contact: </span>
                        <strong className="text-[#211a10]">{b.email} · {b.phone}</strong>
                      </div>
                      <div>
                        <span>Birth Data: </span>
                        <strong className="text-[#211a10]">{b.birthDate} ({b.birthTime})</strong>
                      </div>
                      <div>
                        <span>Birth City: </span>
                        <strong className="text-[#211a10]">{b.birthPlace}</strong>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-[#d3c091]/60 text-xs font-serif text-[#211a10]">
                      <span className="font-mono text-[#7a5b25] font-semibold">Client Inquiry: </span>
                      {b.question}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: FEES */}
        {activeTab === 'fees' && (
          <div className="max-w-2xl bg-[#faf5e8] border border-[#d3c091] p-8 space-y-6">
            <h3 className="font-serif text-2xl text-[#211a10]">Upfront Consultation Fees</h3>
            <p className="text-xs text-[#5f5443] font-serif">
              Fees are displayed prominently on the Services and Booking screens. You may calibrate ₹ and $ prices here.
            </p>

            <div className="space-y-4">
              {SERVICES_DATA.map((srv) => (
                <div key={srv.id} className="p-4 border border-[#d3c091] bg-white flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-base text-[#211a10]">{srv.title}</h4>
                    <span className="text-xs font-mono text-[#5f5443]">Duration: {srv.duration}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm font-mono">
                    <span>₹ {srv.priceInr}</span>
                    <span>/</span>
                    <span>$ {srv.priceUsd}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: AVAILABILITY */}
        {activeTab === 'availability' && (
          <div className="max-w-2xl bg-[#faf5e8] border border-[#d3c091] p-8 space-y-6">
            <h3 className="font-serif text-2xl text-[#211a10]">Consultation Slots Configuration</h3>
            <p className="text-xs text-[#5f5443] font-serif">
              Standard appointment duration is 60 minutes with a 30-minute quiet buffer between readings.
            </p>
            <div className="space-y-2 text-xs font-mono">
              <div className="p-3 bg-white border border-[#d3c091] flex justify-between">
                <span>Morning Session A: 09:30 AM IST</span>
                <span className="text-emerald-700 font-bold">Active</span>
              </div>
              <div className="p-3 bg-white border border-[#d3c091] flex justify-between">
                <span>Morning Session B: 11:00 AM IST</span>
                <span className="text-emerald-700 font-bold">Active</span>
              </div>
              <div className="p-3 bg-white border border-[#d3c091] flex justify-between">
                <span>Afternoon Session: 02:30 PM IST</span>
                <span className="text-emerald-700 font-bold">Active</span>
              </div>
              <div className="p-3 bg-white border border-[#d3c091] flex justify-between">
                <span>Evening Session: 06:30 PM IST</span>
                <span className="text-emerald-700 font-bold">Active</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
