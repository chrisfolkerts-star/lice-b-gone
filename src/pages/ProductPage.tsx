import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck, CheckCircle2, ShoppingCart, ArrowLeft,
  Building2, Users, Star, Package, Truck, FlaskConical, Baby, Leaf, Clock
} from 'lucide-react';
import { SEOHead } from '../seo/components/SEOHead';
import { getProductBySlug, institutionalMetaConfig, defaultMetaConfig, siteConfig } from '../seo/config';
import { generateProductSchema, generateAggregateRatingSchema } from '../seo/schemas';
import type { MetaTagConfig, ProductConfig } from '../seo/types';

// Generate meta config for a product
function getProductMeta(product: ProductConfig): MetaTagConfig {
  if (product.audience === 'institutional') {
    return institutionalMetaConfig;
  }

  return {
    ...defaultMetaConfig,
    title: `${product.name} | Lice B Gone - Free Shipping`,
    description: product.longDescription || product.description,
    canonical: product.url,
    keywords: [...(defaultMetaConfig.keywords || []), ...(product.seoKeywords || [])],
    openGraph: {
      ...defaultMetaConfig.openGraph,
      type: 'product',
      title: product.name,
      description: product.description,
      url: product.url,
    },
  };
}

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link to="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    );
  }

  const meta = getProductMeta(product);
  const aggregateRating = generateAggregateRatingSchema({ ratingValue: 4.9, reviewCount: 1250 });
  const productSchema = generateProductSchema(product, siteConfig.name, aggregateRating);

  const isInstitutional = product.audience === 'institutional';

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={meta} schemas={[productSchema]} />

      {/* Back Navigation */}
      <div className="container pt-28 pb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
          Back to All Products
        </Link>
      </div>

      {/* Product Hero */}
      <section className="py-12">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 rounded-[2.5rem] border border-slate-100">
                <img
                  src={product.cardImage}
                  alt={product.name}
                  className="w-full h-auto max-w-lg mx-auto rounded-2xl"
                />
              </div>

              {/* Badges */}
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                FREE SHIPPING
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="glass-pill">
                  <ShieldCheck size={14} className="text-health-green" />
                  100% Pesticide-Free
                </span>
                <span className="glass-pill">
                  {isInstitutional ? <Building2 size={14} /> : <Users size={14} />}
                  {isInstitutional ? 'For Institutions' : 'For Home Use'}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-accent mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <span className="text-text-secondary">4.9/5 (1,250+ reviews)</span>
              </div>

              <p className="text-lg text-text-secondary mb-8">
                {product.longDescription || product.description}
              </p>

              {/* Size & Treatments */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <Package size={24} className="text-primary mb-2" />
                  <p className="text-sm text-text-secondary">Size</p>
                  <p className="text-xl font-bold text-accent">{product.size}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <Users size={24} className="text-primary mb-2" />
                  <p className="text-sm text-text-secondary">Treatments</p>
                  <p className="text-xl font-bold text-accent">{product.treatments}</p>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 mb-8">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-sm text-text-secondary">Price</p>
                    <p className="text-4xl font-bold text-primary">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary">SKU: {product.sku}</p>
                </div>

                <button className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-3">
                  <ShoppingCart size={24} />
                  Add to Cart
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-health-green">
                  <Truck size={18} />
                  <span className="text-sm font-semibold">Free Shipping on All Orders</span>
                </div>
              </div>

              {/* Kit Includes */}
              {product.includes && product.includes.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-bold text-accent mb-4">Kit Includes:</h3>
                  <ul className="space-y-2">
                    {product.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-text-secondary">
                        <CheckCircle2 size={18} className="text-health-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Features */}
              <div>
                <h3 className="font-bold text-accent mb-4">Features:</h3>
                <ul className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose This Product Section */}
      <section className="py-16 bg-slate-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-accent mb-4">
              Why Choose Lice B Gone?
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              25 years of proven results. 100% pesticide-free. Works when other treatments fail.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-white rounded-2xl border border-slate-100 text-center"
            >
              <FlaskConical size={32} className="text-primary mx-auto mb-4" />
              <h4 className="font-bold text-accent mb-2">Enzyme-Based</h4>
              <p className="text-sm text-text-secondary">
                Works physically to dissolve nit glue—lice cannot develop resistance
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-white rounded-2xl border border-slate-100 text-center"
            >
              <Baby size={32} className="text-pink-500 mx-auto mb-4" />
              <h4 className="font-bold text-accent mb-2">Safe for All Ages</h4>
              <p className="text-sm text-text-secondary">
                Infants, pregnant women, nursing mothers, and asthmatics
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-white rounded-2xl border border-slate-100 text-center"
            >
              <Clock size={32} className="text-amber-500 mx-auto mb-4" />
              <h4 className="font-bold text-accent mb-2">30-Minute Treatment</h4>
              <p className="text-sm text-text-secondary">
                One application is usually all you need for complete elimination
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white rounded-2xl border border-slate-100 text-center"
            >
              <Leaf size={32} className="text-health-green mx-auto mb-4" />
              <h4 className="font-bold text-accent mb-2">Eco-Friendly</h4>
              <p className="text-sm text-text-secondary">
                Biodegradable formula, no pesticide runoff into water systems
              </p>
            </motion.div>
          </div>

          {/* Safety Notice */}
          <div className="bg-health-green/10 p-6 rounded-2xl border border-health-green/20 max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <ShieldCheck size={32} className="text-health-green flex-shrink-0" />
              <div>
                <h4 className="font-bold text-accent mb-2">Safety Guarantee</h4>
                <p className="text-sm text-text-secondary">
                  Unlike pesticide treatments that contain Lindane (linked to seizures) or Pyrethrins (allergic reactions),
                  Lice B Gone contains only natural vegetable-derived enzymes. Safe enough to use as often as needed
                  with no adverse health effects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Markets (for institutional) */}
      {isInstitutional && product.targetMarkets && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-accent mb-4">
                Trusted by Institutions Nationwide
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                Our institutional-grade formula has been the choice of organizations for over 25 years.
                The cost-effective solution for managing lice outbreaks at scale.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {product.targetMarkets.map((market, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center"
                >
                  <Building2 size={24} className="text-primary mx-auto mb-2" />
                  <p className="font-medium text-accent text-sm">{market}</p>
                </motion.div>
              ))}
            </div>

            {/* Institutional Benefits */}
            <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center p-6">
                <p className="text-4xl font-bold text-primary mb-2">$4</p>
                <p className="text-sm text-text-secondary">Average cost per treatment</p>
              </div>
              <div className="text-center p-6">
                <p className="text-4xl font-bold text-primary mb-2">100+</p>
                <p className="text-sm text-text-secondary">Treatments per gallon</p>
              </div>
              <div className="text-center p-6">
                <p className="text-4xl font-bold text-primary mb-2">25+</p>
                <p className="text-sm text-text-secondary">Years of institutional trust</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="bg-accent p-12 rounded-[2rem] text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Order?
            </h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              {isInstitutional
                ? 'Contact us for bulk orders and institutional pricing.'
                : 'Free shipping on all orders. Get your lice treatment today!'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="btn-primary bg-white text-accent hover:bg-slate-100 px-8 py-4 text-lg">
                <ShoppingCart size={20} className="inline mr-2" />
                Order Now
              </button>
              <Link
                to="/#products"
                className="btn-glass border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
