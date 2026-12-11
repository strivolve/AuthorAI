import { useMemo, useEffect, useState } from "react";
import { Sparkles, Type, Eye, Maximize2, Mic } from "lucide-react";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import Button from "../ui/Button";
import InputField from "../ui/InputField";
import SimpleMDEditor from "../editor/SimpleMDEditor";
import AudiobookGeneratorModal from "../modals/AudiobookGeneratorModal";


const ChapterEditorTab = ({
  book = {
    title: "Untitled",
    chapters: [
      {
        title: "Chapter 1",
        content: "-",
      },
    ],
  },
  selectedChapterIndex = 0,
  onChapterChange = () => {},
  onGenerateChapterContent = () => {},
  onAudiobookGenerated = () => {},
  isGenerating,
}) => {
const currentChapter = book.chapters[selectedChapterIndex];

  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAudiobookModalOpen, setIsAudiobookModalOpen] = useState(false);
  const [isGeneratingAudiobook, setIsGeneratingAudiobook] = useState(false);
  const [audiobookUrl, setAudiobookUrl] = useState(currentChapter?.audiobookUrl || null);

  useEffect(() => {
    setAudiobookUrl(currentChapter?.audiobookUrl || null);
  }, [currentChapter?._id, currentChapter?.audiobookUrl]);

  // Simple markdown parser
  const formatMarkdown = (content) => {
    return (
      content
        //Headers
        .replace(
          /^### (.*$)/gm,
          '<h3 class="text-xl font-bold mb-4 mt-6">$1</h3>'
        )
        .replace(
          /^## (.*$)/gm,
          '<h2 class="text-2xl font-bold mb-4 mt-8">$1</h2>'
        )
        .replace(
          /^# (.*$)/gm,
          '<h1 class="text-3xl font-bold mb-6 mt-6">$1</h1>'
        )

        // Bold and Italic
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')

        // Blockquote
        .replace(
          /^> (.*$)/gm,
          '<blockquote class="border-l-4 border-violet-500 pl-4 italic text-gray-700 my-4">$1</blockquote>'
        )

        // Unordered lists
        .replace(/^\- (.*$)/gm, '<li class="ml-4 mb-1">• $1</li>')
        .replace(/(<li.*<\/li>)/gs, '<ul class="my-4">$1</ul>')

        // Ordered lists
        .replace(/^\d+\. (.*$)/gm, '<li class="ml-4 mb-1 list-decimal">$1</li>')
        .replace(
          /(<li class="ml-4 mb-1 list-decimal>.*<\/li>")/gs,
          '<ol class="my-4 ml-4">$1</ol>'
        )

        // Paragraphs
        .split("\n\n")
        .map((paragraph) => {
          paragraph = paragraph.trim();
          if (!paragraph) return "";
          // Skip if already wrapped in HTML tags
          if (paragraph.startsWith("<")) return paragraph;
          return `<p class="mb-4 text-justify">${paragraph}</p>`;
        })
        .join("")
    );
  };

  const mdeOption = useMemo(() => {
    return {
      autofocus: true,
      spellChecker: false,
      toolbar: [
        "bold",
        "italic",
        "heading",
        "|",
        "quote",
        "unordered-list",
        "ordered-list",
        "|",
        "link",
        "image",
        "|",
        "preview",
        "side-by-side",
        "fullscreen",
      ],
    };
  }, []);

  if (selectedChapterIndex === null || !book.chapters[selectedChapterIndex]) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-950 text-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Type className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-100 text-lg">
            Select a chapter to start editing
          </p>
          <p className="text-slate-400 text-sm mt-1">
            choose from the sidebar to begin writing
          </p>
        </div>
      </div>
    );
  }

  // Audiobook handlers
  const handleGenerateAudiobook = async (settings) => {
    setIsGeneratingAudiobook(true);
    try {
      const payload = {
        bookId: book._id,
        chapterId: settings.scope === "chapter" ? currentChapter._id : undefined,
        voice: settings.voice,
        speed: settings.speed,
        format: settings.format,
        scope: settings.scope,
      };

      const response = await axiosInstance.post(API_PATHS.AUDIOBOOK.GENERATE, payload);
      const audioUrl = response.data.audioUrl;
      setAudiobookUrl(audioUrl);

      if (settings.scope === "chapter") {
        onAudiobookGenerated?.(selectedChapterIndex, audioUrl);
      }

      toast.success("Audiobook generated successfully!");
    } catch (error) {
      console.error("Error generating audiobook:", error);
      toast.error(error.response?.data?.message || "Failed to generate audiobook");
    } finally {
      setIsGeneratingAudiobook(false);
    }
  };

  const handleDownloadAudiobook = () => {
    if (audiobookUrl) {
      window.open(audiobookUrl, "_blank");
    }
  };

  const handleRegenerateAudiobook = () => {
    setAudiobookUrl(null);
    setIsAudiobookModalOpen(true);
  };

  return (
    <div
      className={`${
        isFullscreen ? "fixed inset-0 z-50 bg-slate-950" : "flex-1"
      } flex flex-col`}
    >
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900">
        <div className="px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0 justify-between">
            <div>
              <h1 className="text-lg md:text-2xl font-bold text-slate-100">
                Chapter Editor
              </h1>
              <p className="text-sm md:text-base text-slate-400 mt-1">
                Editing:{" "}
                {currentChapter.title || `Chapter ${selectedChapterIndex + 1}`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Editor Controls */}
              <div className="flex items-center border border-slate-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => setIsPreviewMode(false)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    !isPreviewMode
                      ? "bg-blue-500/10 text-blue-300 border-r border-blue-500/20"
                      : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  Edit
                </button>
                <button
                  onClick={() => setIsPreviewMode(true)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isPreviewMode
                      ? "bg-blue-500/10 text-blue-300"
                      : "text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  Preview
                </button>
              </div>

              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300"
                title="Toggle Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <Button
                onClick={() => onGenerateChapterContent(selectedChapterIndex)}
                isLoading={isGenerating === selectedChapterIndex}
                icon={Sparkles}
                size="sm"
              >
                Generate with AI
              </Button>

              <Button
                onClick={() => setIsAudiobookModalOpen(true)}
                variant="secondary"
                icon={Mic}
                size="sm"
              >
                Generate Audiobook
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full bg-slate-950 px-8 py-6">
          <div className="h-full bg-slate-950">
            <div className="space-y-6 h-full flex flex-col">
              {/* Chapter Title */}
              <div>
                <InputField
                  label="Chapter Title"
                  name="title"
                  value={currentChapter.title || ""}
                  onChange={onChapterChange}
                  placeholder="Enter chapter title..."
                  className="text-xl font-semibold"
                />
              </div>

              {/* Editor/Preview Area */}
              <div className="flex-1 min-h-0">
                {isPreviewMode ? (
                  <div className="h-full border border-slate-800 rounded-lg overflow-y-auto bg-slate-950">
                    <div className="bg-slate-900 px-4 py-3 border-b border-slate-800">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Eye className="w-4 h-4" />
                        <span>Preview Mode</span>
                      </div>
                    </div>
                    <div className="p-8 text-slate-200">
                      <h1 className="text-3xl font-bold mb-6 text-slate-100">
                        {currentChapter.title || "Untitled Chapter"}
                      </h1>
                      <div
                        className="formatted-content text-slate-200"
                        style={{
                          fontFamily:
                            'Charter, Georgia, "Times New Roman", serif',
                          lineHeight: 1.7,
                        }}
                        dangerouslySetInnerHTML={{
                          __html: currentChapter.content
                            ? formatMarkdown(currentChapter.content)
                            : '<p class="text-slate-400 italic">No content yet. Start writing to see the preview.</p>',
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="h-full">
                    <SimpleMDEditor
                      value={currentChapter.content || ""}
                      onChange={(value) =>
                        onChapterChange({ target: { name: "content", value } })
                      }
                      options={mdeOption}
                    />
                  </div>
                )}
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between text-sm text-slate-400 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-4">
                  <span>
                    Words:{" "}
                    {currentChapter.content
                      ? currentChapter.content
                          .split(/\s+/)
                          .filter((word) => word.length > 0).length
                      : 0}
                  </span>
                  <span>
                    Characters:{" "}
                    {currentChapter.content ? currentChapter.content.length : 0}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Auto-saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audiobook Generator Modal */}
      <AudiobookGeneratorModal
        isOpen={isAudiobookModalOpen}
        onClose={() => setIsAudiobookModalOpen(false)}
        onGenerate={handleGenerateAudiobook}
        isGenerating={isGeneratingAudiobook}
        audioUrl={audiobookUrl}
        onDownload={handleDownloadAudiobook}
        onRegenerate={handleRegenerateAudiobook}
      />
    </div>
  );
};

export default ChapterEditorTab;
