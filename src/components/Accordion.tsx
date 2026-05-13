import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Trash2 } from 'lucide-react';
import { Editable } from './Editable';
import { useAdmin } from '../contexts/AdminContext';
import { useContent } from '../contexts/ContentContext';

interface AccordionItemProps {
  id: string;
  initialQuestion: string;
  initialAnswer: string;
}

export function AccordionItem({ id, initialQuestion, initialAnswer }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isAdmin } = useAdmin();
  const { deleteFAQ, isDeleted } = useContent();

  const handleFAQDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('이 FAQ를 삭제하시겠습니까?')) {
      deleteFAQ(id);
    }
  };

  // ContentContext manages "isDeleted" for blocks, but if this ID is a Firestore FAQ id... 
  // Wait, faqs in App are already filtered out if they are deleted!
  // BUT the initial default faqs aren't. We'll just hide it if we delete it.
  
  return (
    <div className="glass-card mb-4 rounded-xl overflow-hidden border border-white/10 relative group/faq">
      {isAdmin && (
        <button
          onClick={handleFAQDelete}
          className="absolute top-4 -left-3 md:-left-4 p-1.5 bg-red-600/90 hover:bg-red-500 text-white rounded-full opacity-0 group-hover/faq:opacity-100 transition-all z-50 shadow-lg"
          title="FAQ 전체 삭제"
        >
          <Trash2 size={12} />
        </button>
      )}

      <div 
        className="px-6 py-5 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors gap-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1" onClick={(e) => e.stopPropagation()}>
          <Editable 
            id={`${id}-q`}
            initialHtml={initialQuestion} 
            tagName="h4" 
            className="text-lg font-bold text-white selection:bg-cyan-glow/30" 
          />
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-cyan-glow"
        >
          <ChevronDown />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 text-gray-300 leading-relaxed border-t border-white/5">
               <Editable id={`${id}-a`} initialHtml={initialAnswer} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

