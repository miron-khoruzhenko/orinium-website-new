// Секция партнёров — интернационализированная.
// Содержит только переводимые заголовки и ссылки на partner документы (не-i18n).
import structureGroups from "@/sanity/config/sanity.structure-groups";

const partnersSectionSchema = {
	name: 'partnersSection',
	title: 'Partners Section',
	type: 'document',
	structureGroup: structureGroups.singleton,
	internationalization: true,
	fields: [
		{
			name: 'language',
			type: 'string',
			readOnly: true,
			hidden: true,
		},
		{
			name: 'title',
			title: 'Title',
			type: 'string',
		},
		{
			name: 'subtitle',
			title: 'Subtitle',
			type: 'string',
		},
		{
			name: 'partners',
			title: 'Partners',
			type: 'array',
			of: [
				{
					type: 'reference',
					to: [{ type: 'partner' }],
				},
			],
		}
	],
};

export default partnersSectionSchema;