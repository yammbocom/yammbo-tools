import messages from '@intlify/unplugin-vue-i18n/messages';
import { get } from '@vueuse/core';
import type { Plugin } from 'vue';
import { createI18n } from 'vue-i18n';

function getInitialLocale(): string {
  try {
    const stored = localStorage.getItem('yammbo-locale');
    if (stored && Object.keys(messages).includes(stored)) {
      return stored;
    }
    const nav = navigator.language?.split('-')[0];
    if (nav && Object.keys(messages).includes(nav)) {
      return nav;
    }
  }
  catch (e) { /* localStorage/navigator unavailable */ }
  return 'en';
}

const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'en',
  messages,
});

export const i18nPlugin: Plugin = {
  install: (app) => {
    app.use(i18n);
  },
};

export const translate = function (localeKey: string) {
  const hasKey = i18n.global.te(localeKey, get(i18n.global.locale));
  return hasKey ? i18n.global.t(localeKey) : localeKey;
};
