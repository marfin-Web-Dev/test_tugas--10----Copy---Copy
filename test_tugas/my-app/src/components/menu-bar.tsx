import { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Strikethrough,
  Highlighter,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  TextQuote,
  PenLine,
  Undo,
  Redo,
  Table,
  BetweenHorizontalStart,
  Heading4,
  Heading5,
  Heading6,
  BetweenHorizontalEnd,
  BetweenVerticalStart,
  BetweenVerticalEnd,
} from "lucide-react";

type Props = {
  editor: Editor | null;
};

export default function MenuBar({ editor }: Props) {
  if (!editor) return null;

  const buttonStyle = (isActive: boolean) =>
    `p-2 rounded-md border text-sm flex items-center gap-1
    ${
      isActive
        ? "bg-blue-600 text-white"
        : "bg-white text-gray-800 hover:bg-gray-100 border-gray-300"
    }
    transition`;

  return (
    <div className="flex flex-wrap gap-2 bg-gray-100 p-3 rounded-lg shadow-sm border border-gray-300">
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 1 }))}
      >
        <Heading1 size={16} />
        H1
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 2 }))}
      >
        <Heading2 size={16} />
        H2
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 3 }))}
      >
        <Heading3 size={16} />
        H3
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 4 }))}
      >
        <Heading4 size={16} />
        H4
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 5 }))}
      >
        <Heading5 size={16} />
        H5
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}
        className={buttonStyle(editor.isActive("heading", { level: 6 }))}
      >
        <Heading6 size={16} />
        H6
      </button>

      <button
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={buttonStyle(editor.isActive("paragraph"))}
      >
        <Pilcrow size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={buttonStyle(editor.isActive("bold"))}
      >
        <Bold size={16} />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={buttonStyle(editor.isActive("italic"))}
      >
        <Italic size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={buttonStyle(editor.isActive("strike"))}
      >
        <Strikethrough size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHighlight().run()}
        className={buttonStyle(editor.isActive("highlight"))}
      >
        <Highlighter size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        className={buttonStyle(editor.isActive({ textAlign: "left" }))}
      >
        <AlignLeft size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        className={buttonStyle(editor.isActive({ textAlign: "center" }))}
      >
        <AlignCenter size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        className={buttonStyle(editor.isActive({ textAlign: "right" }))}
      >
        <AlignRight size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        className={buttonStyle(editor.isActive({ textAlign: "justify" }))}
      >
        <AlignJustify size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={buttonStyle(editor.isActive("list"))}
      >
        <List size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={buttonStyle(editor.isActive("orderedList"))}
      >
        <ListOrdered size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={buttonStyle(editor.isActive("blockquote"))}
      >
        <TextQuote size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        className={buttonStyle(editor.isActive("penline"))}
      >
        <PenLine size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className={buttonStyle(editor.isActive("undo"))}
      >
        <Undo size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className={buttonStyle(editor.isActive("redo"))}
      >
        <Redo size={16} />
      </button>
      <button
        onClick={() =>
          editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: false })
            .run()
        }
        className={buttonStyle(editor.isActive("table"))}
      >
        <Table size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().addColumnAfter().run()}
        className={buttonStyle(editor.isActive("column"))}
      >
        <BetweenHorizontalStart size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().deleteColumn().run()}
        className={buttonStyle(editor.isActive("column"))}
      >
        <BetweenHorizontalEnd size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().addRowAfter().run()}
        className={buttonStyle(editor.isActive("column"))}
      >
        <BetweenVerticalStart size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().deleteRow().run()}
        className={buttonStyle(editor.isActive("column"))}
      >
        <BetweenVerticalEnd size={16} />
      </button>
    </div>
  );
}
