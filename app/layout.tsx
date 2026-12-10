import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aerasea — Smart Aquaculture Monitoring Solutions',
  description: 'Aquanotes membantu budidaya lebih terukur melalui monitoring kualitas air yang praktis dan berbasis data.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
