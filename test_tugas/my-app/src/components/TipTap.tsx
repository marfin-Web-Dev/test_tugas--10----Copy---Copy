"use client";

import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import MenuBar from "./menu-bar";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import OrderedList from "@tiptap/extension-ordered-list";
import Blockquote from "@tiptap/extension-blockquote";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

type TiptapProps = {
  content?: string;
  onEditorReady?: (editor: Editor) => void;
};

const Tiptap = ({ content = "", onEditorReady }: TiptapProps) => {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        bulletList: {
          HTMLAttributes: {
            class: "list-disc ml-3",
          },
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight,
      OrderedList.configure({
        HTMLAttributes: {
          class: " list-decimal ml-3 ",
        },
      }),
      Blockquote.configure({
        HTMLAttributes: {
          class: "pl-1 m-2 border-l-4 border-white",
        },
      }),
      HorizontalRule.configure({
        HTMLAttributes: {
          class:
            "py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600",
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "table-auto border bg-red-400",
        },
      }),
      TableRow,
      TableHeader.configure({
        HTMLAttributes: {
          class: " border px-2 p-2 bg-gray-100 font-bold text-black",
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          class: "border px-2 py-2 text-black",
        },
      }),
    ],
    content,

    onCreate({ editor }) {
      console.log("Editor jadi");
      if (onEditorReady) {
        onEditorReady(editor);
      }
    },
    editorProps: {
      attributes: {
        class:
          "resize-none block p-1 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500",
      },
    },
  });

  return (
    <div>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default Tiptap;
