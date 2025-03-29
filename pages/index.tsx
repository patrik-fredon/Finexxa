import { motion } from 'framer-motion';
import Head from 'next/head';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';

// Animation variants for sections
const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

// Staggered children animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>Finexxa Cleaning Services | Professional Cleaning Solutions</title>
        <meta name="description" content="Finexxa provides professional cleaning services for homes and businesses. Our expert team delivers spotless results with eco-friendly solutions." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />

        {/* Open Graph / Social Media Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://finexxa.com" />
        <meta property="og:title" content="Finexxa Cleaning Services | Professional Cleaning Solutions" />
        <meta property="og:description" content="Professional cleaning services for homes and businesses. Expert team, spotless results, eco-friendly solutions." />
        <meta property="og:image" content="https://finexxa.com/og-image.jpg" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Finexxa Cleaning Services | Professional Cleaning Solutions" />
        <meta name="twitter:description" content="Professional cleaning services for homes and businesses. Expert team, spotless results, eco-friendly solutions." />
        <meta name="twitter:image" content="https://finexxa.com/twitter-image.jpg" />

        {/* Additional SEO tags */}
        <meta name="keywords" content="cleaning services, professional cleaning, home cleaning, office cleaning, eco-friendly cleaning, commercial cleaning, residential cleaning" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://finexxa.com" />

        {/* Preload critical assets */}
        <link rel="preload" href="/cleaning-hero.jpg" as="image" />
        <link rel="preload" href="/cleaning-pattern.svg" as="image" />
      </Head>

      {/* JSON-LD structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Finexxa Cleaning Services",
            "image": "https://finexxa.com/og-image.jpg",
            "url": "https://finexxa.com",
            "telephone": "(555) 123-4567",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "123 Cleaning Avenue, Suite 456",
              "addressLocality": "Sparkle City",
              "addressRegion": "SC",
              "postalCode": "78901",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 40.7128,
              "longitude": -74.0060
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "08:00",
                "closes": "18:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "09:00",
                "closes": "16:00"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/finexxacleaning",
              "https://www.instagram.com/finexxacleaning",
              "https://twitter.com/finexxacleaning"
            ]
          })
        }}
      />

      <Header />

      <main className="overflow-hidden">
        <section id="hero" className="relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
          >
            <Hero />
          </motion.div>
        </section>

        <section id="about" className="relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
          >
            <About />
          </motion.div>
        </section>

        <section id="services" className="relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            <Services />
          </motion.div>
        </section>

        <section id="contact" className="relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
          >
            <Contact />
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
