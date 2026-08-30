
import heroSectionSchema from './home/hero-section';
import aboutSectionSchema from './home/about-section';
import aboutSectionSharedSchema from './home/about-section-shared';
import rndSectionSchema from './home/rnd-section';
import projectSectionSchema from './home/project-section';
import partnersSectionSchema from './home/partners-section';
import teamSectionSchema from './home/team-schema';

import projectSharedSchema from './home/project-shared';
import projectLocalizedSchema from './home/project-localized';

import postSharedSchema from './blog/post-shared';
import postLocalizedSchema from './blog/post-localized';
import authorSchema from './blog/author-schema';

import teamMemberSchema from './team/team-member';
import teamPageSchema from './team/team-page';
import partnerSchema from './common/partner';

const schemas = [
  heroSectionSchema,
	aboutSectionSchema,
  aboutSectionSharedSchema,
  rndSectionSchema,
  projectSectionSchema,
  partnersSectionSchema,
  teamSectionSchema,

  projectSharedSchema,
  projectLocalizedSchema,

  postSharedSchema,
  postLocalizedSchema,
  authorSchema,
  
  teamMemberSchema,
  teamPageSchema,
  partnerSchema,
];

export default schemas;