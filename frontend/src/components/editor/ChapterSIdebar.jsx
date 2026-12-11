import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, Trash2, Plus, GripVertical, Headphones } from "lucide-react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import Button from "../ui/Button";

// SortableItem Component
const SortableItem = ({
  chapter,
  index,
  selectedChapterIndex,
  onSelectChapter,
  onDeleteChapter,
  onGenerateChapterContent,
  isGenerating,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: chapter._id || `new-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center bg-slate-900 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 relative overflow-hidden"
    >
      <button
        className={`flex-1 flex items-center p-3 text-sm rounded-l-lg text-left transition-colors ${
          selectedChapterIndex === index
            ? "bg-slate-800 text-blue-300 font-semibold"
            : "text-slate-300 hover:bg-slate-800"
        }`}
        onClick={() => onSelectChapter(index)}
      >
        <GripVertical
          className="w-4 h-4 text-slate-400 mr-2 cursor-grab"
          {...listeners}
          {...attributes}
        />
        <span className="truncate">{chapter.title}</span>
        {(chapter.audiobookUrl || chapter.audioUrl) && (
          <span className="ml-2 inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
            <Headphones className="w-3.5 h-3.5 mr-1" />
            Audio
          </span>
        )}
      </button>
      <div className="flex items-center ml-2 bg-slate-900 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-3 absolute right-0">
        <Button
          variant="ghost"
          size="small"
          className="py-2 px-2"
          onClick={() => onGenerateChapterContent(index)}
          isLoading={isGenerating === index}
          title="Generate content with AI"
        >
          {isGenerating !== index && (
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="small"
          className="py-2 px-2"
          onClick={() => onDeleteChapter(index)}
          title="Delete Chapter"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-500" />
        </Button>
      </div>
    </div>
  );
};

const ChapterSIdebar = ({
  book,
  selectedChapterIndex,
  onSelectChapter,
  onAddChapter,
  onDeleteChapter,
  onGenerateChapterContent,
  isGenerating,
  onReorderChapters,
}) => {
  const navigate = useNavigate();

  const chapterIds = book.chapters.map(
    (chapter, index) => chapter._id || `new-${index}`
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = chapterIds.indexOf(active.id);
      const newIndex = chapterIds.indexOf(over.id);
      onReorderChapters(oldIndex, newIndex);
    }
  };

  return (
    <aside className="w-80 h-full bg-slate-950 border-r border-slate-800 flex flex-col">
      <div className="p-4 border-b border-slate-800">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h2
          className="text-base font-semibold text-slate-100 mt-4 truncate"
          title={book.title}
        >
          {book.title}
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={chapterIds}
            strategy={verticalListSortingStrategy}
          >
            <div className="p-4 space-y-2">
              {book.chapters.map((chapter, index) => (
                <SortableItem
                  key={chapter._id || `new-${index}`}
                  chapter={chapter}
                  index={index}
                  selectedChapterIndex={selectedChapterIndex}
                  onSelectChapter={onSelectChapter}
                  onDeleteChapter={onDeleteChapter}
                  onGenerateChapterContent={onGenerateChapterContent}
                  isGenerating={isGenerating}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      <div className="p-4 border-t border-slate-800">
        <Button
          variant="secondary"
          onClick={onAddChapter}
          className="w-full"
          icon={Plus}
        >
          New Chapter
        </Button>
      </div>
    </aside>
  );
};

export default ChapterSIdebar;
