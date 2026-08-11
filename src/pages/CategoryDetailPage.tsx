import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ShieldCheck, CheckCircle2, FileText, Layers } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { SectionHeader } from '../components/common/SectionHeader';

export const CategoryDetailPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = PRODUCT_CATEGORIES.find((cat) => cat.id === categoryId);

  if (!category) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Back Link */}
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 text-xs font-bold text-brand-navy hover:text-brand-blue uppercase tracking-wider mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL CAPABILITIES</span>
        </Link>

        {/* Category Header Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-blue-light border border-brand-blue/30 px-3 py-1 rounded-full">
              <span className="text-[11px] font-mono font-bold text-brand-blue uppercase">
                CATEGORY SPECIFICATION SHEET • CAT-{category.number}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              {category.name}
            </h1>

            <p className="text-lg text-brand-slate leading-relaxed">
              {category.fullDesc}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {category.attributes.map((attr, index) => (
                <span
                  key={index}
                  className="bg-white border border-brand-border text-brand-navy text-xs font-mono px-3 py-1.5 rounded-precise font-semibold shadow-subtle"
                >
                  ✓ {attr}
                </span>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to={`/request-a-quote?category=${category.id}`}
                className="inline-flex items-center justify-center space-x-3 bg-brand-navy hover:bg-brand-blue text-white px-7 py-4 rounded-precise text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-elevated group"
              >
                <span>REQUEST QUOTE FOR THIS CATEGORY</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-card p-2 border border-brand-border shadow-elevated">
              <div className="aspect-[4/3] rounded-precise overflow-hidden img-zoom-container">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-xs font-mono text-brand-slate flex justify-between">
                <span>PROCUREMENT DEPT ID: {category.number}</span>
                <span>QUALITY STATUS: AUDITED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Scope Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Representative Scope */}
          <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle">
            <h3 className="text-xl font-bold text-brand-navy mb-6 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-brand-blue" />
              <span>Representative Item Capabilities</span>
            </h3>

            <ul className="space-y-4 text-sm text-brand-navy">
              {category.examples.map((item, index) => (
                <li key={index} className="flex items-start space-x-3 pb-3 border-b border-brand-border/50 last:border-0 last:pb-0">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Representative SKUs & Notes */}
          <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle space-y-6">
            <div>
              <h3 className="text-xl font-bold text-brand-navy mb-4 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-brand-blue" />
                <span>Representative Catalog SKUs</span>
              </h3>

              {category.popularSkus && (
                <div className="space-y-2 font-mono text-xs">
                  {category.popularSkus.map((sku, i) => (
                    <div key={i} className="bg-brand-bg p-3 rounded-precise border border-brand-border text-brand-navy">
                      {sku}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-brand-border/60">
              <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
                Procurement Guidelines
              </h4>
              <p className="text-xs text-brand-slate leading-relaxed">
                {category.procurementNotes}
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
