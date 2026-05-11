import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import i18n from '../i18n/i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';


type LanguageContextValue = {
  language: string;
  setLanguage: (lang: string) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState('en');

  const setLanguage = async (lang: string) => {
      setLanguageState(lang);
      i18n.changeLanguage(lang);
      await AsyncStorage.setItem('appLanguage', lang);
  };

  useEffect(() => {
      const loadLanguage = async () => {
        const storedLang = await AsyncStorage.getItem('appLanguage');
        if (storedLang) {
          setLanguageState(storedLang);
          i18n.changeLanguage(storedLang);
        }
      };
      loadLanguage();
    }, []);


  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error(
      'useLanguageContext must be used within LanguageProvider',
    );
  }
  return ctx;
};
