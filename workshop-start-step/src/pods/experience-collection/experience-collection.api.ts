import client from '#lib/client.ts';
import type { ExperienceSection } from './experience-collection.model';

export const getExperienceCollection = async () =>
  await client.getContent<ExperienceSection>({
    contentType: 'ExperienceSection',
    includeRelatedContent: true,
  });
