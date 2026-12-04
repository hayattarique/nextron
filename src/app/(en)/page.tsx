import { HomePage } from '@/components/pages/HomePage';
import { en, pageMetadata } from '@/content';

export const metadata = pageMetadata(en, (t) => t.home, en.meta.title, en.meta.description);

export default function Page() {
  return <HomePage t={en} />;
}
