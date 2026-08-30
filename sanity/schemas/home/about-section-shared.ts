import structureGroups from "@/sanity/config/sanity.structure-groups";
import { imageRatioValidation } from "@/sanity/utils/image-validator";

const aboutSectionSharedSchema = {
	name: 'aboutSectionShared',
	title: 'About Section (Shared Image)',
	type: 'document',
	structureGroup: structureGroups.shared,
	internationalization: false,
	options: {
		singleton: true,
	},
	fields: [
		{
			name: 'title_internal',
			title: 'Internal Title',
			type: 'string',
			description: 'For internal identification only',
			initialValue: 'About Section Shared Data'
		},
		{
			name: 'image',
			title: 'Image',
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
			validation: imageRatioValidation({ width: 580, height: 330 })
		},
	],
};

export default aboutSectionSharedSchema;
