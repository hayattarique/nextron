import { ar } from '@/content';
import { manifestResponse } from '@/lib/web-app';

export const dynamic = 'force-static';

export const GET = () => manifestResponse(ar);
