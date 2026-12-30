import type { ProjectPageContent } from '@/types';
import { etsyListingConnectorPage } from './etsy-listing-connector';

/** In-depth page content by project slug. Add a file and a line here to give a project a page. */
export const projectPages: Record<string, ProjectPageContent | undefined> = {
  [etsyListingConnectorPage.slug]: etsyListingConnectorPage,
};
