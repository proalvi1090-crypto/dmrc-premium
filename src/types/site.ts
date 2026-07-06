export type SiteRecord = {
  url: string;
  final_url?: string;
  content_type?: string;
  title?: string;
  h1?: string[];
  description?: string;
  text?: string;
  images?: string[];
  links?: string[];
  forms?: string[];
  iframes?: string[];
};

export type SiteCrawl = {
  generated_at: string;
  count: number;
  records: SiteRecord[];
  failures: Array<{ url: string; error: string }>;
};

export type NavItem = {
  title: string;
  href: string;
  children?: NavItem[];
};

export type SearchResult = {
  href: string;
  title: string;
  excerpt: string;
  kind: 'page' | 'notice' | 'download' | 'gallery';
};
