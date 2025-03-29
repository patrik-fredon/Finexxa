import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document';
import Script from 'next/script';

export default function MyDocument() {
  return (
    <Html lang="en">
      <Head>
        {/* Character Set */}
        <meta charSet="utf-8" />

        {/* Primary Meta Tags */}
        <meta name="description" content="Finexxa - Professional Cleaning Services for Homes and Businesses" />
        <meta name="keywords" content="cleaning, professional cleaning, home cleaning, business cleaning, janitorial services" />
        <meta name="author" content="Finexxa Cleaning Services" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Preconnect to origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Fonts Preloading */}
        <link
          rel="preload"
          href="/fonts/inter-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://finexxa.com/" />
        <meta property="og:title" content="Finexxa - Professional Cleaning Services" />
        <meta property="og:description" content="Professional cleaning services for homes and businesses. Quality, reliability, and attention to detail." />
        <meta property="og:image" content="https://finexxa.com/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://finexxa.com/" />
        <meta property="twitter:title" content="Finexxa - Professional Cleaning Services" />
        <meta property="twitter:description" content="Professional cleaning services for homes and businesses. Quality, reliability, and attention to detail." />
        <meta property="twitter:image" content="https://finexxa.com/twitter-image.jpg" />

        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </Head>
      <body>
        <Main />
        <NextScript />

        {/* Structured Data for SEO */}
        <Script
          id="schema-structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              'name': 'Finexxa Cleaning Services',
              'image': 'https://finexxa.com/logo.jpg',
              'description': 'Professional cleaning services for homes and businesses.',
              'address': {
                '@type': 'PostalAddress',
                'streetAddress': '123 Cleaning Avenue',
                'addressLocality': 'Cleantown',
                'addressRegion': 'CT',
                'postalCode': '12345',
                'addressCountry': 'US'
              },
              'telephone': '+1-123-456-7890',
              'priceRange': '$$',
              'openingHoursSpecification': [
                {
                  '@type': 'OpeningHoursSpecification',
                  'dayOfWeek': [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday'
                  ],
                  'opens': '08:00',
                  'closes': '18:00'
                }
              ]
            })
          }}
        />
      </body>
    </Html>
  );
}

// This function is still needed for custom document initialization
MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const initialProps = await Document.getInitialProps(ctx);
  return { ...initialProps };
};
