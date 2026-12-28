import { defineQuery } from "next-sanity";

export const settingsQuery = defineQuery(`*[_type == "settings"][0]`);

const postFields = /* groq */ `
  _id,
  "status": select(_originalId in path("drafts.**") => "draft", "published"),
  "title": coalesce(title, "Untitled"),
  "slug": slug.current,
  excerpt,
  coverImage,
  images,
  youtube,
  "date": coalesce(date, _updatedAt),
  "author": author->{firstName, lastName, picture},
`;

const projectFields = /* groq */ `
  _id,
  "status": select(_originalId in path("drafts.**") => "draft", "published"),
  "title": coalesce(title, "Untitled"),
  "slug": slug.current,
  excerpt,
  technicalSummary,
  technologies,
  coverImage,
  hoverGif,
  images,
  icon,
  externalLinkLabel,
  externalLinkUrl,
  youtube,
  "date": coalesce(date, _updatedAt),
  "author": author->{firstName, lastName, picture},
`;

const galleryFields = /* groq */ `
  _id,
  _type,
  asset {
    _ref,
    _type,
    _weak,
  },
  hotspot,
  crop,
  title,
  description,
  image {
    _type,
    asset {
      _ref,
      _type,
      _weak,
    },
    hotspot,
    crop,
  },
  alt,
  caption,
  credit
`;

const certicateFields = /* groq */ `
  _id,
  _type,
  asset {
    _ref,
    _type,
    _weak,
  },
  hotspot,
  title,
  crop,
  description,
  image {
    _type,
    asset {
      _ref,
      _type,
      _weak,
    },
    hotspot,
    crop,
  },
  alt,
  caption,
  credit
`;

const experienceFields = /* groq */ `
  _id,
  role,
  company,
  duration,
  description,
  previewImage {
    _type,
    asset { _ref, _type, _weak },
    hotspot,
    crop,
    alt,
  },
  icon {
    _type,
    asset {
      _ref,
      _type,
      _weak,
    },
    hotspot,
    crop,
  },
  responsibilities,
  technologies,
  link
`;

const techStackFields = /* groq */ `
  title,
  description,
  image {
    _type,
    asset {
      _ref,
      _type,
      _weak,
    },
    hotspot,
    crop,
  },
`;

const linkReference = /* groq */ `
  _type == "link" => {
    "page": page->slug.current,
    "post": post->slug.current,
    "project": project->slug.current
  }
`;

const aboutSettingsFields = /* groq */ `
  about {
    eyebrow,
    heading,
    description,
    primaryAction {
      label,
      link {
        ...,
        ${linkReference}
      }
    },
    secondaryAction {
      label,
      link {
        ...,
        ${linkReference}
      }
    },
    socialLinks[] {
      _key,
      label,
      link {
        ...,
        ${linkReference}
      }
    },
    contactCta {
      eyebrow,
      heading,
      text,
      primaryButtonText,
      primaryLink {
        ...,
        ${linkReference}
      },
      secondaryButtonText,
      secondaryLink {
        ...,
        ${linkReference}
      }
    },
    timelineTitle,
    timelineItems[] {
      _key,
      date,
      title,
      impact,
      outcomes,
      image {
        _type,
        asset {
          _ref,
          _type,
          _weak,
        },
        hotspot,
        crop,
        alt,
      },
      link {
        ...,
        ${linkReference}
      },
    }
  }
`;

export const aboutSettingsQuery = defineQuery(`
  *[_type == "settings"][0]{
    ${aboutSettingsFields}
  }
`);

export const testimoniesQuery = defineQuery(`
  *[_type == "testimonies"][0]{
    sectionTitle,
    items[] {
      _key,
      title,
      subtitle,
      subtitleIcon {
        _type,
        asset {
          _ref,
          _type,
          _weak,
        },
        alt,
      },
      description,
      images[] {
        _type,
        asset {
          _ref,
          _type,
          _weak,
        },
        hotspot,
        crop,
        alt,
      }
    }
  }
`);

const linkFields = /* groq */ `
  link {
      ...,
      ${linkReference}
      }
`;

export const getPageQuery = defineQuery(`
  *[_type == 'page' && slug.current == $slug][0]{
    _id,
    _type,
    name,
    slug,
    heading,
    subheading,
    "pageBuilder": pageBuilder[]{
      ...,
      _type == "callToAction" => {
        ${linkFields},
      },
      _type == "infoSection" => {
        content[]{
          ...,
          markDefs[]{
            ...,
            ${linkReference}
          }
        }
      },
    },
  }
`);

export const sitemapData = defineQuery(`
  *[_type == "project" || _type == "page" || _type == "post" && defined(slug.current)] | order(_type asc) {
    "slug": slug.current,
    _type,
    _updatedAt,
  }
`);

export const sitemapDataProject = defineQuery(`
  *[_type == "page" || _type == "project" && defined(slug.current)] | order(_type asc) {
    "slug": slug.current,
    _type,
    _updatedAt,
  }
`);

export const allPostsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(date desc, _updatedAt desc) {
    ${postFields}
  }
`);

export const allProjectsQuery = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(date desc, _updatedAt desc) {
    ${projectFields}
  }
`);

export const allGalleryImagesQuery = defineQuery(`
  *[_type == "gallery"][0...100] {
    ${galleryFields}
  }
`);

export const allCertificateQuery = defineQuery(`
  *[_type == "certificates"][0...20] {
    ${certicateFields}
  }
`);

export const allExperienceQuery = defineQuery(`
  *[_type == "experience"] | order(duration desc) {
    ${experienceFields}
  }
`);

export const allTechStackQuery = defineQuery(`
  *[_type == "techStack"] | order(title asc) {
    ${techStackFields}
  }
`);

// Lightweight lists (title/slug only, no images) — power the chatbot's
// project/experience picker so it doesn't drag full entry payloads along.
export const chatProjectListQuery = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(date desc, _updatedAt desc) {
    "title": coalesce(title, "Untitled"),
    "slug": slug.current,
  }
`);

export const chatExperienceListQuery = defineQuery(`
  *[_type == "experience"] | order(duration desc) {
    role,
    company,
    duration,
  }
`);

export const morePostsQuery = defineQuery(`
  *[_type == "post" && _id != $skip && defined(slug.current)] | order(date desc, _updatedAt desc) [0...$limit] {
    ${postFields}
  }
`);

export const moreProjectQuery = defineQuery(`
  *[_type == "project" && _id != $skip && defined(slug.current)] | order(date desc, _updatedAt desc) [0...$limit] {
    ${projectFields}
  }
`);

export const postQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug] [0] {
    content[]{
    ...,
    markDefs[]{
      ...,
      ${linkReference}
    }
  },
    ${postFields}
  }
`);

export const projectQuery = defineQuery(`
  *[_type == "project" && slug.current == $slug] [0] {
    content[]{
    ...,
    markDefs[]{
      ...,
      ${linkReference}
    }
  },
    ${projectFields}
  }
`);

export const postPagesSlugs = defineQuery(`
  *[_type == "post" && defined(slug.current)]
  {"slug": slug.current}
`);

export const projectPagesSlugs = defineQuery(`
  *[_type == "project" && defined(slug.current)]
  {"slug": slug.current}
`);

export const pagesSlugs = defineQuery(`
  *[_type == "page" && defined(slug.current)]
  {"slug": slug.current}
`);
