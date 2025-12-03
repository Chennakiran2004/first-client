import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import English translations
import enCommon from './locales/english/common.json';
import enSignup from './locales/english/signup.json';
import enLanding from './locales/english/landing.json';

// Import Hindi translations
import hiCommon from './locales/hindi/common.json';
import hiSignup from './locales/hindi/signup.json';
import hiLanding from './locales/hindi/landing.json';

// Import Telugu translations
import teCommon from './locales/telugu/common.json';
import teSignup from './locales/telugu/signup.json';
import teLanding from './locales/telugu/landing.json';

// Import Spanish translations
import esCommon from './locales/spanish/common.json';
import esSignup from './locales/spanish/signup.json';
import esLanding from './locales/spanish/landing.json';

// Import French translations
import frCommon from './locales/french/common.json';
import frSignup from './locales/french/signup.json';
import frLanding from './locales/french/landing.json';

// Import German translations
import deCommon from './locales/german/common.json';
import deSignup from './locales/german/signup.json';
import deLanding from './locales/german/landing.json';

// Import Italian translations
import itCommon from './locales/italian/common.json';
import itSignup from './locales/italian/signup.json';
import itLanding from './locales/italian/landing.json';

// Import Portuguese translations
import ptCommon from './locales/portuguese/common.json';
import ptSignup from './locales/portuguese/signup.json';
import ptLanding from './locales/portuguese/landing.json';

// Import Japanese translations
import jaCommon from './locales/japanese/common.json';
import jaSignup from './locales/japanese/signup.json';
import jaLanding from './locales/japanese/landing.json';

// Import Korean translations
import koCommon from './locales/korean/common.json';
import koSignup from './locales/korean/signup.json';
import koLanding from './locales/korean/landing.json';

// Import Russian translations
import ruCommon from './locales/russian/common.json';
import ruSignup from './locales/russian/signup.json';
import ruLanding from './locales/russian/landing.json';

// Import Arabic translations
import arCommon from './locales/arabic/common.json';
import arSignup from './locales/arabic/signup.json';
import arLanding from './locales/arabic/landing.json';

// Import Chinese translations
import zhCommon from './locales/chinese/common.json';
import zhSignup from './locales/chinese/signup.json';
import zhLanding from './locales/chinese/landing.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      english: {
        common: enCommon,
        signup: enSignup,
        landing: enLanding,
      },
      hindi: {
        common: hiCommon,
        signup: hiSignup,
        landing: hiLanding,
      },
      telugu: {
        common: teCommon,
        signup: teSignup,
        landing: teLanding,
      },
      spanish: {
        common: esCommon,
        signup: esSignup,
        landing: esLanding,
      },
      french: {
        common: frCommon,
        signup: frSignup,
        landing: frLanding,
      },
      german: {
        common: deCommon,
        signup: deSignup,
        landing: deLanding,
      },
      italian: {
        common: itCommon,
        signup: itSignup,
        landing: itLanding,
      },
      portuguese: {
        common: ptCommon,
        signup: ptSignup,
        landing: ptLanding,
      },
      japanese: {
        common: jaCommon,
        signup: jaSignup,
        landing: jaLanding,
      },
      korean: {
        common: koCommon,
        signup: koSignup,
        landing: koLanding,
      },
      russian: {
        common: ruCommon,
        signup: ruSignup,
        landing: ruLanding,
      },
      arabic: {
        common: arCommon,
        signup: arSignup,
        landing: arLanding,
      },
      chinese: {
        common: zhCommon,
        signup: zhSignup,
        landing: zhLanding,
      },
    },
    fallbackLng: 'english',
    defaultNS: 'common',
    ns: ['common', 'signup', 'landing'],
    interpolation: {
      escapeValue: false, // React already escapes
    },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'preferredLanguage',
      caches: ['localStorage'],
    },
  });

export default i18n;

