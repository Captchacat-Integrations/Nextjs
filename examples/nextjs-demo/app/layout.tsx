import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Captchacat Next.js Demo',
  description: 'Demo application for Captchacat React integration',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
