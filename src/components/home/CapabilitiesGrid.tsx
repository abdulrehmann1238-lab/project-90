import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../data/categoriesData';
import { SectionHeader } from '../common/SectionHeader';

export const CapabilitiesGrid: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-brand-bg border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeader
            eyebrow="PROCUREMENT SPECTRUM"
            title="Sourcing Capabilities Across Major Product Categories"
            description="REANAE provides structured procurement intake across critical operational lines. Click any category to view representative items."
          />
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-navy hover:text-brand-blue transition-colors group shrink-0"
          >
            <span>VIEW FULL CATALOG INDEX</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* 8 Category Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Link
                to={`/products/${category.id}`}
                className="group flex flex-col justify-between h-full bg-white rounded-card p-6 border border-brand-border hover:border-brand-blue/60 transition-all duration-300 shadow-subtle hover:shadow-elevated -translate-y-0 hover:-translate-y-1 relative"
              >
                <div>
                  {/* Category Number & Top Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-brand-blue bg-brand-blue-light px-2.5 py-1 rounded-precise">
                      CAT-{category.number}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-brand-slate opacity-60 group-hover:opacity-100 group-hover:text-brand-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-blue transition-colors mb-2">
                    {category.name}
                  </h3>
                  <p className="text-xs text-brand-slate line-clamp-2 leading-relaxed mb-6">
                    {category.shortDesc}
                  </p>
                </div>

                {/* Example Items List */}
                <div className="pt-4 border-t border-brand-border/50">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-slate font-bold block mb-2">
                    SAMPLE SCOPE:
                  </span>
                  <ul className="space-y-1.5 text-xs text-brand-navy">
                    {category.examples.slice(0, 2).map((example, i) => (
                      <li key={i} className="flex items-center space-x-2 truncate">
                        <span className="w-1 h-1 rounded-full bg-brand-blue shrink-0" />
                        <span className="truncate">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
