// Схема партнёра — НЕ интернационализированная.
// Логотип и ссылка на сайт не зависят от языка.
import structureGroups from "@/sanity/config/sanity.structure-groups";

const partnerSchema = {
	name: 'partner',
	title: 'Partners',
	type: 'document',
	structureGroup: structureGroups.shared,
	internationalization: false,
	fields: [
		{
			name: 'name',
			title: 'Partner Name',
			type: 'string',
			validation: (Rule: any) => Rule.required(),
			description: 'Internal name for identification (e.g. "Yıldız Technical University")',
		},
		{
			name: 'logo',
			title: 'Logo',
			type: 'image',
			options: {
				hotspot: true,
			},
			fields: [
				{
					name: 'alt',
					title: 'Alternative Text',
					type: 'string',
				},
			],
		},
		{
			name: 'website',
			title: 'Website URL',
			type: 'url',
		},
	],
	preview: {
		select: {
			title: 'name',
			media: 'logo',
		},
	},
};

export default partnerSchema;
