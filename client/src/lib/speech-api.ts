interface SpeechRecognitionOptions {
  onResult: (transcript: string) => void;
  onError: (error: string) => void;
  onEnd: () => void;
  language?: string;
  continuous?: boolean;
}

let recognition: any = null;

export async function startSpeechRecognition(options: SpeechRecognitionOptions): Promise<void> {
  // Check if speech recognition is supported
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    throw new Error('Speech recognition not supported in this browser');
  }

  // Create recognition instance
  const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
  recognition = new SpeechRecognition();

  // Configure recognition
  recognition.continuous = options.continuous || false;
  recognition.interimResults = false;
  recognition.lang = options.language || 'en-IN'; // Set to English (India) by default
  recognition.maxAlternatives = 1;

  // Set up event handlers
  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    options.onResult(transcript);
  };

  recognition.onerror = (event: any) => {
    let errorMessage = 'Speech recognition error';
    
    switch (event.error) {
      case 'no-speech':
        errorMessage = 'No speech detected. Please try again.';
        break;
      case 'audio-capture':
        errorMessage = 'Audio capture failed. Please check your microphone.';
        break;
      case 'not-allowed':
        errorMessage = 'Microphone access denied. Please allow microphone access and try again.';
        break;
      case 'network':
        errorMessage = 'Network error. Please check your internet connection.';
        break;
      default:
        errorMessage = `Speech recognition error: ${event.error}`;
    }
    
    options.onError(errorMessage);
  };

  recognition.onend = () => {
    options.onEnd();
  };

  // Start recognition
  try {
    recognition.start();
  } catch (error) {
    throw new Error('Failed to start speech recognition');
  }
}

export function stopSpeechRecognition(): void {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}
