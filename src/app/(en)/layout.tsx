import { Archivo } from 'next/font/google';
import '../globals.css';
import { Document, documentMetadata } from '@/components/layout/Document';
import { en } from '@/content';

export { viewport } from '@/components/layout/Document';

export const metadata = documentMetadata(en);

const font = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-site', display: 'swap' });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document t={en} fontClass={font.variable}>{children}</Document>;
}
