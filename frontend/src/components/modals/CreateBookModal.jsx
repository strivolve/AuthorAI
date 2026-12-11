import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Sparkles,
  Trash2,
  ArrowLeft,
  BookOpen,
  Hash,
  Lightbulb,
  Palette,
} from "lucide-react";

import Modal from "../ui/Modal";
import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";
import Button from "../ui/Button";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const CreateBookModal = ({ isOpen, onClose, onBookCreated }) => {
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [bookTitle, setBookTitle] = useState("");
  const [numChapter, setNumChapter] = useState(5);
  const [aiTopic, setAiTopic] = useState("");
  const [aiStyle, setAiStyle] = useState("Informative");
  const [chapters, setChapters] = useState([]);
  const [isGeneratingOutline, setIsGeneratingOutline] = useState(false);
  const [isFinalizingBook, setIsFinalizingBook] = useState(false);
  const chaptersContainerRef = useRef(null);

  const resetModal = () => {
    setStep(1);
    setBookTitle("");
    setNumChapter(5);
    setAiTopic("");
    setAiStyle("Informative");
    setChapters([]);
    setIsGeneratingOutline(false);
    setIsFinalizingBook(false);
  };

  const handleGenerateOutline = async () => {
    if (!bookTitle || !numChapter) {
      toast.error("Please provide a book title and number of chapters.");
      return;
    }
    setIsGeneratingOutline(true);

    try {
      const response = await axiosInstance.post(API_PATHS.AI.GENERATE_OUTLINE, {
        topic: bookTitle,
        description: aiTopic || "",
        style: aiStyle,
        numChapters: numChapter,
      });
      setChapters(response.data.outline);
      setStep(2);
      toast.success("Outline generated! Review and edit chapters.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to generate outline."
      );
    } finally {
      setIsGeneratingOutline(false);
    }
  };

  const handleChapterChange = (index, field, value) => {
    const updatedChapters = [...chapters];
    updatedChapters[index][field] = value;
    setChapters(updatedChapters);
  };

  const handleDeleteChapter = (index) => {
    if (chapters.length <= 1) return;
    setChapters(chapters.filter((_, i) => i !== index));
  };

  const handleAddChapter = () => {
    setChapters([
      ...chapters,
      { title: `Chapter ${chapters.length + 1}`, description: "" },
    ]);
  };

  const handleFinalizeBook = async () => {
    if (!bookTitle || chapters.length === 0) {
      toast.error("Book title and at least one chapter are required.");
      return;
    }
    setIsFinalizingBook(true);

    try {
      const response = await axiosInstance.post(API_PATHS.BOOKS.CREATE_BOOK, {
        title: bookTitle,
        author: user.name || "Unknown Author",
        chapters: chapters,
      });
      toast.success("eBook created successfully!");
      onBookCreated(response.data._id);
      onClose();
      resetModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to created eBook.");
    } finally {
      setIsFinalizingBook(false);
    }
  };

  useEffect(() => {
    if (step === 2 && chaptersContainerRef.current) {
      const scrollableDiv = chaptersContainerRef.current;
      scrollableDiv.scrollTo({
        top: scrollableDiv.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chapters.length, step]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        resetModal();
      }}
      title="Create New eBook"
    >
      {step === 1 && (
        <div className="space-y-5">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-blue-400 text-sm font-semibold">
              1
            </div>
            <div className="flex-1 h-0.5 bg-slate-700"></div>
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-slate-400 text-sm font-semibold">
              2
            </div>
          </div>

          <InputField
            icon={BookOpen}
            label="Book Title"
            placeholder="Enter your book title..."
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
          />

          <InputField
            icon={Hash}
            label="Number of Chapters"
            type="number"
            placeholder="5"
            value={numChapter}
            onChange={(e) => setNumChapter(parseInt(e.target.value) || 1)}
            min="1"
            max="20"
          />

          <InputField
            icon={Lightbulb}
            label="Topic (Optional)"
            placeholder="Specific topic for AI generation..."
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
          />

          <SelectField
            icon={Palette}
            label="Writing Style"
            value={aiStyle}
            onChange={(e) => setAiStyle(e.target.value)}
            options={[
              "Informative",
              "Storytelling",
              "Casual",
              "Professional",
              "Humorous",
            ]}
          />

          <div className="flex justify-end pt-4">
            <Button
              onClick={handleGenerateOutline}
              isLoading={isGeneratingOutline}
              icon={Sparkles}
            >
              Generate Outline with AI
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          {/* Progress indicator */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-blue-400 text-sm font-semibold">
              ✔
            </div>
            <div className="flex-1 h-0.5 bg-blue-500"></div>
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-blue-400 text-sm font-semibold">
              2
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-100">
              Review Chapters
            </h3>
            <span className="text-slate-400">{chapters.length} chapters</span>
          </div>

          <div
            ref={chaptersContainerRef}
            className="space-y-3 max-h-96 overflow-y-auto pr-1"
          >
            {chapters.length === 0 ? (
              <div className="text-center py-12 px-4 bg-slate-900 rounded-xl">
                <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">
                  No chapters yet. Add one to get started.
                </p>
              </div>
            ) : (
              chapters.map((chapters, index) => (
                <div
                  key={index}
                  className="group border border-slate-800 rounded-xl hover:border-slate-700 hover:shadow-sm transition-all bg-slate-950 p-3"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-blue-400 text-xs font-semibold flex-shrink-0 mt-2">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      value={chapters.title}
                      onChange={(e) => {
                        handleChapterChange(index, "title", e.target.value);
                      }}
                      placeholder="Chapter Title"
                      className="flex-1 text-base font-medium text-slate-100 bg-transparent border-none focus:outline-none focus:ring-0 p-0"
                    />
                    <button
                      onClick={() => handleDeleteChapter(index)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-50 transition-all"
                      title="Delete Chapter"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                  <textarea
                    value={chapters.description}
                    onChange={(e) =>
                      handleChapterChange(index, "description", e.target.value)
                    }
                    placeholder="Brief description of what this chapter covers..."
                    rows={2}
                    className="w-full pl-9 text-sm text-slate-300 bg-transparent border-none focus:outline-none focus:ring-0 resize-none placeholder-slate-500 overflow-auto leading-snug"
                  />
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <Button variant="ghost" onClick={() => setStep(1)} icon={ArrowLeft}>
              Back
            </Button>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={handleAddChapter}
                icon={Plus}
              >
                Add Chapter
              </Button>
              <Button onClick={handleFinalizeBook} isLoading={isFinalizingBook}>
                Create eBook
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default CreateBookModal;
