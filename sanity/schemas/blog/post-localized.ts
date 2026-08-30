import languageField from "@/sanity/config/sanity.language";
import structureGroups from "@/sanity/config/sanity.structure-groups";

const postLocalizedSchema = {
	name: 'postLocalized',
	title: 'Blog Posts (Translations)',
	type: 'document',
	internationalization: true,
	structureGroup: structureGroups.list,
	fields: [
		{
			name: languageField,
			type: 'string',
			readOnly: true,
			hidden: true,
		},
		{
			name: 'post_ref',
			title: 'Post Reference',
			type: 'reference',
			to: [{ type: 'postShared' }],
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'title',
			title: 'Title',
			type: 'string',
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'excerpt',
			title: 'Excerpt',
			description: 'Краткое описание для превью и SEO',
			type: 'text',
			rows: 3,
		},
		{
			name: 'body',
			title: 'Body',
			type: 'array',
			of: [
				{
					type: 'block'
				},
				{
					type: 'image',
					options: { hotspot: true },
					fields: [
						{
							name: 'alt',
							title: 'Alternative Text',
							type: 'string',
							validation: (Rule: any) => Rule.required(),
						},
						{
							name: 'caption',
							title: 'Caption',
							type: 'string',
						},
					]
				},
				{ type: 'code' },
			],
		},
	],
	preview: {
		select: {
			title: 'title',
			subtitle: 'post_ref.title_internal',
		},
	},
};

export default postLocalizedSchema;
