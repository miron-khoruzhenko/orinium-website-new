import schemas from "@/sanity/schemas";

// Только интернационализированные схемы передаются в плагин i18n.
// Схемы с internationalization: false (teamMember, partner) исключаются.
const schemaTypes = schemas
	.filter((schema: any) => schema.internationalization !== false)
	.map(schema => schema.name);

export default schemaTypes;