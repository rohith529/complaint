/**
 * Web Speech API Engine.
 * Supports Voice Speech-to-Text recording & Native Text-to-Speech audio readouts in English, Hindi (hi-IN), and Telugu (te-IN).
 */

export const isSpeechSupported = () => {
  return typeof window !== 'undefined' && 
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
};

export const startVoiceRecording = (langCode = 'en', onTranscript, onError) => {
  if (!isSpeechSupported()) {
    if (onError) onError('Web Speech API is not supported in this browser. Please use Chrome/Edge.');
    return null;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = true;

  // Set language code
  if (langCode === 'hi') {
    recognition.lang = 'hi-IN';
  } else if (langCode === 'te') {
    recognition.lang = 'te-IN';
  } else {
    recognition.lang = 'en-US';
  }

  recognition.onresult = (event) => {
    let current = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      current += event.results[i][0].transcript;
    }
    if (onTranscript) onTranscript(current);
  };

  recognition.onerror = (event) => {
    if (onError) onError(`Speech recognition error: ${event.error}`);
  };

  try {
    recognition.start();
    return recognition;
  } catch (err) {
    if (onError) onError('Failed to start microphone.');
    return null;
  }
};

export const speakText = (text, langCode = 'en') => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    alert("Audio readout not supported in browser.");
    return;
  }

  window.speechSynthesis.cancel(); // Stop any active speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  if (langCode === 'hi') {
    utterance.lang = 'hi-IN';
  } else if (langCode === 'te') {
    utterance.lang = 'te-IN';
  } else {
    utterance.lang = 'en-US';
  }

  window.speechSynthesis.speak(utterance);
};
