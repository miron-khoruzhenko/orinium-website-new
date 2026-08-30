import { locales } from '@/i18n/locale-list';
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
	const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

	// Главная страница для каждой локали
	const homePages = locales.map((locale) => ({
		url: `${siteUrl}/${locale}`,
		lastModified: new Date(),
	}));

	// Страница команды для каждой локали
	const teamPages = locales.map((locale) => ({
		url: `${siteUrl}/${locale}/team`,
		lastModified: new Date(),
	}));

	return [...homePages, ...teamPages];
}