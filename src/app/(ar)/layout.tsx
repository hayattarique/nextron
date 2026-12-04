import { Alexandria } from 'next/font/google';
import '../globals.css';
import { Document } from '@/components/layout/Document';
import { ar } from '@/content';

export { metadata, viewport } from '@/components/layout/Document';

const font = Alexandria({ subsets: ['arabic', 'latin'], variable: '--font-site', display: 'swap' });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document t={ar} fontClass={font.variable}>{children}</Document>;
}
