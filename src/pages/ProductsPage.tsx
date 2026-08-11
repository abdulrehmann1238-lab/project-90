import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { SectionHeader } from '../components/common/SectionHeader';

export const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredCategories = PRODUCT_CATEGORIES.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.examples.some((ex) => ex.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedFilter === 'all') return matchesSearch;
    return matchesSearch && cat.id === selectedFilter;
  });

  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <SectionHeader
            eyebrow="CAPABILITIES INDEX"
            title="Multi-Category Procurement Catalog"
            description="Explore our structured procurement categories. Submit an RFQ with target item details, SKUs, or manufacturer specifications."
          />
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white p-4 rounded-card border border-brand-border shadow-subtle mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-brand-slate absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by keyword, product type, or specification (e.g. PPE, Gauze, Bearings)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-bg border border-brand-border rounded-precise pl-10 pr-4 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
            />
          </div>

          {/* Quick Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-colors whitespace-nowrap cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-brand-navy text-white'
                  : 'bg-brand-bg text-brand-slate hover:bg-brand-border'
              }`}
            >
              ALL (8)
            </button>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedFilter === cat.id
                    ? 'bg-brand-navy text-white'
                    : 'bg-brand-bg text-brand-slate hover:bg-brand-border'
                }`}
              >
                CAT-{cat.number}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-card border border-brand-border overflow-hidden shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Category Header Bar */}
                <div className="p-6 border-b border-brand-border/60 flex items-center justify-between bg-brand-bg-alt">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold bg-brand-blue text-white px-2.5 py-1 rounded-precise">
                      CAT-{category.number}
                    </span>
                    <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                      {category.name}
                    </h3>
                  </div>
                  <Link
                    to={`/products/${category.id}`}
                    className="p-2 text-brand-slate hover:text-brand-blue transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>

                <div className="p-6 space-y-6">
                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {category.fullDesc}
                  </p>

                  {/* Sample Items List */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-brand-blue font-bold block mb-3">
                      REPRESENTATIVE SCOPE:
                    </span>
                    <ul className="space-y-2 text-xs text-brand-navy">
                      {category.examples.map((ex, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="p-6 bg-brand-bg/50 border-t border-brand-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-brand-slate">
                  {category.attributes.slice(0, 2).join(' • ')}
                </span>

                <div className="flex items-center space-x-3">
                  <Link
                    to={`/products/${category.id}`}
                    className="text-xs font-bold text-brand-navy hover:text-brand-blue uppercase tracking-wider"
                  >
                    VIEW SPECS
                  </Link>
                  <Link
                    to={`/request-a-quote?category=${category.id}`}
                    className="bg-brand-navy hover:bg-brand-blue text-white px-4 py-2 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle inline-flex items-center space-x-1"
                  >
                    <span>RFQ THIS CAT</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
