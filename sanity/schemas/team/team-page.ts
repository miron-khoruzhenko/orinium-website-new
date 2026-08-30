// Схема страницы команды — интернационализированная.
// Содержит иерархию департаментов с ссылками на teamMember (не-i18n).
// Переводимые поля: title, subtitle, названия департаментов, роли участников.
import structureGroups from "@/sanity/config/sanity.structure-groups";

// Переиспользуемый объект: ссылка на участника + его роль (переводимая)
const memberWithRole = {
	type: 'object',
	fields: [
		{
			name: 'member',
			title: 'Team Member',
			type: 'reference',
			to: [{ type: 'teamMember' }],
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'role',
			title: 'Role / Title',
			type: 'string',
			description: 'Translated role title, e.g. "Elektronik Lideri" / "Electronics Lead"',
		},
	],
	preview: {
		select: {
			title: 'member.name',
			subtitle: 'role',
			media: 'member.profilePicture',
		},
	},
};

const teamPageSchema = {
	name: 'teamPage',
	title: 'Team Page',
	type: 'document',
	structureGroup: structureGroups.page,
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
			title: 'Page Title',
			type: 'string',
		},
		{
			name: 'subtitle',
			title: 'Subtitle',
			type: 'string',
		},
		// --- Секция основателей ---
		{
			name: 'foundersTitle',
			title: 'Founders Section Title',
			type: 'string',
			description: 'e.g. "Kurucular" / "Founders" / "Основатели"',
		},
		{
			name: 'founders',
			title: 'Founders',
			type: 'array',
			of: [memberWithRole],
		},
		// --- Секция департаментов ---
		{
			name: 'departmentsTitle',
			title: 'Departments Section Title',
			type: 'string',
			description: 'e.g. "Departmanlar" / "Departments" / "Департаменты"',
		},
		{
			name: 'departments',
			title: 'Departments',
			type: 'array',
			of: [
				{
					type: 'object',
					fields: [
						{
							name: 'name',
							title: 'Department Name',
							type: 'string',
							description: 'e.g. "Elektronik" / "Electronics"',
							validation: (Rule: any) => Rule.required(),
						},
						{
							name: 'leader',
							title: 'Department Leader',
							...memberWithRole,
						},
						{
							name: 'members',
							title: 'Members',
							type: 'array',
							of: [memberWithRole],
						},
					],
					preview: {
						select: {
							title: 'name',
							subtitle: 'leader.member.name',
						},
					},
				},
			],
		},
	],
};

export default teamPageSchema;
