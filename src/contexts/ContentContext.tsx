import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, doc, setDoc, updateDoc, addDoc, query, orderBy } from 'firebase/firestore';

export interface PageSection {
  id: string;
  type: 'FeatureGrid' | 'ContentSplit' | 'BigCTA';
  order: number;
  isDeleted: boolean;
}

interface FAQItem {
  id: string;
  q: string;
  a: string;
  order: number;
  isDeleted: boolean;
}

interface ContentContextType {
  blocks: Record<string, string>;
  isDeleted: Record<string, boolean>;
  updateBlock: (id: string, content: string) => Promise<void>;
  deleteBlock: (id: string) => Promise<void>;
  faqs: FAQItem[];
  addFaq: () => Promise<void>;
  deleteFAQ: (id: string) => Promise<void>;
  sections: PageSection[];
  addSection: (type: PageSection['type']) => Promise<void>;
  deleteSection: (id: string) => Promise<void>;
  moveSectionUp: (id: string) => Promise<void>;
  moveSectionDown: (id: string) => Promise<void>;
  toggleSectionVisibility: (id: string) => Promise<void>;
  layoutOrder: string[];
  hiddenSections: string[];
}

const ContentContext = createContext<ContentContextType>({
  blocks: {},
  isDeleted: {},
  updateBlock: async () => {},
  deleteBlock: async () => {},
  faqs: [],
  addFaq: async () => {},
  deleteFAQ: async () => {},
  sections: [],
  addSection: async () => {},
  deleteSection: async () => {},
  moveSectionUp: async () => {},
  moveSectionDown: async () => {},
  toggleSectionVisibility: async () => {},
  layoutOrder: [],
  hiddenSections: [],
});

export const ContentProvider = ({ children }: { children: React.ReactNode }) => {
  const [blocks, setBlocks] = useState<Record<string, string>>({});
  const [isDeleted, setIsDeleted] = useState<Record<string, boolean>>({});
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [sections, setSections] = useState<PageSection[]>([]);
  const [layoutOrder, setLayoutOrder] = useState<string[]>([]);
  const [hiddenSections, setHiddenSections] = useState<string[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'content_blocks'), (snapshot) => {
      const newBlocks: Record<string, string> = {};
      const newDeleted: Record<string, boolean> = {};
      snapshot.docs.forEach((d) => {
        const data = d.data();
        newBlocks[d.id] = data.content;
        newDeleted[d.id] = data.isDeleted === true;
      });
      setBlocks(newBlocks);
      setIsDeleted(newDeleted);
    });

    const faqQ = query(collection(db, 'faqs'), orderBy('order', 'asc'));
    const unsubFaqs = onSnapshot(faqQ, (snapshot) => {
      const newFaqs: FAQItem[] = [];
      snapshot.docs.forEach(doc => {
        const data = doc.data() as Omit<FAQItem, 'id'>;
        if (!data.isDeleted) {
          newFaqs.push({ id: doc.id, ...data });
        }
      });
      setFaqs(newFaqs);
    });

    const sectionQ = query(collection(db, 'sections'), orderBy('order', 'asc'));
    const unsubSections = onSnapshot(sectionQ, (snapshot) => {
      const newSections: PageSection[] = [];
      snapshot.docs.forEach(doc => {
        const data = doc.data() as Omit<PageSection, 'id'>;
        if (!data.isDeleted) {
          newSections.push({ id: doc.id, ...data });
        }
      });
      setSections(newSections);
    });

    const unsubLayout = onSnapshot(doc(db, 'config', 'layout'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setLayoutOrder(data.order || []);
        setHiddenSections(data.hidden || []);
      }
    });

    return () => {
      unsub();
      unsubFaqs();
      unsubSections();
      unsubLayout();
    }
  }, []);

  const updateBlock = async (id: string, content: string) => {
    await setDoc(doc(db, 'content_blocks', id), {
      content,
      isDeleted: false,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  };

  const deleteBlock = async (id: string) => {
    await setDoc(doc(db, 'content_blocks', id), {
      isDeleted: true,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  };

  const addFaq = async () => {
    const order = faqs.length;
    await addDoc(collection(db, 'faqs'), {
      q: "Q. 새로운 질문입니다.",
      a: "A. 답변을 입력해주세요.",
      order,
      isDeleted: false,
      updatedAt: new Date().toISOString()
    });
  };

  const deleteFAQ = async (id: string) => {
    await updateDoc(doc(db, 'faqs', id), {
      isDeleted: true,
      updatedAt: new Date().toISOString()
    });
  };

  const addSection = async (type: PageSection['type']) => {
    const order = sections.length;
    await addDoc(collection(db, 'sections'), {
      type,
      order,
      isDeleted: false,
      updatedAt: new Date().toISOString()
    });
  };

  const deleteSection = async (id: string) => {
    await updateDoc(doc(db, 'sections', id), {
      isDeleted: true,
      updatedAt: new Date().toISOString()
    });
    
    // Also remove from layoutOrder if it's there
    if (layoutOrder.includes(id)) {
      const newOrder = layoutOrder.filter(item => item !== id);
      await setDoc(doc(db, 'config', 'layout'), { order: newOrder, hidden: hiddenSections }, { merge: true });
    }
  };

  const getActiveOrder = () => layoutOrder.length > 0 ? layoutOrder : ['hero', 'features', 'reality', 'outcomes', 'curriculum', 'digital-badge', 'certification', 'instructor', 'impact', 'logistics', 'faq'];

  const moveSectionUp = async (id: string) => {
    let newOrder = [...getActiveOrder()];
    // If not in layoutOrder, means it's a dynamic section not yet ordered, or initialized
    if (!newOrder.includes(id)) {
      newOrder.push(id);
    }
    const index = newOrder.indexOf(id);
    if (index > 0) {
      [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];
      await setDoc(doc(db, 'config', 'layout'), { order: newOrder, hidden: hiddenSections }, { merge: true });
    }
  };

  const moveSectionDown = async (id: string) => {
    let newOrder = [...getActiveOrder()];
    if (!newOrder.includes(id)) {
      newOrder.push(id);
    }
    const index = newOrder.indexOf(id);
    if (index !== -1 && index < newOrder.length - 1) {
      [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
      await setDoc(doc(db, 'config', 'layout'), { order: newOrder, hidden: hiddenSections }, { merge: true });
    }
  };

  const toggleSectionVisibility = async (id: string) => {
    let newHidden = [...hiddenSections];
    if (newHidden.includes(id)) {
      newHidden = newHidden.filter(h => h !== id);
    } else {
      newHidden.push(id);
    }
    await setDoc(doc(db, 'config', 'layout'), { order: layoutOrder, hidden: newHidden }, { merge: true });
  };

  return (
    <ContentContext.Provider value={{ blocks, isDeleted, updateBlock, deleteBlock, faqs, addFaq, deleteFAQ, sections, addSection, deleteSection, moveSectionUp, moveSectionDown, toggleSectionVisibility, layoutOrder, hiddenSections }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
