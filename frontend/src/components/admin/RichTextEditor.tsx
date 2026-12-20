'use client';

import { useEffect } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import LinkExtension from '@tiptap/extension-link';
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Italic,
  List,
  ListOrdered,
} from 'lucide-react';

interface Props {
  value: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      LinkExtension.configure({ openOnClick: false }),
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'prose-portfolio min-h-[180px] max-h-[360px] overflow-y-auto px-4 py-3 text-sm outline-none',
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', false);
    }
  }, [value, editor]);

  if (!editor) return null;

  const btnCls = (active: boolean) =>
    `flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-colors ${
      active ? 'border-[var(--accent)] text-white' : ''
    }`;

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: 'var(--bg-card-elevated)',
        borderColor: 'var(--border-button)',
      }}
    >
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-3 py-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btnCls(editor.isActive('bold'))}
          style={
            editor.isActive('bold')
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Qalin"
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btnCls(editor.isActive('italic'))}
          style={
            editor.isActive('italic')
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Kursiv"
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={btnCls(editor.isActive('heading', { level: 2 }))}
          style={
            editor.isActive('heading', { level: 2 })
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Sarlavha H2"
        >
          <Heading2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={btnCls(editor.isActive('heading', { level: 3 }))}
          style={
            editor.isActive('heading', { level: 3 })
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Sarlavha H3"
        >
          <Heading3 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btnCls(editor.isActive('bulletList'))}
          style={
            editor.isActive('bulletList')
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Nuqtali ro'yxat"
        >
          <List className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btnCls(editor.isActive('orderedList'))}
          style={
            editor.isActive('orderedList')
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Raqamli ro'yxat"
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={btnCls(editor.isActive('codeBlock'))}
          style={
            editor.isActive('codeBlock')
              ? { backgroundColor: 'var(--accent)' }
              : { borderColor: 'var(--border-subtle)' }
          }
          title="Kod bloki"
        >
          <Code className="h-3.5 w-3.5" />
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}
