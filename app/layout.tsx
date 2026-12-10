import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aerasea | Pemantauan Kualitas Air Budidaya dengan Aquanotes',
  description: 'Kenali Aquanotes SPOT dan Continuous dari PT Media Teknologi Celebes. Bandingkan pemantauan kualitas air, pilihan beli, sewa, dan kemitraan.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
