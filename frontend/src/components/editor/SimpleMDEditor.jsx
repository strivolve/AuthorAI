import { Type } from "lucide-react";
import MDEditor, { commands } from "@uiw/react-md-editor";

const SimpleMDEditor = ({ value, onChange, options }) => {
  return (
    <div
      className="border border-slate-800 rounded-lg overflow-hidden shadow-sm bg-slate-950"
      data-color-mode="dark"
    >
      {/* Header */}
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Type className="w-4 h-4" />
          <span>Markdown Editor</span>
        </div>
      </div>

      {/* Editor */}
      <div className="p-0 min-h-[600px]">
        <MDEditor
          value={value}
          onChange={onChange}
          height={600}
          preview="live"
          commands={[
            commands.bold,
            commands.italic,
            commands.strikethrough,
            commands.hr,
            commands.title,
            commands.divider,
            commands.link,
            commands.code,
            commands.image,
            commands.unorderedListCommand,
            commands.orderedListCommand,
            commands.checkedListCommand,
          ]}
          hideMenu={true}
        />
      </div>
    </div>
  );
};

export default SimpleMDEditor;
