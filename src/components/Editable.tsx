import React, { useState, useRef, useEffect } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import { useContent } from '../contexts/ContentContext';
import { Trash2 } from 'lucide-react';

interface EditableProps {
  id: string;
  initialHtml: string;
  tagName?: keyof JSX.IntrinsicElements;
  className?: string;
}

export function Editable({ id, initialHtml, tagName: Tag = 'div', className = '' }: EditableProps) {
  const { isAdmin } = useAdmin();
  const { blocks, isDeleted: deletedBlocks, updateBlock, deleteBlock } = useContent();
  const [isEditing, setIsEditing] = useState(false);
  const contentEditableRef = useRef<HTMLElement>(null);

  const displayContent = blocks[id] !== undefined ? blocks[id] : initialHtml;
  const isDeleted = deletedBlocks[id] === true;

  useEffect(() => {
    if (isEditing && contentEditableRef.current) {
      contentEditableRef.current.focus();
    }
  }, [isEditing]);

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    setIsEditing(false);
    const newContent = e.currentTarget.innerHTML;
    if (newContent !== displayContent) {
      updateBlock(id, newContent);
    }
  };

  // 삭제된 요소는 렌더링하지 않음
  if (isDeleted) return null;

  // 관리자 모드가 아니면 단순 텍스트 렌더링 (편집 불가)
  if (!isAdmin) {
    return <Tag className={className} dangerouslySetInnerHTML={{ __html: displayContent }} />;
  }

  const editingStyles = isEditing 
    ? 'outline outline-2 outline-cyan-glow bg-cyan-glow/10 cursor-text rounded-sm px-1 -mx-1' 
    : 'cursor-pointer hover:outline-dashed hover:outline-1 hover:outline-cyan-glow/50 transition-all rounded-sm px-1 -mx-1';

  const isInline = Tag === 'span' || Tag === 'strong' || Tag === 'em' || Tag === 'b' || Tag === 'i';

  return (
    <div className={`relative group ${isInline ? 'inline-flex items-center' : 'inline-block w-full text-left'}`}>
      <Tag
        ref={contentEditableRef}
        className={`${className} ${editingStyles}`}
        contentEditable={isEditing}
        onDoubleClick={() => setIsEditing(true)}
        onBlur={handleBlur}
        dangerouslySetInnerHTML={{ __html: displayContent }}
        suppressContentEditableWarning={true}
      />
      {!isEditing && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (window.confirm('이 요소를 삭제하시겠습니까?')) {
              deleteBlock(id);
            }
          }}
          className="absolute -top-3 -right-3 p-1.5 bg-red-600/90 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all z-50 shadow-lg"
          title="삭제"
        >
          <Trash2 size={12} />
        </button>
      )}
    </div>
  );
}

