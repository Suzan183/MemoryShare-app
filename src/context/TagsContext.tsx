import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  Dispatch,
  SetStateAction,
} from 'react';
import { getTags } from '../services/api';

export type Tag = {
  id: string | number;
  name: string;
  color: string;
};

type TagsContextValue = {
  tags: Tag[];
  setTags: Dispatch<SetStateAction<Tag[]>>;
};

const TagsContext = createContext<TagsContextValue | undefined>(undefined);

export const TagsProvider = ({ children }: { children: ReactNode }) => {
  const [tags, setTags] = useState<Tag[]>([]);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const data = await getTags();
        setTags(data);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };
    fetchTags();
  }, []);

  return (
    <TagsContext.Provider value={{ tags, setTags }}>
      {children}
    </TagsContext.Provider>
  );
};

export const useTags = () => {
  const ctx = useContext(TagsContext);
  if (!ctx) {
    throw new Error('useTags must be used within a TagsProvider');
  }
  return ctx;
};
