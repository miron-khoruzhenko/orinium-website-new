import { revalidatePath } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Тип для данных, которые мы ожидаем от вебхука (из Projection в Sanity)
type WebhookBody = {
  language?: string;
  type?: string;
  slug?: string;
}

export async function POST(request: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookBody>(
      request,
      process.env.SANITY_REVALIDATE_SECRET,
    )

    if (!isValidSignature) {
      console.error('[Revalidation] Invalid webhook signature');
      return new Response('Invalid secret', { status: 401 })
    }

    const { language, type, slug } = body ?? {};
    console.log(`[Revalidation] Webhook received: type=${type}, language=${language}, slug=${slug}`);

    // Если изменилась любая секция главной страницы, ревалидируем главную для этого языка
    if (type?.endsWith('Section') && language) {
      const path = `/${language}`;
      revalidatePath(path);
      console.log(`[Revalidation] Revalidated homepage: ${path}`);
      return NextResponse.json({ revalidated: true, path });
    }

    // Если изменился конкретный проект, ревалидируем его страницу и главную
    if (type === 'project' && language && slug) {
      const projectPath = `/${language}/projects/${slug}`;
      const homePath = `/${language}`;
      revalidatePath(projectPath);
      revalidatePath(homePath);
      console.log(`[Revalidation] Revalidated project: ${projectPath} + homepage: ${homePath}`);
      return NextResponse.json({ revalidated: true, paths: [projectPath, homePath] });
    }

    // Если изменилась страница команды
    if (type === 'teamPage' && language) {
      const path = `/${language}/team`;
      revalidatePath(path);
      console.log(`[Revalidation] Revalidated team page: ${path}`);
      return NextResponse.json({ revalidated: true, path });
    }

    // Если изменились language-independent документы (teamMember, partner),
    // ревалидируем все локали
    if (type === 'teamMember' || type === 'partner') {
      const paths = ['en', 'ru', 'tr'];
      paths.forEach(lang => {
        revalidatePath(`/${lang}`);
        if (type === 'teamMember') {
          revalidatePath(`/${lang}/team`);
        }
      });
      console.log(`[Revalidation] Revalidated shared data (${type}) for all locales`);
      return NextResponse.json({ revalidated: true, type, allLocales: true });
    }

    // Fallback: если тип не распознан, но есть язык — ревалидируем главную
    if (language) {
      const path = `/${language}`;
      revalidatePath(path);
      console.log(`[Revalidation] Fallback: revalidated ${path} for unknown type: ${type}`);
      return NextResponse.json({ revalidated: true, path, fallback: true });
    }

    console.log(`[Revalidation] No matching path to revalidate: type=${type}, language=${language}`);
    return NextResponse.json({ revalidated: false, message: 'No matching path to revalidate' });

  } catch (error: any) {
    console.error('[Revalidation] Error:', error);
    return new Response(error.message, { status: 500 })
  }
}