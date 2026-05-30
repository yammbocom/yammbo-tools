<script setup lang="ts">
const { availableLocales, locale } = useI18n();

const localesLong: Record<string, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  no: 'Norwegian',
  pt: 'Português',
  ru: 'Русский',
  uk: 'Українська',
  zh: '中文',
  vi: 'Tiếng Việt',
};

const localeOptions = computed(() =>
  availableLocales.map(loc => ({
    label: localesLong[loc] ?? loc,
    value: loc,
  })),
);

function onChangeLocale(value: string) {
  try {
    localStorage.setItem('yammbo-locale', value);
  }
  catch (e) { /* localStorage unavailable */ }
  locale.value = value;
  // Tool names/descriptions are evaluated at import time, so reload to re-render them in the chosen language.
  window.location.reload();
}
</script>

<template>
  <c-select
    :value="locale"
    :options="localeOptions"
    placeholder="Select a language"
    w-100px
    @update:value="onChangeLocale"
  />
</template>
