import { useState } from "react";
import { Mic, Play, Pause, Download, RotateCcw, X } from "lucide-react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import SelectField from "../ui/SelectField";
import AudioPlayer from "../ui/AudioPlayer";

const AudiobookGeneratorModal = ({
  isOpen,
  onClose,
  onGenerate,
  isGenerating,
  audioUrl,
  onDownload,
  onRegenerate,
}) => {
  const [settings, setSettings] = useState({
    voice: "alloy", // voice selection is present but local generation currently uses English MP3 only
    speed: "1.0",
    format: "mp3",
    scope: "chapter", // chapter or book
  });

  const voiceOptions = [
    { value: "alloy", label: "Alloy (Neutral)" },
    { value: "echo", label: "Echo (Male)" },
    { value: "fable", label: "Fable (British Male)" },
    { value: "onyx", label: "Onyx (Male)" },
    { value: "nova", label: "Nova (Female)" },
    { value: "shimmer", label: "Shimmer (Female)" },
  ];

  const speedOptions = [
    { value: "0.75", label: "0.75x (Slow)" },
    { value: "1.0", label: "1.0x (Normal)" },
    { value: "1.25", label: "1.25x (Fast)" },
  ];

  const formatOptions = [
    { value: "mp3", label: "MP3" },
  ];

  const scopeOptions = [
    { value: "chapter", label: "Current Chapter" },
    { value: "book", label: "Full Book" },
  ];

  const handleGenerate = () => {
    onGenerate(settings);
  };

  const handleSettingChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generate Audiobook">
      <div className="space-y-6">
        {!audioUrl ? (
          <>
            {/* Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Voice"
                name="voice"
                value={settings.voice}
                onChange={(e) => handleSettingChange("voice", e.target.value)}
                options={voiceOptions}
              />

              <SelectField
                label="Speed"
                name="speed"
                value={settings.speed}
                onChange={(e) => handleSettingChange("speed", e.target.value)}
                options={speedOptions}
              />

              <SelectField
                label="Format"
                name="format"
                value={settings.format}
                onChange={(e) => handleSettingChange("format", e.target.value)}
                options={formatOptions}
              />

              <SelectField
                label="Scope"
                name="scope"
                value={settings.scope}
                onChange={(e) => handleSettingChange("scope", e.target.value)}
                options={scopeOptions}
              />
            </div>

            {/* Generate Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleGenerate}
                isLoading={isGenerating}
                icon={Mic}
                className="w-full md:w-auto"
              >
                {isGenerating ? "Generating..." : "Generate Audiobook"}
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Audio Player */}
            <AudioPlayer
              src={audioUrl}
              onEnded={() => {}}
            />

            {/* Actions */}
            <div className="flex justify-center space-x-3">
              <Button
                onClick={onDownload}
                variant="secondary"
                icon={Download}
                size="sm"
              >
                Download
              </Button>

              <Button
                onClick={onRegenerate}
                variant="ghost"
                icon={RotateCcw}
                size="sm"
              >
                Regenerate
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default AudiobookGeneratorModal;