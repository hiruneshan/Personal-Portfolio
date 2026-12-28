import Head from 'next/head';
import { VT323, Share_Tech_Mono } from 'next/font/google';
import '../styles/globals.css';

// Self-hosted at build time: no render-blocking Google Fonts request.
const pixel = VT323({ weight: '400', subsets: ['latin'], variable: '--font-pixel' });
const mono = Share_Tech_Mono({ weight: '400', subsets: ['latin'], variable: '--font-mono' });

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Hiru Wijemanne | Portfolio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Hiru Wijemanne, a Toronto-based new grad building backend systems, full-stack apps and AI tools." />
        <link rel="icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <style jsx global>{`
        :root { --font-pixel: ${pixel.style.fontFamily}; --font-mono: ${mono.style.fontFamily}; }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
