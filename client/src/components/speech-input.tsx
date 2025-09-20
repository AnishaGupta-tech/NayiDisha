import { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { startSpeechRecognition, stopSpeechRecognition } from "@/lib/speech-api";

interface SpeechInputProps {
  onResult: (transcript: string) => void;
  className?: string;
  "data-testid"?: string;
}

export default function SpeechInput({ onResult, className = "", "data-testid": testId }: SpeechInputProps) {
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();

  const handleToggleRecording = async () => {
    if (isRecording) {
      stopSpeechRecognition();
      setIsRecording(false);
    } else {
      try {
        await startSpeechRecognition({
          onResult: (transcript) => {
            onResult(transcript);
            setIsRecording(false);
          },
          onError: (error) => {
            console.error("Speech recognition error:", error);
            toast({
              title: "Speech Recognition Error",
              description: "Please try again or use text input.",
              variant: "destructive",
            });
            setIsRecording(false);
          },
          onEnd: () => {
            setIsRecording(false);
          },
        });
        setIsRecording(true);
      } catch (error) {
        toast({
          title: "Speech Recognition Not Supported",
          description: "Please use text input instead.",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <Button
      type="button"
      size="icon"
      variant={isRecording ? "destructive" : "default"}
      onClick={handleToggleRecording}
      className={`w-10 h-10 rounded-full ${isRecording ? 'speech-indicator recording' : ''} ${className}`}
      title={isRecording ? "Stop recording" : "Click to speak"}
      data-testid={testId}
    >
      {isRecording ? (
        <MicOff className="w-4 h-4" />
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </Button>
  );
}
