import { ServicePage, serviceMetadata } from '@/components/pages/ServicePage';
import { ar } from '@/content';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ar.services.items.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props) => serviceMetadata(ar, (await params).id);

export default async function Page({ params }: Props) {
  return <ServicePage t={ar} id={(await params).id} />;
}
