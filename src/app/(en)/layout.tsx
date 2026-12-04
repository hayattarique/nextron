import { Archivo } from 'next/font/google';
import '../globals.css';
import { Document } from '@/components/layout/Document';
import { en } from '@/content';

export { metadata, viewport } from '@/components/layout/Document';

const font = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-site', display: 'swap' });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document t={en} fontClass={font.variable}>{children}</Document>;
}
