import languageField from "@/sanity/config/sanity.language";
import structureGroups from "@/sanity/config/sanity.structure-groups";

const projectLocalizedSchema = {
	name: 'projectLocalized',
	title: 'Projects (Translations)',
	type: 'document',
	internationalization: true,
	structureGroup: structureGroups.list,
	fields: [
		{
			// should match 'languageField' plugin configuration setting, if customized
			name: languageField,
			type: 'string',
			readOnly: true,
			hidden: true,
		},
		{
			name: 'project_ref',
			title: 'Project Reference',
			type: 'reference',
			to: [{ type: 'projectShared' }],
			validation: (Rule: any) => Rule.required(),
			description: 'Link to the shared project data (image, slug)'
		},
		{
			name: 'project_title',
			title: 'Project Title',
			type: 'string',
			validation: (Rule: any) => Rule.required().min(2).max(100),
		},
		{
			name: 'project_subtitle',
			title: 'Project Subtitle',
			type: 'string',
		},
		{
			name: 'content',
			title: 'Content',
			type: 'array',
			of: [{ type: 'block' }],
		},
	],
	preview: {
		select: {
			title: 'project_title',
			subtitle: 'project_ref.project_name',
		},
	},
}

export default projectLocalizedSchema;
