
module.exports = {
  i18n: {
    locales: ['en', 'zh-TW'],
    defaultLocale: 'zh-TW',

  },
  defaultNS: 'common',
  nsSeparator: '.',
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};
