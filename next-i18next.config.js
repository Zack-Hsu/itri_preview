
module.exports = {
  i18n: {
    locales: ['en', 'zh-TW'],
    defaultLocale: 'en',

  },
  defaultNS: 'common',
  nsSeparator: '.',
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};
