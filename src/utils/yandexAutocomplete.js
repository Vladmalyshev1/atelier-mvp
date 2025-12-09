// src/utils/yandexAutocomplete.js
// В реальном проекте здесь будет вызов Yandex Suggest API

export const suggestAddress = async (query) => {
  if (!query) return [];
  // Имитация автозаполнения
  return [
    `${query}, д. 10`,
    `${query}, д. 25`,
    `${query}, д. 5, кв. 12`,
  ].map(text => ({ value: text, label: text }));
};