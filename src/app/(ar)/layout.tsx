import { Alexandria } from 'next/font/google';
import '../globals.css';
import { Document, documentMetadata } from '@/components/layout/Document';
import { ar } from '@/content';

export { viewport } from '@/components/layout/Document';

export const metadata = documentMetadata(ar);

const font = Alexandria({ subsets: ['arabic', 'latin'], variable: '--font-site', display: 'swap' });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document t={ar} fontClass={font.variable}>{children}</Document>;
}
