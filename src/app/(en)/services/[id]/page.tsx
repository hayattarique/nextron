import { ServicePage, serviceMetadata } from '@/components/pages/ServicePage';
import { en } from '@/content';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => en.services.items.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => serviceMetadata(en, (await params).id);

export default async function Page({ params }: Props) {
  return <ServicePage t={en} id={(await params).id} />;
}
