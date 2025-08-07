import { defineRouting } from 'next-intl/routing';

export const languages = [
    { locale: 'en', name: 'English', internalName: 'English' },
];

export const routing = defineRouting({
    locales: ['en'],

    defaultLocale: 'en',
});
