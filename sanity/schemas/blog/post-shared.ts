import structureGroups from "@/sanity/config/sanity.structure-groups";
import { slugify } from "@/sanity/utils/base-lang-slug";

const postSharedSchema = {
	name: 'postShared',
	title: 'Blog Posts (Shared Data)',
	type: 'document',
	internationalization: false,
	structureGroup: structureGroups.shared,
	fields: [
		{
			name: 'title_internal',
			title: 'Internal Title',
			type: 'string',
			description: 'For internal identification only',
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: {
				source: 'title_internal',
				maxLength: 96,
				slugify,
			},
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'mainImage',
			title: 'Main Image',
			type: 'image',
			options: { hotspot: true },
			fields: [{ name: 'alt', title: 'Alternative Text', type: 'string' }],
		},
		{
			name: 'author',
			title: 'Author',
			type: 'reference',
			to: [{ type: 'author' }],
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'publishedAt',
			title: 'Published at',
			type: 'datetime',
			initialValue: () => new Date().toISOString(),
		},
	],
	preview: {
		select: {
			title: 'title_internal',
			media: 'mainImage',
		},
	},
};

export default postSharedSchema;
