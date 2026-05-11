import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';
import en from './en.json';
import no from './no.json';

const resources = { en: { translation: en }, no: { translation: no } };
const language = RNLocalize.getLocales()[0].languageCode;

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    lng: language,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
