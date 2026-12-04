import type { StaticImageData } from 'next/image';
import calibration from './service-calibration.webp';
import installation from './service-installation.webp';
import loop from './service-loop.webp';
import maintenance from './service-maintenance.webp';
import manpower from './service-manpower.webp';
import switchgear from './service-switchgear.webp';

/**
 * One image per service. `position` keeps the subject in view when the image is cropped.
 * Photos are from pexels.com under the Pexels licence, in this order:
 * 30223853, 8940468, 14319099, 4440143, 21812146, 257736.
 */
export const serviceImages: Record<string, { src: StaticImageData; position: string }> = {
  'manpower-supply': { src: manpower, position: 'object-center' },
  'calibration-services': { src: calibration, position: 'object-[65%_50%]' },
  'loop-checking': { src: loop, position: 'object-[62%_50%]' },
  'maintenance-breakdown': { src: maintenance, position: 'object-center' },
  'electrical-manpower': { src: switchgear, position: 'object-center' },
  'electrical-installation': { src: installation, position: 'object-[42%_50%]' },
};
