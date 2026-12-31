import type { Metadata, Viewport } from 'next';
import './globals.css';
import './styles/home.css';
import './styles/archive.css';
import './styles/sections.css';
import './styles/case.css';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import SiteHeader from '@/components/SiteHeader';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    'طراحی سایت اختصاصی',
    'طراحی وب سایت',
    'طراحی UI UX',
    'طراحی سه بعدی وب',
    'Spline',
    'WebGL',
    'GSAP',
    'اتوماسیون فرآیند',
    'طراحی فروشگاه اینترنتی',
    'طراحی بسته بندی',
    'سئو فنی',
    'نکست‌وبیو',
    'Nextwebio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: '/',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: 'نکست‌وبیو — استودیوی طراحی و توسعهٔ دیجیتال',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: true, address: false, email: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: SITE.themeColor,
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script
          // Marks JS as available before first paint so scroll-reveal styles can stay
          // hidden for animations while remaining visible without JavaScript.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }}
        />
      </head>
      <body>
        <Providers>
          <a className="skip-link" href="#main">
            پرش به محتوای اصلی
          </a>
          <SiteHeader />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
