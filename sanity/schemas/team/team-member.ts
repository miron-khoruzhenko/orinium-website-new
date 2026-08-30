// Схема участника команды — НЕ интернационализированная.
// Имя, фото и соц. сети не зависят от языка.
import structureGroups from "@/sanity/config/sanity.structure-groups";

const teamMemberSchema = {
	name: 'teamMember',
	title: 'Team Members',
	type: 'document',
	structureGroup: structureGroups.shared,
	internationalization: false,
	fields: [
		{
			name: 'name',
			title: 'Full Name',
			type: 'string',
			validation: (Rule: any) => Rule.required().min(2).max(100),
		},
		{
			name: 'profilePicture',
			title: 'Profile Picture',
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
			name: 'socials',
			title: 'Social Links',
			type: 'object',
			fields: [
				{
					name: 'github',
					title: 'GitHub',
					type: 'url',
					validation: (Rule: any) => Rule.uri({ scheme: ['https'] }),
				},
				{
					name: 'linkedin',
					title: 'LinkedIn',
					type: 'url',
					validation: (Rule: any) => Rule.uri({ scheme: ['https'] }),
				},
				{
					name: 'x',
					title: 'X (Twitter)',
					type: 'url',
					validation: (Rule: any) => Rule.uri({ scheme: ['https'] }),
				},
				{
					name: 'instagram',
					title: 'Instagram',
					type: 'url',
					validation: (Rule: any) => Rule.uri({ scheme: ['https'] }),
				},
			],
		},
	],
	preview: {
		select: {
			title: 'name',
			media: 'profilePicture',
		},
	},
};

export default teamMemberSchema;
