import localFont from 'next/font/local';

// Local fonts (npm packages): the production build must not download Google Fonts.

export const loginDisplay = localFont({
  src: '../../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
  variable: '--font-login-display',
  weight: '200 800',
  display: 'swap',
});

export const loginSans = localFont({
  src: '../../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2',
  variable: '--font-login-sans',
  weight: '100 900',
  display: 'swap',
});

export const loginMono = localFont({
  src: [
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2', weight: '600', style: 'normal' }
  ],
  variable: '--font-login-mono',
  display: 'swap',
});
