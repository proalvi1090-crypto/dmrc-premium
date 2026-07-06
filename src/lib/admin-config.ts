export type AdminSectionKey =
  | 'pages'
  | 'notices'
  | 'faculty'
  | 'departments'
  | 'gallery'
  | 'admission'
  | 'downloads'
  | 'events'
  | 'menus'
  | 'media'
  | 'settings'
  | 'users'
  | 'roles'
  | 'seo'
  | 'analytics';

type AdminConfig = {
  label: string;
  mode: 'crud' | 'static';
  model?:
    | 'page'
    | 'notice'
    | 'faculty'
    | 'department'
    | 'galleryItem'
    | 'admissionForm'
    | 'download'
    | 'event'
    | 'menu'
    | 'mediaAsset'
    | 'setting'
    | 'user'
    | 'seoEntry'
    | 'analyticsSnapshot';
  template?: Record<string, unknown>;
  description: string;
};

export const adminConfig: Record<AdminSectionKey, AdminConfig> = {
  pages: {
    label: 'Pages',
    mode: 'crud',
    model: 'page',
    description: 'Create and maintain content pages.',
    template: { title: 'New page', slug: 'new-page', content: '', status: 'draft', seoTitle: '', seoDesc: '' }
  },
  notices: {
    label: 'Notices',
    mode: 'crud',
    model: 'notice',
    description: 'Publish notices and attach downloadable PDFs.',
    template: { title: 'New notice', slug: 'new-notice', body: '', attachment: '', featured: false }
  },
  faculty: {
    label: 'Faculty',
    mode: 'crud',
    model: 'faculty',
    description: 'Manage teacher profiles and staff data.',
    template: { name: 'Teacher Name', designation: 'Designation', department: 'Department', photoUrl: '', bio: '', email: '', phone: '', order: 0 }
  },
  departments: {
    label: 'Departments',
    mode: 'crud',
    model: 'department',
    description: 'Manage department landing pages and descriptions.',
    template: { name: 'Department Name', slug: 'department-name', description: '', imageUrl: '', order: 0 }
  },
  gallery: {
    label: 'Gallery',
    mode: 'crud',
    model: 'galleryItem',
    description: 'Manage gallery assets and captions.',
    template: { title: 'Gallery item', imageUrl: '', caption: '', sortOrder: 0 }
  },
  admission: {
    label: 'Admission',
    mode: 'crud',
    model: 'admissionForm',
    description: 'Publish admission links and forms.',
    template: { title: 'Admission item', url: '', publishedAt: new Date().toISOString() }
  },
  downloads: {
    label: 'Downloads',
    mode: 'crud',
    model: 'download',
    description: 'Maintain downloadable files and PDFs.',
    template: { title: 'Download file', url: '', fileType: 'pdf', category: 'general', publishedAt: new Date().toISOString() }
  },
  events: {
    label: 'Events',
    mode: 'crud',
    model: 'event',
    description: 'Create event and magazine-style content.',
    template: { title: 'Event title', slug: 'event-title', body: '', startsAt: new Date().toISOString(), endsAt: '', location: '', imageUrl: '' }
  },
  menus: {
    label: 'Menus',
    mode: 'crud',
    model: 'menu',
    description: 'Control navigation and submenu structure.',
    template: { title: 'Menu label', href: '/page', parentId: '', sortOrder: 0 }
  },
  media: {
    label: 'Media',
    mode: 'crud',
    model: 'mediaAsset',
    description: 'Manage media metadata and optimization fields.',
    template: { title: 'Media asset', url: '', mimeType: 'image/jpeg', altText: '', width: 0, height: 0 }
  },
  settings: {
    label: 'Settings',
    mode: 'crud',
    model: 'setting',
    description: 'Edit site settings and feature flags.',
    template: { key: 'site.title', value: 'Dr. Mahbubur Rahman Mollah College' }
  },
  users: {
    label: 'Users',
    mode: 'crud',
    model: 'user',
    description: 'Create user accounts and manage roles.',
    template: { name: 'Admin User', email: 'admin@example.com', passwordHash: 'change-me', role: 'ADMIN' }
  },
  roles: {
    label: 'Roles',
    mode: 'crud',
    model: 'setting',
    description: 'Manage role definitions and role policy descriptors as configuration entries.',
    template: { key: 'role.ADMIN', value: '{"label":"Admin","description":"Can manage content and users"}' }
  },
  seo: {
    label: 'SEO',
    mode: 'crud',
    model: 'seoEntry',
    description: 'Edit page metadata and no-index flags.',
    template: { path: '/page', title: 'SEO title', description: 'SEO description', noIndex: false }
  },
  analytics: {
    label: 'Analytics',
    mode: 'static',
    description: 'Analytics snapshots are read-only operational data.'
  }
};

export function getAdminConfig(section: string) {
  return adminConfig[section as AdminSectionKey];
}
