import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, CheckCircle2, ShieldCheck, Building2, Users } from 'lucide-react';
import { SEOHead, defaultMetaConfig } from '../seo';
import { products } from '../seo/config';

export function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        meta={{
          ...defaultMetaConfig,
          title: 'All Products | Lice B Gone - Free Shipping',
          description: 'Shop all Lice B Gone products. 100% pesticide-free lice treatment for personal and institutional use. Free shipping on all orders.',
          canonical: 'https://www.licebgone.com/products',
        }}
        schemas={[]}
      />

      {/* Header */}
      <div className="pt-32 pb-12 bg-gradient-to-b from-sky-50 to-white">
        <div className="container text-center">
          <h1 className="text-4xl font-bold text-accent mb-4">Our Products</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            100% pesticide-free, non-toxic lice treatment. Physician recommended and trusted for over 25 years.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-12">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  {/* Product Image */}
                  <div className="bg-gradient-to-br from-slate-50 to-sky-50 rounded-2xl p-8 flex items-center justify-center">
                    <img
                      src={product.productImage}
                      alt={product.name}
                      className="max-h-80 w-auto object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="glass-pill">
                        {product.audience === 'institutional' ? (
                          <><Building2 size={14} /> For Institutions</>
                        ) : (
                          <><Users size={14} /> For Home Use</>
                        )}
                      </span>
                      <span className="text-xs text-slate-400 font-bold">SKU: {product.sku}</span>
                    </div>

                    <h2 className="text-3xl font-bold text-accent mb-2">{product.name}</h2>

                    <p className="text-primary font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle2 size={18} /> {product.size} — {product.treatments}
                    </p>

                    <p className="text-text-secondary mb-6">{product.description}</p>

                    <ul className="grid grid-cols-2 gap-2 mb-6">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                          <ShieldCheck size={14} className="text-health-green" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-6">
                      <div>
                        <span className="text-sm text-slate-400 block">Price</span>
                        <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
                      </div>
                      <div className="flex gap-3 flex-1">
                        <button className="btn-primary flex-1 py-4 flex items-center justify-center gap-2">
                          <ShoppingCart size={20} />
                          Buy Now
                        </button>
                        <Link
                          to={`/products/${product.slug}`}
                          className="btn-glass px-6 py-4"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Shipping Banner */}
      <section className="py-12 bg-primary">
        <div className="container text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Free Shipping on All Orders!</h3>
          <p className="opacity-90">No minimum purchase required. Order today and get free delivery.</p>
        </div>
      </section>
    </div>
  );
}
