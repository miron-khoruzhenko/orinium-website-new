import structureGroups from "@/sanity/config/sanity.structure-groups";
import { slugify } from "@/sanity/utils/base-lang-slug";
import { imageRatioValidation } from "@/sanity/utils/image-validator";

const projectSharedSchema = {
	name: 'projectShared',
	title: 'Projects (Shared Data)',
	type: 'document',
	internationalization: false,
	structureGroup: structureGroups.shared,
	fields: [
		{
			name: 'project_name',
			title: 'Internal Project Name',
			type: 'string',
			validation: (Rule: any) => Rule.required().min(2).max(100),
		},
		{
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: {
				source: 'project_name',
				maxLength: 96,
				slugify,
			},
			validation: (Rule: any) => Rule.required(),
		},
		{
			name: 'image',
			title: 'Project Image',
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
			validation: imageRatioValidation({ width: 600, height: 400 })
		},
	],
	preview: {
		select: {
			title: 'project_name',
			media: 'image',
		},
	},
}

export default projectSharedSchema;
