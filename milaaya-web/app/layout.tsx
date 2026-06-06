import './globals.css';

export const metadata = {
  title: 'Milaaya Embroideries — Exotic Hand Embroidery & Beading',
  description:
    'Milaaya portrays itself through its exotic collection of hand embroideries and beading. Superior quality and unique designs that stand out from the rest.',
  keywords: 'milaaya, embroidery, hand embroidery, beading, luxury embroidery, exotic collection',
  openGraph: {
    title: 'Milaaya Embroideries',
    description:
      'Exotic collection of hand embroideries and beading. Superior quality and unique designs.',
    type: 'website',
    url: 'https://milaayaembroideries.com',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Cinzel:wght@400;500;600;700;900&family=Inter:wght@100;200;300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
