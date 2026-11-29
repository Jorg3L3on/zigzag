import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { AppToaster } from '@/components/app-toaster';
import { Providers } from '@/components/providers';
import { TEXT_SIZE_INIT_SCRIPT } from '@/lib/text-size';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeColorMeta } from '@/components/theme-color-meta';
import { NetworkStatusBanner } from '@/components/network-status-banner';
import { PwaInstallBanner } from '@/components/pwa-install-banner';
import { AppSerwistProvider } from '@/components/serwist-provider';
import './globals.css';

const geistSans = localFont({
  src: '../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'swap',
});

const geistMono = localFont({
  src: '../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'ZigZag',
  description: 'Gestión de tickets de servicio multi-empresa',
  robots: {
    index: false,
    follow: false,
  },
  appleWebApp: {
    capable: true,
    title: 'ZigZag',
    // Keep solid browser chrome; safe-area headers are not verified for translucent iOS status bars yet.
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      {
        url: '/icons/icon-512-maskable.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    // /favicon.ico is linked by the src/app/favicon.ico file convention.
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEXT_SIZE_INIT_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeColorMeta />
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Providers>
              <AppSerwistProvider>
                <NetworkStatusBanner />
                <PwaInstallBanner />
                {children}
                <AppToaster />
              </AppSerwistProvider>
            </Providers>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
