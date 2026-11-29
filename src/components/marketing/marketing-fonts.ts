import localFont from 'next/font/local';

// Local fonts (npm packages): the production build must not download Google Fonts.

export const marketingDisplay = localFont({
  src: '../../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
  variable: '--font-marketing-display',
  weight: '200 800',
  display: 'swap',
});

export const marketingSans = localFont({
  src: '../../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2',
  variable: '--font-marketing-sans',
  weight: '100 900',
  display: 'swap',
});

export const marketingMono = localFont({
  src: [
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2', weight: '600', style: 'normal' }
  ],
  variable: '--font-marketing-mono',
  display: 'swap',
});

/** All three font variables, for the element that hosts a marketing surface. */
export const marketingFontVariables = `${marketingDisplay.variable} ${marketingSans.variable} ${marketingMono.variable}`;
