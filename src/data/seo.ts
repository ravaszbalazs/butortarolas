export interface SeoData {
  title: string;
  description: string;
  keywords: string;
  ogUrl: string;
  ogImage: string;
  ogType?: string;
  canonicalUrl?: string;
  schema?: object;
}

const baseUrl = 'https://butortarolas.hu';
const defaultOgImage = `${baseUrl}/images/og-default.jpg`;

export const seo: Record<string, SeoData> = {
  home: {
    title: 'Bútortárolás Budapest | ZEDStore Kft. – Biztonságos Raktározás',
    description: 'Biztonságos bútortárolás és raktározás Budapesten. A ZEDStore Kft. 2009 óta nyújt személyre szabott tárolási megoldásokat magánszemélyeknek és cégeknek. Éjjel-nappali őrzés, rugalmas feltételek.',
    keywords: 'bútortárolás Budapest, raktározás Budapest, átmeneti tárolás, bútor tárolás, raktárbérlés Budapest, ZEDStore, költözés raktár',
    ogUrl: baseUrl,
    ogImage: defaultOgImage,
    ogType: 'website',
    canonicalUrl: baseUrl,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'ZEDStore Kft.',
      url: baseUrl,
      telephone: '+36709443060',
      email: 'zed@zedstore.hu',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Porcelán utca 3-9.',
        addressLocality: 'Budapest',
        postalCode: '1106',
        addressCountry: 'HU',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 47.4925,
        longitude: 19.1428,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00',
      },
      description: 'Biztonságos bútortárolás és raktározás Budapesten. Személyre szabott megoldások magánszemélyeknek és cégeknek 2009 óta.',
      priceRange: '3.300-3.500 Ft/m²/hó',
      sameAs: [
        'https://www.facebook.com/zedstore',
      ],
    },
  },
  raktarozas: {
    title: 'Raktározás Budapest | Személyre szabott tárolási megoldások – ZEDStore',
    description: 'Raktározási szolgáltatás Budapesten a ZEDStore Kft.-től. Bútortárolás, irattárolás, gumi tárolás és speciális raktározás. Havi 3.300 Ft/m²-től. Kérj ajánlatot!',
    keywords: 'raktározás Budapest, raktározási szolgáltatás, bútortárolás, irattárolás, gumi tárolás, raktározás ár, ZEDStore',
    ogUrl: `${baseUrl}/raktarozas`,
    ogImage: defaultOgImage,
    ogType: 'website',
    canonicalUrl: `${baseUrl}/raktarozas`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Raktározási szolgáltatás',
      provider: { '@type': 'LocalBusiness', name: 'ZEDStore Kft.' },
      serviceType: 'Raktározás és tárolás',
      areaServed: { '@type': 'City', name: 'Budapest' },
      description: 'Személyre szabott raktározási és tárolási megoldások Budapesten magánszemélyeknek és vállalkozásoknak.',
    },
  },
  raktarbeles: {
    title: 'Raktárbérlés Budapest | Rugalmas bérlési feltételek – ZEDStore',
    description: 'Raktárbérlés Budapesten rugalmas feltételekkel. Önálló raktárhelyiség bérbeadás a ZEDStore Kft.-től. 0-24 órás biztonság, könnyű megközelítés. Kérj ajánlatot!',
    keywords: 'raktárbérlés Budapest, raktár bérbeadás, raktárhelyiség bérlet, raktár bérlés ár, Budapest raktár, ZEDStore',
    ogUrl: `${baseUrl}/raktarbeles`,
    ogImage: defaultOgImage,
    ogType: 'website',
    canonicalUrl: `${baseUrl}/raktarbeles`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Raktárbérlés',
      provider: { '@type': 'LocalBusiness', name: 'ZEDStore Kft.' },
      serviceType: 'Raktárbérlés',
      areaServed: { '@type': 'City', name: 'Budapest' },
      description: 'Rugalmas raktárbérlési lehetőségek Budapesten kis és nagy alapterületig.',
    },
  },
  raktar: {
    title: 'Raktár Budapest Kőbánya | Biztonságos tárolóhely – ZEDStore',
    description: 'Modern, biztonságos raktár Budapesten Kőbányán. Éjjel-nappali őrzés, kamerarendszer, tűzvédelem. A ZEDStore raktára minden tárolási igényre megoldást kínál.',
    keywords: 'raktár Budapest, raktár Kőbánya, tárolóhely Budapest, biztonságos raktár, ZEDStore raktár',
    ogUrl: `${baseUrl}/raktar`,
    ogImage: defaultOgImage,
    ogType: 'website',
    canonicalUrl: `${baseUrl}/raktar`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Warehouse',
      name: 'ZEDStore Raktár',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Porcelán utca 3-9.',
        addressLocality: 'Budapest',
        postalCode: '1106',
        addressCountry: 'HU',
      },
      description: 'Biztonságos, modern raktár Budapesten Kőbányán éjjel-nappali őrzéssel.',
    },
  },
  gyik: {
    title: 'Gyakori kérdések | Raktározás, tárolás, bérbeadás – ZEDStore Budapest',
    description: 'Minden fontos kérdés megválaszolva: bútortárolás, irat raktározás, gumi tárolás, raktárbérlés és más tárolási szolgáltatások részleteiről. ZEDStore Kft. Budapest.',
    keywords: 'raktározás kérdések, bútortárolás FAQ, irat raktározás kérdések, raktárbérlés feltételek, ZEDStore GYIK',
    ogUrl: 'https://butortarolas.hu/gyik',
    ogImage: 'https://butortarolas.hu/images/og-default.jpg',
    ogType: 'website',
    canonicalUrl: 'https://butortarolas.hu/gyik',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: 'Gyakori kérdések – ZEDStore Kft.',
      url: 'https://butortarolas.hu/gyik',
    },
  },
  kapcsolat: {
    title: 'Kapcsolat & Ajánlatkérés | ZEDStore Kft. – Raktározás Budapest',
    description: 'Vedd fel a kapcsolatot a ZEDStore Kft.-vel! Kérj árajánlatot raktározási szolgáltatásunkra. Telefon: +36 70 944 3060. Cím: 1106 Budapest, Porcelán utca 3-9.',
    keywords: 'ZEDStore kapcsolat, raktározás ajánlatkérés, raktár Budapest elérhetőség, bútortárolás ajánlat',
    ogUrl: `${baseUrl}/kapcsolat`,
    ogImage: defaultOgImage,
    ogType: 'website',
    canonicalUrl: `${baseUrl}/kapcsolat`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Kapcsolat – ZEDStore Kft.',
      url: `${baseUrl}/kapcsolat`,
    },
  },
};
