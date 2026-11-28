/*
 * Site-wide copy in the three languages of hystericalladies.net, as written on the original
 * (French at /, English at /en, Spanish at /es). Page copy lives next to each view.
 */
export type Lang = 'fr' | 'en' | 'es'
export const LANGS: Lang[] = ['fr', 'en', 'es']

export type PageKey = 'home' | 'about' | 'upcoming' | 'gallery' | 'news' | 'contact'
export const PAGES: PageKey[] = ['home', 'about', 'upcoming', 'gallery', 'news', 'contact']

/** URL of each page in each language, same slugs as the original. */
export const ROUTES: Record<Lang, Record<PageKey, string>> = {
  fr: { home: '/', about: '/a-propos/', upcoming: '/a-venir/', gallery: '/apercu/', news: '/actualites/', contact: '/contact/' },
  en: { home: '/en/', about: '/en/about/', upcoming: '/en/upcoming/', gallery: '/en/sneak-peek/', news: '/en/news/', contact: '/en/contact/' },
  es: { home: '/es/', about: '/es/sobre-nosotros/', upcoming: '/es/gira/', gallery: '/es/galeria/', news: '/es/noticias/', contact: '/es/contacto/' },
}

export const NAV: Record<Lang, Record<PageKey, string>> = {
  fr: { home: 'Accueil', about: 'À propos', upcoming: 'À venir', gallery: 'Aperçu', news: 'Actualités', contact: 'Contact' },
  en: { home: 'Home', about: 'About', upcoming: 'Upcoming', gallery: 'Sneak peek', news: 'News', contact: 'Contact' },
  es: { home: 'Inicio', about: 'Sobre Nosotros', upcoming: 'Gira', gallery: 'Galería', news: 'Noticias', contact: 'Contacto' },
}

export const LANG_MENU: { lang: Lang; label: string; flag: string; hreflang: string }[] = [
  { lang: 'en', label: 'English (GB)', flag: 'gb', hreflang: 'en-GB' },
  { lang: 'es', label: 'Español (ES)', flag: 'es', hreflang: 'es' },
  { lang: 'fr', label: 'Français (FR)', flag: 'fr', hreflang: 'fr' },
]

export const FOOTER: Record<Lang, { manager: string; devCredit: string; copyright: string; phone: [label: string, tel: string] }> = {
  fr: { manager: 'Representée par Clémentine MARCES', devCredit: 'Devélopé avec amour par ', copyright: '© 2025. Au-Haz-Art Touts les droits reservés.', phone: ['+44 7737 135135', '+447737135135'] },
  en: { manager: 'Represented by Clémentine MARCES', devCredit: 'Built and Designed with love by ', copyright: '© 2024. Au-Haz-Art All rights reserved.', phone: ['+44 7737 135135', '+447737135135'] },
  es: { manager: 'Representado por Clémentine MARCES', devCredit: 'Desarrollado con amor por ', copyright: '© 2024. Au-Haz-Art Todos los derechos reservados.', phone: ['+34 638 14 06 86', '+34638140686'] },
}

export const FORM: Record<Lang, { name: [string, string]; email: [string, string]; message: [string, string]; send: string }> = {
  fr: { name: ['Votre Nom', 'Nom'], email: ['Votre mail*', 'example@email.com'], message: ['Votre message ici*', 'Votre message...'], send: 'Envoyer votre message' },
  en: { name: ['Enter your full name here', 'Your name'], email: ['Enter your email address*', 'example@email.com'], message: ['Type your message here*', 'Your message...'], send: 'Submit your message' },
  es: { name: ['Nombre', 'Nombre'], email: ['Correo electrónico*', 'ejemplo@email.com'], message: ['Mensaje*', 'Escriba un mensaje...'], send: 'Enviar' },
}

export const DESCRIPTION: Record<Lang, string> = {
  fr: 'Un cabaret musical explorant les éveils et escapades sexuelles de trois « filles Hystériques » !',
  en: 'A Musical Cabaret exploring the sexual awakenings & escapades of Three "Hysterical" Ladies!',
  es: "Experience a unique blend of cabaret, musical theatre, burlesque, and comedy addressing women's sexual anxieties with humor and satire. Inspired by the Andrews Sisters.",
}

/** Page titles are the same English titles in all three languages on the original. */
export const TITLES: Record<PageKey, string> = {
  home: "The Hysterical Ladies: Musical Cabaret Exploring Women's Sexual Anxieties | The Hysterical Ladies",
  about: 'The Hysterical Ladies Musical Cabaret About Page | The Hysterical Ladies',
  upcoming: 'Exciting Upcoming Shows Featuring Musical Cabaret and Comedy Acts | The Hysterical Ladies',
  gallery: 'The Hysterical Ladies Musical Cabaret Sneak Peek Page | The Hysterical Ladies',
  news: 'The Hysterical Ladies Musical Cabaret News Updates | The Hysterical Ladies',
  contact: 'Contact The Hysterical Ladies Musical Cabaret for booking inquiries. | The Hysterical Ladies',
}

export function meta(lang: Lang, page: PageKey) {
  return {
    title: TITLES[page],
    description: DESCRIPTION[lang],
    alternates: {
      canonical: ROUTES[lang][page],
      languages: { fr: ROUTES.fr[page], en: ROUTES.en[page], es: ROUTES.es[page] },
    },
  }
}
