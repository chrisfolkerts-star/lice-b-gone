import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, ShoppingCart, ArrowRight,
  CheckCircle2, ChevronDown, Star, X,
  Baby, Leaf, Stethoscope
} from 'lucide-react';
import { useState } from 'react';
import { SEOHead, defaultMetaConfig, generateAllSchemas } from '../seo';
import { products } from '../seo/config';

const seoSchemas = generateAllSchemas();

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reviews = [
    {
      name: "Dr. Sarah Jenkins",
      title: "Pediatrician",
      text: "The only lice treatment I recommend to parents. Works in one application without any harmful chemicals."
    },
    {
      name: "Mike Thompson",
      title: "School Nurse",
      text: "We've treated hundreds of students. The institutional size has saved our district thousands."
    },
    {
      name: "Jennifer L.",
      title: "Parent",
      text: "After drugstore products failed, Lice B Gone worked in 30 minutes. I wish I found this first!"
    }
  ];

  const faqs = [
    {
      q: "How does Lice B Gone work without pesticides?",
      a: "Our enzyme formula works physically, not chemically. It dissolves the protein 'glue' attaching nits to hair and softens the louse's exoskeleton. Lice cannot develop resistance to this mechanical action."
    },
    {
      q: "Is it safe for babies and pregnant women?",
      a: "Yes. 100% pesticide-free means no Lindane, no Pyrethrins, no neurotoxins. Safely used on infants, pregnant women, nursing mothers, and those with sensitive skin for over 25 years."
    },
    {
      q: "Does it work on 'Super Lice'?",
      a: "Yes. Super Lice are resistant to pesticide nerve toxins—but they can't resist having their protective coating dissolved. Our enzyme action works on all lice, including resistant strains."
    },
    {
      q: "How many treatments are needed?",
      a: "Just one 30-minute treatment in most cases. The enzymes dissolve nit glue completely, so removal is effortless."
    }
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <>
      <SEOHead meta={defaultMetaConfig} schemas={seoSchemas} />

      {/* Hero Section */}
      <header style={{ paddingTop: '140px', paddingBottom: '100px' }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <p style={{
                color: 'var(--primary)',
                fontWeight: 600,
                fontSize: '0.9375rem',
                marginBottom: '16px',
                letterSpacing: '0.02em'
              }}>
                Physician Recommended
              </p>

              <h1 style={{ marginBottom: '24px' }}>
                Gentle, effective lice treatment for the whole family
              </h1>

              <p style={{ fontSize: '1.125rem', marginBottom: '32px', maxWidth: '480px' }}>
                100% pesticide-free enzyme formula. Works in one 30-minute treatment.
                Trusted by families for over 25 years.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                {[
                  'Free shipping on all orders',
                  'Works on pesticide-resistant lice',
                  'Safe for children & sensitive skin'
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <CheckCircle2 size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--gray-700)' }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href="#products" className="btn-primary btn-lg">
                  <ShoppingCart size={18} />
                  Shop Now
                </a>
                <a href="#how-it-works" className="btn-secondary btn-lg">
                  Learn More
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div style={{
                background: 'var(--gray-50)',
                borderRadius: '24px',
                padding: '48px'
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                  {products.map((product, idx) => (
                    <Link
                      key={idx}
                      to={`/products/${product.slug}`}
                      style={{ textDecoration: 'none', textAlign: 'center' }}
                    >
                      <div style={{
                        background: 'var(--white)',
                        borderRadius: '12px',
                        padding: '20px',
                        aspectRatio: '1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px',
                        transition: 'all 0.2s ease'
                      }}>
                        <img
                          src={product.productImage}
                          alt={product.name}
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                        />
                      </div>
                      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '4px' }}>
                        {product.shortName}
                      </p>
                      <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)' }}>
                        ${product.price.toFixed(2)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <section style={{ padding: '60px 0', background: 'var(--primary)' }}>
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8" style={{ textAlign: 'center' }}>
            {[
              { value: "25+", label: "Years Trusted" },
              { value: "1M+", label: "Families Helped" },
              { value: "4.9", label: "Star Rating" },
              { value: "30", label: "Minute Treatment" }
            ].map((stat, i) => (
              <div key={i} className="stat">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="section">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '560px', margin: '0 auto 64px' }}>
            <h2 style={{ marginBottom: '16px' }}>Find your solution</h2>
            <p style={{ fontSize: '1.0625rem' }}>
              Same trusted formula, different sizes. Choose the one that fits your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8" style={{ maxWidth: '960px', margin: '0 auto' }}>
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`product-card ${idx === 1 ? 'featured' : ''}`}
              >
                {idx === 1 && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--primary)',
                    color: 'var(--white)',
                    padding: '6px 16px',
                    borderRadius: '100px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    Most Popular
                  </div>
                )}

                <div className="product-image-wrapper">
                  <img src={product.productImage} alt={product.name} />
                </div>

                <h3 className="product-name">{product.shortName}</h3>
                <p className="product-meta">{product.size} · {product.treatments}</p>
                <p className="product-price">${product.price.toFixed(2)}</p>

                <Link to={`/products/${product.slug}`} className="btn-primary w-full">
                  View Product
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '560px', margin: '0 auto 64px' }}>
            <h2 style={{ marginBottom: '16px' }}>Simple 4-step process</h2>
            <p style={{ fontSize: '1.0625rem' }}>
              No complicated procedures. Just spray, wait, comb, and done.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-10" style={{ maxWidth: '960px', margin: '0 auto' }}>
            {[
              { step: "1", title: "Apply", desc: "Spray onto dry hair from scalp to ends" },
              { step: "2", title: "Wait", desc: "Cover with cap for 30 minutes" },
              { step: "3", title: "Comb", desc: "Use nit comb to remove—they slide right off" },
              { step: "4", title: "Rinse", desc: "Shampoo as normal. You're done!" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="step"
              >
                <div className="step-number">{item.step}</div>
                <h4 className="step-title">{item.title}</h4>
                <p className="step-text">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', marginTop: '64px' }}>
            {[
              { icon: ShieldCheck, text: "Pesticide-Free" },
              { icon: Stethoscope, text: "Doctor Recommended" },
              { icon: Baby, text: "Safe for Babies" },
              { icon: Leaf, text: "Eco-Friendly" }
            ].map((badge, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--white)',
                padding: '12px 20px',
                borderRadius: '100px',
                border: '1px solid var(--gray-100)'
              }}>
                <badge.icon size={18} style={{ color: 'var(--primary)' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--gray-700)' }}>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '560px', margin: '0 auto 64px' }}>
            <h2 style={{ marginBottom: '16px' }}>Why enzymes work when pesticides fail</h2>
            <p style={{ fontSize: '1.0625rem' }}>
              Research shows 80% of lice are now resistant to pesticide treatments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="comparison-card negative"
            >
              <div className="comparison-header">
                <div className="comparison-icon negative">
                  <X size={20} />
                </div>
                <h3 className="comparison-title negative">Pesticide Treatments</h3>
              </div>
              <ul className="comparison-list negative">
                {[
                  "80% failure rate due to resistance",
                  "Contains neurotoxic chemicals",
                  "Not safe for young children",
                  "Requires multiple applications"
                ].map((item, i) => (
                  <li key={i}>
                    <X size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="comparison-card positive"
            >
              <div className="comparison-header">
                <div className="comparison-icon positive">
                  <CheckCircle2 size={20} />
                </div>
                <h3 className="comparison-title positive">Lice B Gone Enzymes</h3>
              </div>
              <ul className="comparison-list positive">
                {[
                  "Works on all lice including Super Lice",
                  "100% pesticide-free & non-toxic",
                  "Safe for infants & pregnant women",
                  "One 30-minute treatment"
                ].map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '560px', margin: '0 auto 64px' }}>
            <h2 style={{ marginBottom: '16px' }}>What people are saying</h2>
            <p style={{ fontSize: '1.0625rem' }}>
              Trusted by doctors, nurses, and families across America.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8" style={{ maxWidth: '960px', margin: '0 auto' }}>
            {reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="review-card"
              >
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="review-text">"{review.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">
                    <img src={`https://i.pravatar.cc/80?u=${review.name}`} alt={review.name} />
                  </div>
                  <div>
                    <p className="review-name">{review.name}</p>
                    <p className="review-title">{review.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div className="text-center" style={{ marginBottom: '48px' }}>
              <h2>Common questions</h2>
            </div>

            <div style={{ background: 'var(--white)', borderRadius: '16px', padding: '8px 32px', border: '1px solid var(--gray-100)' }}>
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item">
                  <div
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        color: 'var(--gray-400)',
                        flexShrink: 0,
                        transition: 'transform 0.2s',
                        transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)'
                      }}
                    />
                  </div>
                  {openFaq === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="faq-answer"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '100px 0', background: 'var(--primary)' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ maxWidth: '560px', margin: '0 auto' }}
          >
            <h2 style={{ color: 'var(--white)', marginBottom: '16px' }}>Ready to be lice-free?</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '32px', fontSize: '1.0625rem' }}>
              Join over 1 million families who trust Lice B Gone.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px' }}>
              <a
                href="#products"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--white)',
                  color: 'var(--primary)',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  textDecoration: 'none'
                }}
              >
                <ShoppingCart size={18} />
                Shop Now
              </a>
              <Link
                to="/products/institutional"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'transparent',
                  color: 'var(--white)',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                For Institutions
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
