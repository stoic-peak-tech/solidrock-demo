/**
 * Everything that changes from one client to the next lives here and in
 * src/styles/theme.css. Pages and components read from this file.
 */
export const siteConfig = {
  name: 'Solid Rock Horse & Hope',
  tagline: 'Rescue, rehabilitation and hope in London, Kentucky',
  description:
    'Rescue, rehabilitation and compassionate care for horses and dogs in London, Kentucky, through Christ-centered programs of hope and healing.',
  url: 'https://solidrock.stoicpeaktech.com',
  phone: '(606) 767-3258',
  phoneHref: 'tel:+16067673258',
  address: ['575 Smith Brewer Rd', 'London, KY 40744'],
  facebook: 'https://www.facebook.com/people/Solid-Rock-Horse-Hope-Foundation/61592686898097/',

  // Concept draft mode shows the banner and tells search engines not to index the site.
  // Set to false when the foundation takes the site live.
  demo: true,

  features: { faq: true, blog: true },

  credit: { text: 'Concept draft by Stoic Peak Tech', href: 'https://stoicpeaktech.com' },
} as const;

export type SiteConfig = typeof siteConfig;
