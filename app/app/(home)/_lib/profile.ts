export type SanityLink = {
  linkType?: string;
  href?: string;
  page?: string | null;
  post?: string | null;
  project?: string | null;
  openInNewTab?: boolean;
};

export type AboutContent = {
  eyebrow?: string | null;
  heading?: string;
  description?: string | null;
  primaryAction?: { label?: string | null; link?: SanityLink | null } | null;
  secondaryAction?: { label?: string | null; link?: SanityLink | null } | null;
  socialLinks?: Array<{ label?: string; link?: SanityLink | null }> | null;
  contactCta?: {
    eyebrow?: string | null;
    heading?: string;
    text?: string | null;
    primaryButtonText?: string | null;
    primaryLink?: SanityLink | null;
    secondaryButtonText?: string | null;
    secondaryLink?: SanityLink | null;
  } | null;
  timelineTitle?: string | null;
  timelineItems?: Array<{
    _key?: string;
    date: string;
    title: string;
    impact?: string | null;
    outcomes?: string[] | null;
    image?: { asset?: { _ref?: string } | null; alt?: string | null } | null;
    link?: SanityLink | null;
  }> | null;
};

export function resolveLinkHref(link?: SanityLink | null): string | undefined {
  switch (link?.linkType) {
    case "page":
      return link.page ? `/${link.page}` : undefined;
    case "post":
      return link.post ? `/posts/${link.post}` : undefined;
    case "project":
      return link.project ? `/projects/${link.project}` : undefined;
    case "href":
      return link.href;
    default:
      return undefined;
  }
}
