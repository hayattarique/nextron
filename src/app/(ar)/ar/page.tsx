import { HomePage } from '@/components/pages/HomePage';
import { ar, pageMetadata } from '@/content';

export const metadata = pageMetadata(ar, (t) => t.home, ar.meta.title, ar.meta.description);

export default function Page() {
  return <HomePage t={ar} />;
}
