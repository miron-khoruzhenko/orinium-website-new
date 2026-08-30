import { groq } from 'next-sanity';

// ✅ Определяем и экспортируем наш главный запрос для домашней страницы
export const HOME_PAGE_QUERY = groq`
  {
    "hero": *[_type == "heroSection" && language == $lang][0],
    "about": *[_type == "aboutSection" && language == $lang][0] {
      ...,
      "imageUrl": *[_type == "aboutSectionShared"][0].image.asset->url,
      "imageAlt": *[_type == "aboutSectionShared"][0].image.alt
    },
    "rnd": *[_type == "rndSection" && language == $lang][0],
    "projectSection": *[_type == "projectSection" && language == $lang][0] {
      title,
      subtitle,
      "projects": featuredProjects[]->{
        _id,
        "slug": slug.current,
        "name": project_name,
        "imageUrl": image.asset->url,
        "imageAlt": image.alt,
        "title": *[_type == "projectLocalized" && project_ref._ref == ^._id && language == $lang][0].project_title,
        "subtitle": *[_type == "projectLocalized" && project_ref._ref == ^._id && language == $lang][0].project_subtitle,
        "content": *[_type == "projectLocalized" && project_ref._ref == ^._id && language == $lang][0].content
      }
    },

    "partners": *[_type == "partnersSection" && language == $lang][0] {
      title,
      subtitle,
      partners[]->{ // Дереференс на partner документы (не-i18n)
        name,
        website,
        "logoUrl": logo.asset->url,
        "logoAlt": logo.alt
      }
    },
    
    "team": *[_type == "teamSection" && language == $lang][0] {
      title,
      subtitle,
      founders[]{ // Проходим по каждому основателю
        name,
        status,
        "profilePictureUrl": profilePicture.asset->url,
        "alt": profilePicture.alt
      },
      leads[]{ // Проходим по каждому лиду
        name,
        status,
        "profilePictureUrl": profilePicture.asset->url,
        "alt": profilePicture.alt
      }
    }
  }
`;

export const POSTS_QUERY = groq`
  *[_type == "postLocalized" && language == $lang] | order(post_ref->publishedAt desc) {
    _id,
    title,
    excerpt,
    "slug": post_ref->slug.current,
    "mainImageUrl": post_ref->mainImage.asset->url,
    "mainImageAlt": post_ref->mainImage.alt,
    "publishedAt": post_ref->publishedAt
  }
`;

// ✅ Запрос для получения ОДНОГО поста по его slug
export const POST_BY_SLUG_QUERY = groq`
  *[_type == "postLocalized" && language == $lang && post_ref->slug.current == $slug][0] {
    _id,
    title,
    body[]{
      ..., // Получаем все поля для всех блоков
      _type == "image" => {
        "imageUrl": asset->url,
        "alt": alt,
        "caption": caption
      }
    },
    "slug": post_ref->slug.current,
    "mainImageUrl": post_ref->mainImage.asset->url,
    "mainImageAlt": post_ref->mainImage.alt,
    "publishedAt": post_ref->publishedAt,
    "author": post_ref->author->{
      name,
      "pictureUrl": picture.asset->url
    }
  }
`;

// ✅ Запрос для страницы команды /team
// teamMember документы дереференсятся через member->
const MEMBER_PROJECTION = `{
  role,
  member->{
    _id,
    name,
    "profilePictureUrl": profilePicture.asset->url,
    "profilePictureAlt": profilePicture.alt,
    socials
  }
}`;

export const TEAM_PAGE_QUERY = groq`
  *[_type == "teamPage" && language == $lang][0] {
    title,
    subtitle,
    foundersTitle,
    founders[] ${MEMBER_PROJECTION},
    departmentsTitle,
    departments[] {
      name,
      leader ${MEMBER_PROJECTION},
      members[] ${MEMBER_PROJECTION}
    }
  }
`;