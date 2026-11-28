import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Send, Mic, MicOff, MessageCircle, Sparkles, 
  Settings, LogOut, User as UserIcon, RefreshCw, Volume2, 
  Smile, Share2, Shield, CheckCircle2, ChevronRight, MessageSquare, Download, Trash2,
  Terminal, Copy, Check, Code2, Cpu, ImagePlus, ImageIcon, X, Maximize2, Store, FileText, Landmark,
  Brain, BookMarked, Bookmark, Calendar
} from 'lucide-react';
import EmitraHub from './components/EmitraHub';
import UserProfileModal, { UserProfile } from './components/UserProfileModal';
import HeaderVoiceSpectrum from './components/HeaderVoiceSpectrum';
import { DEFAULT_AVATAR } from './data/presetAvatars';
import { handleFirestoreError, OperationType } from './lib/firestoreErrors';
import { VoiceSpectrumEngine } from './lib/voiceSpectrum';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, signInWithPopup, GoogleAuthProvider, 
  onAuthStateChanged, User, signOut 
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
const provider = new GoogleAuthProvider();

// Test Connection
const testConnection = async () => {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
};
testConnection();
provider.addScope('https://www.googleapis.com/auth/chat.messages');
provider.addScope('https://www.googleapis.com/auth/chat.spaces');
provider.addScope('https://www.googleapis.com/auth/userinfo.profile');
provider.addScope('https://www.googleapis.com/auth/userinfo.email');

interface Message {
  id: string;
  role: 'user' | 'muskan';
  content: string;
  images?: string[];
  timestamp: string;
  date?: string;
}

export interface MemoryItem {
  id: string;
  text: string;
  date: string;
  category: 'personal' | 'preference' | 'important' | 'emitra';
}

interface ChatSpace {
  name: string;
  displayName: string;
  spaceType: string;
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-2.5 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 text-slate-100 font-mono text-xs shadow-lg max-w-full">
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-800 border-b border-slate-700 text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-pink-400">
          <Terminal className="w-3.5 h-3.5" />
          {language || 'code'}
        </span>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-600 transition-colors text-[10px]"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-green-400" />
              <span className="text-green-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-[12px] leading-relaxed select-all font-mono whitespace-pre-wrap break-all md:whitespace-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FormattedMessage({ content }: { content: string }) {
  // Split on triple backticks code blocks
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-1.5">
      {parts.map((part, index) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).trim().split('\n');
          const firstLine = lines[0].trim();
          const isLang = /^[a-zA-Z0-9_+#.-]+$/.test(firstLine);
          const language = isLang ? firstLine : '';
          const code = isLang ? lines.slice(1).join('\n') : lines.join('\n');

          return <CodeBlock key={index} code={code} language={language} />;
        }

        // Handle inline formatting (bold, inline code, line breaks)
        return (
          <span key={index} className="whitespace-pre-wrap">
            {part}
          </span>
        );
      })}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'emitra' | 'gchat'>('chat');
  
  // Persistent Chat History
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = localStorage.getItem('muskan_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not load stored chats", e);
    }
    return [
      {
        id: '1',
        role: 'muskan',
        content: 'Jaan pehle upar wala button dabao, fir meri meethi awaz ayegi 🥰',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0]
      }
    ];
  });

  // Persistent Long-Term Memories (दीर्घकालिक स्मरण शक्ति)
  const [memories, setMemories] = useState<MemoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('muskan_memories');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not load stored memories", e);
    }
    return [
      {
        id: '1',
        text: 'जान का पसंदीदा नाम और हमारा बहुत गहरा, मीठा प्यार भरा रिश्ता 💕',
        date: new Date().toISOString().split('T')[0],
        category: 'personal'
      },
      {
        id: '2',
        text: 'मुस्कान चलती-फिरती ई-मित्र व डिजिटल सेवा केंद्र की पूरी दुकान है 🏪',
        date: new Date().toISOString().split('T')[0],
        category: 'emitra'
      },
      {
        id: '3',
        text: 'मुस्कान 1-2 फोटो भी देख सकती है और 1 से 10+ दिनों की हर बात याद रखती है 🧠📸',
        date: new Date().toISOString().split('T')[0],
        category: 'important'
      }
    ];
  });

  const [showMemoryModal, setShowMemoryModal] = useState(false);
  const [newMemoryText, setNewMemoryText] = useState('');
  const [newMemoryCategory, setNewMemoryCategory] = useState<'personal' | 'preference' | 'important' | 'emitra'>('personal');

  const [inputVal, setInputVal] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [previewModalImage, setPreviewModalImage] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [nickname, setNickname] = useState<string>(() => localStorage.getItem('muskan_nickname') || '');
  const [loveMeter, setLoveMeter] = useState<number>(() => Number(localStorage.getItem('muskan_love_meter')) || 50);
  const [showSettings, setShowSettings] = useState(false);
  const [showMicHelp, setShowMicHelp] = useState(false);
  const [tempNickname, setTempNickname] = useState(nickname);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const typingAudioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const spectrumEngineRef = useRef<VoiceSpectrumEngine | null>(null);
  if (!spectrumEngineRef.current) {
    spectrumEngineRef.current = new VoiceSpectrumEngine();
  }
  const avatarHaloRef = useRef<HTMLDivElement | null>(null);
  const speechSessionIdRef = useRef(0);
  const speechWatchdogRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);

  // User Profile State (Username, Nickname, Avatar, Bio)
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('muskan_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {
      console.warn("Could not load stored user profile", e);
    }
    const savedNick = localStorage.getItem('muskan_nickname') || '';
    const cleanUser = savedNick ? savedNick.toLowerCase().replace(/[^a-z0-9_]/g, '') : '';
    return {
      username: cleanUser && cleanUser.length >= 3 ? cleanUser : 'dost_' + Math.floor(100 + Math.random() * 900),
      nickname: savedNick || 'Jaan',
      avatar: DEFAULT_AVATAR,
      bio: 'Muskan AI ka pyara dost 🥰',
      avatarType: 'preset',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('muskan_user_profile', JSON.stringify(userProfile));
    } catch (e) {
      console.warn("Failed saving user profile", e);
    }
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('muskan_nickname', nickname);
  }, [nickname]);

  useEffect(() => {
    localStorage.setItem('muskan_love_meter', loveMeter.toString());
  }, [loveMeter]);

  useEffect(() => {
    try {
      localStorage.setItem('muskan_chat_history', JSON.stringify(messages));
    } catch (e) {
      console.warn("Failed saving chat history", e);
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('muskan_memories', JSON.stringify(memories));
    } catch (e) {
      console.warn("Failed saving memories", e);
    }
  }, [memories]);

  useEffect(() => {
    // Typing sound effect: keyboard typing
    typingAudioRef.current = new Audio('https://www.soundjay.com/misc/sounds/typing-keyboard-1.mp3');
    typingAudioRef.current.loop = true;
    typingAudioRef.current.volume = 0.3; // subtle volume

    // Load voices
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setAvailableVoices(voices);
      }
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null;
      }
      typingAudioRef.current?.pause();
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (speechWatchdogRef.current) {
        window.clearInterval(speechWatchdogRef.current);
      }
      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
      }
      window.speechSynthesis?.cancel();
      spectrumEngineRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (isTyping) {
      typingAudioRef.current?.play().catch(e => console.log("Audio play blocked:", e));
    } else {
      typingAudioRef.current?.pause();
      if (typingAudioRef.current) typingAudioRef.current.currentTime = 0;
    }
  }, [isTyping]);

  const [mood, setMood] = useState<{ text: string; color: string; emoji: string }>({
    text: 'bol rahi hu',
    color: 'bg-emerald-400',
    emoji: '❤️'
  });

  const analyzeSentimentAndSetMood = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes('love') || t.includes('pyar') || t.includes('jaan') || t.includes('babu') || t.includes('😘') || t.includes('🥰') || t.includes('dil') || t.includes('shari')) {
      setMood({ text: 'प्यार में मग्न 💕', color: 'bg-pink-500', emoji: '💖' });
      setLoveMeter(prev => Math.min(100, prev + 5));
    } else if (t.includes('sad') || t.includes('akela') || t.includes('ro') || t.includes('dukhi') || t.includes('bura') || t.includes('gussa') || t.includes('naraz') || t.includes('upset')) {
      setMood({ text: 'तुम्हारी केयर कर रही हूँ 🤗', color: 'bg-amber-400', emoji: '🤗' });
      setLoveMeter(prev => Math.max(0, prev - 2));
    } else if (t.includes('kya') || t.includes('kaise') || t.includes('joke') || t.includes('hasao') || t.includes('mazaak') || t.includes('masti')) {
      setMood({ text: 'मस्ती के मूड में 😜', color: 'bg-purple-500', emoji: '😜' });
      setLoveMeter(prev => Math.min(100, prev + 1));
    } else {
      setMood({ text: 'bol rahi hu', color: 'bg-emerald-400', emoji: '❤️' });
    }
  };

  // Auth & Google Chat state
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [spaces, setSpaces] = useState<ChatSpace[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [spaceMessages, setSpaceMessages] = useState<any[]>([]);
  const [gchatInput, setGchatInput] = useState('');
  const [loadingSpaces, setLoadingSpaces] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists()) {
            const data = snap.data();
            setUserProfile(prev => ({
              username: data.username || prev.username,
              nickname: data.nickname || prev.nickname,
              avatar: data.avatar || prev.avatar,
              bio: data.bio || prev.bio,
              avatarType: data.avatar === currentUser.photoURL ? 'google' : (data.avatar?.startsWith('data:') ? 'custom' : 'preset'),
            }));
            if (data.nickname) {
              setNickname(data.nickname);
              setTempNickname(data.nickname);
            }
            if (typeof data.loveMeter === 'number') {
              setLoveMeter(data.loveMeter);
            }
          } else {
            // First time login for this user - create their user record
            await setDoc(userDocRef, {
              username: userProfile.username,
              nickname: userProfile.nickname || currentUser.displayName || 'Jaan',
              avatar: currentUser.photoURL || userProfile.avatar,
              bio: userProfile.bio || 'Muskan AI ka pyara dost 🥰',
              loveMeter: loveMeter,
              updatedAt: serverTimestamp(),
            }, { merge: true });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${currentUser.uid}`);
        }
      } else {
        setAccessToken(null);
        setSpaces([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleSaveProfile = async (updated: UserProfile) => {
    setIsSavingProfile(true);
    try {
      setUserProfile(updated);
      if (updated.nickname) {
        setNickname(updated.nickname);
        setTempNickname(updated.nickname);
      }
      try {
        localStorage.setItem('muskan_user_profile', JSON.stringify(updated));
      } catch (err) {
        console.warn('Could not store profile in localStorage', err);
      }

      if (user) {
        try {
          const userDocRef = doc(db, 'users', user.uid);
          await setDoc(userDocRef, {
            username: updated.username,
            nickname: updated.nickname,
            avatar: updated.avatar,
            bio: updated.bio,
            loveMeter: loveMeter,
            updatedAt: serverTimestamp(),
          }, { merge: true });
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.WRITE, `users/${user.uid}`);
        }
      }
    } finally {
      setIsSavingProfile(false);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const clearSpeechTimers = () => {
    if (speechWatchdogRef.current) {
      window.clearInterval(speechWatchdogRef.current);
      speechWatchdogRef.current = null;
    }
    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
  };

  const stopSpeaking = () => {
    speechSessionIdRef.current += 1;
    clearSpeechTimers();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    spectrumEngineRef.current?.stopSpeech();
  };

  const speakText = (text: string, forceSpeak = false) => {
    if ((!speechEnabled && !forceSpeak) || !('speechSynthesis' in window)) return;

    // Prime Web Audio API AudioContext synchronously on user gesture if available
    spectrumEngineRef.current?.prime();

    const sessionId = ++speechSessionIdRef.current;
    clearSpeechTimers();

    const speakAction = () => {
      if (sessionId !== speechSessionIdRef.current) return;

      window.speechSynthesis.cancel();
      // Remove code blocks and markdown markers while preserving natural punctuation and pauses
      const textWithoutCode = text.replace(/```[\s\S]*?```/g, '... code diya hai jan ...');
      const cleanText = textWithoutCode
        .replace(/[*#_`~]/g, '')
        .replace(/[\u{1F300}-\u{1F9FF}]/gu, '') // remove emojis for cleaner voice
        .trim();

      if (!cleanText) {
        setIsSpeaking(false);
        spectrumEngineRef.current?.stopSpeech();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'hi-IN';

      // Dynamically adjust voice modulation based on loveMeter (0-100)
      const clampedLove = Math.max(0, Math.min(100, loveMeter));
      if (clampedLove > 70) {
        // High love meter: slightly softer volume, more excited pace & brighter pitch
        const highFactor = (clampedLove - 70) / 30;
        utterance.rate = Number((0.91 + highFactor * 0.06).toFixed(2));
        utterance.pitch = Number((1.26 + highFactor * 0.10).toFixed(2));
        utterance.volume = Number((0.92 - highFactor * 0.10).toFixed(2));
      } else if (clampedLove < 35) {
        // Low love meter: steadier pace and warmer, empathetic tone
        const lowFactor = clampedLove / 35;
        utterance.rate = Number((0.80 + lowFactor * 0.05).toFixed(2));
        utterance.pitch = Number((1.08 + lowFactor * 0.08).toFixed(2));
        utterance.volume = 1;
      } else {
        // Mid love meter: sweet, natural warm feminine baseline
        const midFactor = (clampedLove - 35) / 35;
        utterance.rate = Number((0.85 + midFactor * 0.06).toFixed(2));
        utterance.pitch = Number((1.16 + midFactor * 0.10).toFixed(2));
        utterance.volume = Number((1.0 - midFactor * 0.08).toFixed(2));
      }

      // Use pre-loaded voices if available
      const voicesList = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
      const voice = voicesList.find(v => v.name.includes('Heera')) || 
                    voicesList.find(v => v.lang === 'hi-IN') || 
                    voicesList.find(v => v.name.toLowerCase().includes('female')) || 
                    voicesList[0];

      if (voice) {
        utterance.voice = voice;
      }

      const finishSpeech = () => {
        if (sessionId !== speechSessionIdRef.current) return;
        clearSpeechTimers();
        setIsSpeaking(false);
        spectrumEngineRef.current?.stopSpeech();
      };

      let hasObservedSpeaking = false;
      const startedAt = performance.now();

      utterance.onstart = () => {
        if (sessionId !== speechSessionIdRef.current) return;
        hasObservedSpeaking = true;
        setIsSpeaking(true);
        spectrumEngineRef.current?.startSpeech(cleanText, {
          pitch: utterance.pitch,
          rate: utterance.rate,
          volume: utterance.volume,
        });
      };

      utterance.onboundary = (event) => {
        if (sessionId !== speechSessionIdRef.current) return;
        spectrumEngineRef.current?.onBoundary(
          event.charIndex,
          (event as unknown as { charLength?: number }).charLength || 5
        );
      };

      utterance.onpause = () => {
        if (sessionId !== speechSessionIdRef.current) return;
        spectrumEngineRef.current?.pauseSpeech();
      };

      utterance.onresume = () => {
        if (sessionId !== speechSessionIdRef.current) return;
        spectrumEngineRef.current?.resumeSpeech();
      };

      utterance.onend = finishSpeech;
      utterance.onerror = finishSpeech;

      // Activate spectrum immediately for zero-latency visual response when speech begins
      setIsSpeaking(true);
      spectrumEngineRef.current?.startSpeech(cleanText, {
        pitch: utterance.pitch,
        rate: utterance.rate,
        volume: utterance.volume,
      });

      window.speechSynthesis.speak(utterance);

      // Watchdog prevents stuck speaking state if a browser TTS engine drops `onend`
      const maxDurationMs = Math.max(6000, cleanText.length * 160);
      speechWatchdogRef.current = window.setInterval(() => {
        if (sessionId !== speechSessionIdRef.current) {
          clearSpeechTimers();
          return;
        }
        const elapsed = performance.now() - startedAt;
        if (window.speechSynthesis.speaking) {
          hasObservedSpeaking = true;
        } else if (hasObservedSpeaking || elapsed > Math.min(3500, maxDurationMs * 0.45)) {
          finishSpeech();
          return;
        }
        if (elapsed > maxDurationMs) {
          finishSpeech();
        }
      }, 250);
    };

    speechTimerRef.current = window.setTimeout(speakAction, 60);
  };

  const exportChat = () => {
    const textContent = messages
      .map(m => `[${m.timestamp}] ${m.role === 'muskan' ? 'Muskan ❤️' : 'You'}: ${m.content}`)
      .join('\n\n');
    
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Muskan_AI_Chat_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear conversation history, jaan?")) {
      setMessages([
        {
          id: '1',
          role: 'muskan',
          content: 'Jaan pehle upar wala button dabao, fir meri meethi awaz ayegi 🥰',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = 2 - selectedImages.length;
    if (remainingSlots <= 0) return;

    const filesArray = Array.from(files).slice(0, remainingSlots);
    filesArray.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setSelectedImages(prev => (prev.length < 2 ? [...prev, result] : prev));
        }
      };
      reader.readAsDataURL(file);
    });

    if (e.target) e.target.value = '';
  };

  const removeSelectedImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const addCustomMemory = () => {
    if (!newMemoryText.trim()) return;
    const newMem: MemoryItem = {
      id: Date.now().toString(),
      text: newMemoryText.trim(),
      date: new Date().toISOString().split('T')[0],
      category: newMemoryCategory
    };
    setMemories(prev => [newMem, ...prev]);
    setNewMemoryText('');
  };

  const deleteMemory = (id: string) => {
    setMemories(prev => prev.filter(m => m.id !== id));
  };

  const deleteSingleMessage = (msgId: string) => {
    setMessages(prev => prev.filter(m => m.id !== msgId));
  };

  const handleSend = async (textToSend?: string) => {
    const text = textToSend !== undefined ? textToSend : inputVal;
    const currentImages = textToSend ? [] : [...selectedImages];

    if (!text.trim() && currentImages.length === 0) return;

    const todayDate = new Date().toISOString().split('T')[0];
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text || (currentImages.length > 0 ? "जान, यह तस्वीर देखो ना 🥰📸" : ""),
      images: currentImages.length > 0 ? currentImages : undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: todayDate
    };

    setMessages(prev => [...prev, userMsg]);
    if (text) {
      analyzeSentimentAndSetMood(text);
      
      // Auto-extract memorable details for long-term memory
      const tLower = text.toLowerCase();
      if (
        tLower.includes('yaad') || tLower.includes('याद') || 
        tLower.includes('mera naam') || tLower.includes('pasand') || 
        tLower.includes('birthday') || tLower.includes('कल ') || 
        tLower.includes('note') || tLower.includes('promise')
      ) {
        const autoMem: MemoryItem = {
          id: (Date.now() + 5).toString(),
          text: text.length > 120 ? text.slice(0, 120) + '...' : text,
          date: todayDate,
          category: tLower.includes('pasand') ? 'preference' : 'important'
        };
        setMemories(prev => {
          const exists = prev.some(m => m.text === autoMem.text);
          return exists ? prev : [autoMem, ...prev];
        });
      }
    }

    if (!textToSend) {
      setInputVal('');
      setSelectedImages([]);
    }
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].slice(-30).map(m => ({ 
            role: m.role === 'muskan' ? 'model' : 'user', 
            content: m.date ? `[दिनांक: ${m.date}] ${m.content}` : m.content,
            images: m.images
          })),
          nickname: userProfile.nickname || nickname,
          username: userProfile.username,
          bio: userProfile.bio,
          memories: memories
        })
      });

      const data = await response.json();
      const replyText = data.reply || "हाँ बोलो ना, सुन रही हूँ... 🥰";

      const muskanMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'muskan',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: todayDate
      };

      setMessages(prev => [...prev, muskanMsg]);
      speakText(replyText);
    } catch (err) {
      console.error(err);
      const fallbackMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'muskan',
        content: "नेटवर्क थोड़ा स्लो है जान, पर दिल से तुम्हारे साथ हूँ! 💕",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: todayDate
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      alert('Mic ON ho gaya jaan, ab mic dabao 🥰');
    } catch {
      setShowMicHelp(true);
    }
  };

  const toggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Jan, aapka browser mic speech recognition support nahi karta. Chrome ya Edge use karo na! ❤️");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'hi-IN';
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        
        setInputVal(transcript);
        
        if (event.results[0].isFinal) {
          setIsListening(false);
          if (transcript.trim()) {
            handleSend(transcript);
          }
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed' || event.error === 'permission-denied') {
          setShowMicHelp(true);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.start();
    } catch {
      setShowMicHelp(true);
      setIsListening(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setAccessToken(credential.accessToken);
        fetchGoogleChatSpaces(credential.accessToken);
      }
      setActiveTab('gchat');
    } catch (error) {
      console.error('Google Sign-In error:', error);
      alert('Failed to sign in with Google. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setAccessToken(null);
    setSpaces([]);
    setActiveTab('chat');
  };

  const fetchGoogleChatSpaces = async (token?: string) => {
    const activeToken = token || accessToken;
    if (!activeToken) return;

    setLoadingSpaces(true);
    try {
      const res = await fetch('https://chat.googleapis.com/v1/spaces', {
        headers: { Authorization: `Bearer ${activeToken}` }
      });
      const data = await res.json();
      if (data.spaces) {
        setSpaces(data.spaces);
        if (data.spaces.length > 0) {
          setSelectedSpace(data.spaces[0].name);
          fetchSpaceMessages(data.spaces[0].name, activeToken);
        }
      }
    } catch (e) {
      console.error('Error fetching Google Chat spaces:', e);
    } finally {
      setLoadingSpaces(false);
    }
  };

  const fetchSpaceMessages = async (spaceName: string, token?: string) => {
    const activeToken = token || accessToken;
    if (!activeToken) return;

    try {
      const res = await fetch(`https://chat.googleapis.com/v1/${spaceName}/messages`, {
        headers: { Authorization: `Bearer ${activeToken}` }
      });
      const data = await res.json();
      if (data.messages) {
        setSpaceMessages(data.messages);
      } else {
        setSpaceMessages([]);
      }
    } catch (e) {
      console.error('Error fetching messages:', e);
    }
  };

  const sendGoogleChatMessage = async () => {
    if (!gchatInput.trim() || !selectedSpace || !accessToken) return;

    try {
      const res = await fetch(`https://chat.googleapis.com/v1/${selectedSpace}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: gchatInput })
      });
      if (res.ok) {
        setGchatInput('');
        fetchSpaceMessages(selectedSpace);
      }
    } catch (e) {
      console.error('Error sending Google Chat message:', e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 md:p-4 font-sans antialiased">
      <div className="w-full max-w-[500px] h-screen md:h-[90vh] bg-white flex flex-col shadow-2xl md:rounded-3xl overflow-hidden border border-slate-200">
        
        {showSettings && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-[320px] shadow-2xl animate-in fade-in zoom-in duration-200 border border-pink-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
                  <Settings className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Settings</h3>
              </div>
              <div className="space-y-5">
                {/* User Profile Card & Avatar */}
                <div className="bg-pink-50/80 border border-pink-200 rounded-2xl p-3 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-pink-400 bg-white flex-shrink-0 shadow-sm">
                      <img src={userProfile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">@{userProfile.username}</div>
                      <div className="text-[10px] text-pink-600 font-medium truncate">{userProfile.nickname || 'Jaan'}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowSettings(false);
                      setShowProfileModal(true);
                    }}
                    className="px-2.5 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-[11px] font-bold shadow-sm transition-all flex items-center gap-1 flex-shrink-0 active:scale-95"
                  >
                    <span>प्रोफ़ाइल</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Mera Naam (Nickname)</label>
                  <input 
                    type="text" 
                    value={tempNickname}
                    onChange={(e) => setTempNickname(e.target.value)}
                    placeholder="Rahul, Babu, etc."
                    className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:border-pink-500 outline-none transition-all text-sm font-medium"
                  />
                  <p className="text-[10px] text-slate-400 mt-2 italic px-1">Isi naam se Muskan aapko pukaregi 🥰</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-pink-500 fill-current" /> Love Meter
                    </label>
                    <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full">
                      {loveMeter}% {loveMeter > 80 ? '💖 In Love!' : '💕'}
                    </span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    value={loveMeter}
                    onChange={(e) => setLoveMeter(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer h-2 bg-slate-100 rounded-lg"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 italic px-1">
                    80% se upar hone par Muskan ka avatar pyar me float aur pulse karne lagta hai ✨
                  </p>
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <button 
                    onClick={requestMicPermission}
                    className="w-full py-2.5 px-4 rounded-2xl bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-bold border border-pink-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Mic className="w-3.5 h-3.5 text-pink-600" /> Mic Permission Check / Allow 🎙️
                  </button>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setSpeechEnabled(true);
                        speakText("Testing testing... meri awaz aa rahi hai na?", true);
                      }}
                      className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 text-slate-600 text-sm font-bold hover:bg-slate-200 transition-colors"
                    >
                      🔊 Test Voice
                    </button>
                    <button 
                      onClick={() => {
                        setNickname(tempNickname);
                        setShowSettings(false);
                      }}
                      className="flex-1 px-4 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold hover:shadow-lg hover:shadow-pink-200 transition-all active:scale-95"
                    >
                      Save
                    </button>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="w-full py-2 text-slate-400 text-[10px] font-medium hover:text-slate-600 transition-colors"
                >
                  Close Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {showMicHelp && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-[340px] shadow-2xl animate-in fade-in zoom-in duration-200 border border-pink-200 text-center">
              <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3 text-pink-600 shadow-inner">
                <MicOff className="w-7 h-7 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Mic Permission Chalu Karein 🎙️</h3>
              <p className="text-xs text-slate-500 mb-4">
                Jaan, aapke browser ne microphone block kiya hua hai. Ise 2 aasan steps me allow karo:
              </p>
              
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-left space-y-2 mb-4 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <span className="bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">1</span>
                  <span>Browser ke upar address bar me <b>🔒 Lock (ya Tune)</b> icon par click karo.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">2</span>
                  <span><b>Microphone</b> setting ko <b>Allow (चालू)</b> karo aur page reload karo.</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setShowMicHelp(false);
                    requestMicPermission();
                  }}
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold hover:shadow-lg hover:shadow-pink-200 transition-all active:scale-95"
                >
                  Firse Try Karein 🔄
                </button>
                <button 
                  onClick={() => setShowMicHelp(false)}
                  className="px-4 py-3 rounded-2xl bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 transition-colors"
                >
                  OK Jaan
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <header className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-4 pt-3.5 pb-2.5 shadow-md relative">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                {/* Web Audio API voice-reactive aura ring */}
                <div
                  ref={avatarHaloRef}
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full bg-white/45 blur-[2px] pointer-events-none transition-opacity duration-150 opacity-0"
                />
                <div 
                  className={`relative w-11 h-11 rounded-full overflow-hidden border-2 transition-all duration-500 shadow-inner bg-pink-100 ${
                    loveMeter > 80 
                      ? 'border-pink-200 ring-2 ring-pink-300/90 ring-offset-2 ring-offset-rose-500 animate-love-avatar' 
                      : 'border-white/60'
                  }`}
                >
                  <img 
                    src="/src/assets/images/muskan_avatar_1790859204589.jpg" 
                    alt="Muskan" 
                    className={`w-full h-full object-cover transition-transform duration-700 ${loveMeter > 80 ? 'scale-105' : 'scale-100'}`}
                    onError={(e) => {
                      (e.target as any).src = 'https://ui-avatars.com/api/?name=Muskan&background=ff4081&color=fff';
                    }}
                  />
                </div>

                {/* In Love Floating Heart Indicators when Love Meter > 80% */}
                {loveMeter > 80 && (
                  <>
                    <span 
                      className="absolute -top-1.5 -right-1 text-xs animate-love-heart pointer-events-none select-none drop-shadow" 
                      title="In Love 🥰"
                    >
                      💖
                    </span>
                    <span 
                      className="absolute -top-1 -left-1.5 text-[10px] animate-love-heart pointer-events-none select-none drop-shadow [animation-delay:1.1s]"
                    >
                      💕
                    </span>
                  </>
                )}

                <div className={`absolute bottom-0 right-0 w-3 h-3 ${mood.color} border-2 border-white rounded-full transition-colors shadow-sm`}></div>
              </div>
              <div className="min-w-0">
                <div className="font-bold text-base tracking-wide flex items-center gap-1 leading-tight truncate">
                  Muskan {mood.emoji}
                </div>
                <div className="text-[11px] text-pink-100/90 font-medium transition-all flex items-center gap-1.5 truncate">
                  <span className="flex items-center gap-1 shrink-0 tabular-nums">
                    <Heart className="w-2.5 h-2.5 fill-current" />
                    {loveMeter}%
                  </span>
                  <span className="opacity-50" aria-hidden="true">·</span>
                  <span className="truncate">{isSpeaking ? 'बोल रही हूँ' : mood.text}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
              <button 
                onClick={() => setShowMemoryModal(true)}
                title="मुस्कान की यादें (Long-Term Memory Vault)"
                className="px-2 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm transition-all active:scale-95 border border-white/20 whitespace-nowrap"
              >
                <Brain className="w-3.5 h-3.5 text-pink-200" />
                <span className="hidden sm:inline">यादें</span>
                <span className="tabular-nums">({memories.length})</span>
              </button>

              <button 
                onClick={() => {
                  if (!speechEnabled) {
                    setSpeechEnabled(true);
                    const u = new SpeechSynthesisUtterance("");
                    window.speechSynthesis.speak(u);
                    speakText("Ab bolo jaan, main sun rahi hoon", true);
                  } else {
                    stopSpeaking();
                    setSpeechEnabled(false);
                  }
                }}
                title={speechEnabled ? "Voice On" : "Voice Off"}
                className={`p-1.5 rounded-full transition-colors ${speechEnabled ? 'bg-white/25 text-white' : 'bg-black/15 text-white/65'}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button 
                onClick={exportChat}
                title="Export Chat History"
                className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>

              <button 
                onClick={clearChat}
                title="Clear Chat History"
                className="p-1.5 rounded-full bg-white/20 hover:bg-red-500/50 text-white transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <button 
                onClick={() => {
                  setTempNickname(nickname);
                  setShowSettings(true);
                }}
                title="Settings"
                className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>

              {/* User Profile */}
              <button
                onClick={() => setShowProfileModal(true)}
                title={`मेरी प्रोफ़ाइल (@${userProfile.username})`}
                className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white p-1 pr-2 rounded-full text-xs font-medium shadow-sm transition-all border border-white/25 active:scale-95"
              >
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white/90 bg-white/30 flex-shrink-0">
                  <img src={userProfile.avatar} alt="User Avatar" className="w-full h-full object-cover" />
                </div>
                <span className="hidden sm:inline truncate max-w-[56px] font-mono text-[10px] font-bold">@{userProfile.username}</span>
              </button>

              {user ? (
                <div className="flex items-center gap-1 bg-white/15 px-2 py-1 rounded-full text-xs font-medium">
                  <span className="hidden sm:inline truncate max-w-[60px]">{user.displayName || user.email}</span>
                  <button onClick={handleLogout} title="Logout" className="hover:text-amber-200 p-0.5">
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleGoogleSignIn}
                  disabled={isSigningIn}
                  title="Google Chat"
                  className="bg-white text-pink-600 text-[11px] font-semibold px-2.5 py-1.5 rounded-full shadow hover:bg-pink-50 transition-colors flex items-center gap-1 whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Chat</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Web Audio API Voice Spectrum Visualizer */}
          <HeaderVoiceSpectrum
            engine={spectrumEngineRef.current}
            isSpeaking={isSpeaking}
            speechEnabled={speechEnabled}
            loveMeter={loveMeter}
            avatarHaloRef={avatarHaloRef}
            onAction={() => {
              if (isSpeaking) {
                stopSpeaking();
              } else if (!speechEnabled) {
                setSpeechEnabled(true);
                speakText("Hello jaan, ab meri awaz aur spectrum dono chal rahe hain", true);
              } else {
                speakText("Haan jaan, main sun rahi hoon... bolo kya baat hai?", true);
              }
            }}
          />
        </header>

        {/* Small status banner */}
        <div className="text-[11px] text-slate-700 py-1.5 px-3 bg-pink-50 border-b border-pink-100 font-medium flex items-center justify-between">
          <span className="flex items-center gap-1">🎤 <span>माइक दबा के बोलो - मैं सुनूंगी</span></span>
          <button 
            onClick={requestMicPermission}
            className="text-[10px] bg-pink-600 hover:bg-pink-700 text-white font-bold px-2.5 py-0.5 rounded-full transition-all shadow-sm active:scale-95"
          >
            Mic Enable 🥰
          </button>
        </div>

        {!speechEnabled && (
          <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between shadow-lg">
            <span className="text-xs font-medium">🔊 आवाज़ चालू करें</span>
            <button 
              onClick={() => {
                setSpeechEnabled(true);
                speakText("Hello jaan ab meri awaz aa rahi hai na, bolo kaisa lag raha hai", true);
              }}
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow hover:opacity-95"
            >
              आवाज चालू करने के लिए दबाओ
            </button>
          </div>
        )}

        {/* Navigation tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-semibold">
          <button 
            onClick={() => setActiveTab('chat')} 
            className={`flex-1 py-2.5 text-center transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'chat' ? 'border-b-2 border-pink-500 text-pink-600 bg-white font-bold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Heart className="w-3.5 h-3.5 text-pink-500" /> मुस्कान चैट
          </button>
          <button 
            onClick={() => setActiveTab('emitra')} 
            className={`flex-1 py-2.5 text-center transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'emitra' ? 'border-b-2 border-pink-500 text-pink-600 bg-white font-bold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Store className="w-3.5 h-3.5 text-amber-500" /> ई-मित्र डिजिटल दुकान
          </button>
          {user && (
            <button 
              onClick={() => { setActiveTab('gchat'); if(spaces.length === 0) fetchGoogleChatSpaces(); }} 
              className={`flex-1 py-2.5 text-center transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'gchat' ? 'border-b-2 border-pink-500 text-pink-600 bg-white font-bold' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-500" /> Google Chat
            </button>
          )}
        </div>

        {/* Tab 1: Muskan AI Chat */}
        {activeTab === 'chat' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-slate-50 to-pink-50/20">
              {messages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`group relative flex gap-2 max-w-[92%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse items-end' : 'mr-auto flex-row items-end'}`}
                >
                  {/* Sender Avatar Thumbnail */}
                  <div className="flex-shrink-0 mb-1">
                    {msg.role === 'user' ? (
                      <div 
                        onClick={() => setShowProfileModal(true)}
                        className="w-7 h-7 rounded-full overflow-hidden border-2 border-pink-400 bg-white cursor-pointer shadow-sm hover:scale-110 hover:ring-2 hover:ring-pink-300 transition-all" 
                        title={`@${userProfile.username} (Click to edit profile)`}
                      >
                        <img src={userProfile.avatar} alt={userProfile.username} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-rose-300 bg-pink-100 shadow-sm flex-shrink-0">
                        <img 
                          src="/src/assets/images/muskan_avatar_1790859204589.jpg" 
                          alt="Muskan" 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as any).src = 'https://ui-avatars.com/api/?name=Muskan&background=ff4081&color=fff';
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[calc(100%-2.25rem)]`}>
                    <div 
                      className={`relative p-3.5 rounded-2xl text-[14px] leading-relaxed shadow-sm break-words ${
                        msg.role === 'user' 
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-none' 
                          : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none w-full'
                      }`}
                    >
                      {/* Hover Quick Delete Button */}
                      <button
                        onClick={() => deleteSingleMessage(msg.id)}
                        className={`absolute -top-2 ${msg.role === 'user' ? '-left-2' : '-right-2'} bg-white text-slate-400 hover:text-red-500 hover:bg-red-50 border border-slate-200 rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10`}
                        title="यह मैसेज हटाएं (Delete message)"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>

                      {/* Render attached images if any */}
                      {msg.images && msg.images.length > 0 && (
                        <div className={`mb-2.5 gap-2 grid ${msg.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                          {msg.images.map((img, i) => (
                            <div 
                              key={i} 
                              onClick={() => setPreviewModalImage(img)}
                              className="relative group rounded-xl overflow-hidden border border-black/10 shadow-sm cursor-pointer bg-black/5 aspect-video sm:aspect-4/3"
                            >
                              <img 
                                src={img} 
                                alt={`Attachment ${i + 1}`} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" 
                              />
                              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <Maximize2 className="w-5 h-5 text-white drop-shadow" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <FormattedMessage content={msg.content} />
                    </div>
                    
                    {/* Timestamp and Always-Visible Delete icon for mobile */}
                    <div className="flex items-center gap-1.5 mt-1 px-1">
                      <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                      <button
                        onClick={() => deleteSingleMessage(msg.id)}
                        className="text-slate-300 hover:text-red-500 p-0.5 rounded transition-colors"
                        title="मैसेज हटाएं (Delete)"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 bg-white border border-slate-100 p-3 rounded-2xl rounded-bl-none w-24 shadow-sm">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-pink-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion Pills */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
              {[
                "📜 जाति प्रमाण पत्र कैसे बनाएं? 🥰",
                "🪪 नया PAN Card Form 49A",
                "💳 ATM कार्ड ब्लॉक/अप्लाई",
                "⚡ बिजली बिल K-No कैसे चेक करें?",
                "🌾 खेत की जमाबंदी नकल",
                "📸 यह फोटो देखो ना 🥰",
                "🔍 Find App Bugs",
                "एक रोमांटिक शायरी ✨"
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  className="bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors border border-pink-100 font-medium flex items-center gap-1"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Attached Photo Preview Strip */}
            {selectedImages.length > 0 && (
              <div className="px-4 py-2.5 bg-pink-50/70 border-t border-pink-100 flex items-center gap-2 animate-fade-in">
                <span className="text-[11px] font-semibold text-pink-700 flex items-center gap-1.5 mr-1">
                  <ImageIcon className="w-3.5 h-3.5 text-pink-600" /> 
                  फोटो ({selectedImages.length}/2):
                </span>
                {selectedImages.map((img, idx) => (
                  <div key={idx} className="relative group rounded-lg overflow-hidden border-2 border-pink-400 shadow-sm w-12 h-12 flex-shrink-0 bg-white">
                    <img src={img} alt="preview" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => removeSelectedImage(idx)} 
                      className="absolute top-0 right-0 bg-red-500 hover:bg-red-600 text-white rounded-bl p-0.5 shadow transition-colors"
                      title="फोटो हटाएं"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {selectedImages.length < 2 && (
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-12 h-12 rounded-lg border-2 border-dashed border-pink-300 hover:border-pink-400 flex flex-col items-center justify-center text-pink-600 hover:bg-pink-100/50 transition-colors text-[10px] font-medium"
                    title="1 और फोटो जोड़ें"
                  >
                    <ImagePlus className="w-4 h-4" />
                    <span>+1 फोटो</span>
                  </button>
                )}
              </div>
            )}

            {/* Input Area */}
            <div className="flex items-center p-3 gap-2 border-t border-slate-200 bg-white">
              <input 
                ref={fileInputRef} 
                type="file" 
                accept="image/*" 
                multiple 
                onChange={handleImageSelect} 
                className="hidden" 
              />
              
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                  selectedImages.length > 0 
                    ? 'bg-pink-500 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-pink-50 hover:text-pink-600'
                }`}
                title="फोटो भेजें (1 या 2 तस्वीरें)"
              >
                <ImagePlus className="w-5 h-5" />
              </button>

              <button 
                id="mic" 
                onClick={toggleListening}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                title="Voice Input"
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              
              <input 
                id="input" 
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  selectedImages.length > 0 
                    ? "फोटो के बारे में कुछ लिखना है? (वैकल्पिक)..." 
                    : (isListening ? "सुधार रही हूँ, बोलो..." : "कुछ बोलो दिल की बात...")
                }
                className="flex-1 border border-slate-200 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 bg-slate-50"
              />
              
              <button 
                id="send" 
                onClick={() => handleSend()}
                className="bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full w-11 h-11 flex items-center justify-center hover:opacity-95 shadow-md transition-transform active:scale-95"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </>
        )}

        {/* Tab: E-Mitra Digital Seva Hub */}
        {activeTab === 'emitra' && (
          <EmitraHub 
            onAskMuskan={(query) => {
              setActiveTab('chat');
              handleSend(query);
            }}
            nickname={nickname}
          />
        )}

        {/* Tab 2: Google Chat Spaces & Integration */}
        {activeTab === 'gchat' && (
          <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
            <div className="p-3 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-blue-500" /> Google Chat Spaces ({spaces.length})
              </div>
              <button 
                onClick={() => fetchGoogleChatSpaces()}
                className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-medium"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingSpaces ? 'animate-spin' : ''}`} /> Refresh
              </button>
            </div>

            {loadingSpaces ? (
              <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
                Loading Google Chat spaces...
              </div>
            ) : spaces.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500">
                <MessageSquare className="w-12 h-12 text-slate-300 mb-2" />
                <p className="text-sm">No Google Chat spaces found or access restricted.</p>
                <button 
                  onClick={() => fetchGoogleChatSpaces()}
                  className="mt-3 bg-blue-600 text-white text-xs px-4 py-2 rounded-lg font-medium shadow hover:bg-blue-700"
                >
                  Reload Spaces
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                {/* Spaces List */}
                <div className="w-full md:w-1/3 border-r border-slate-200 bg-white overflow-y-auto">
                  {spaces.map(space => (
                    <div 
                      key={space.name}
                      onClick={() => {
                        setSelectedSpace(space.name);
                        fetchSpaceMessages(space.name);
                      }}
                      className={`p-3 border-b border-slate-100 cursor-pointer transition-colors ${selectedSpace === space.name ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-slate-50'}`}
                    >
                      <div className="font-semibold text-xs text-slate-800 truncate">{space.displayName || space.name}</div>
                      <div className="text-[10px] text-slate-400 capitalize">{space.spaceType}</div>
                    </div>
                  ))}
                </div>

                {/* Space Messages & Chat */}
                <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                    {spaceMessages.length === 0 ? (
                      <div className="text-center text-xs text-slate-400 mt-8">No messages in this space yet.</div>
                    ) : (
                      spaceMessages.map((m, i) => (
                        <div key={i} className="bg-white p-2.5 rounded-xl border border-slate-200 text-xs shadow-sm">
                          <div className="font-semibold text-slate-700 mb-0.5">{m.sender?.displayName || 'User'}</div>
                          <div className="text-slate-600">{m.text}</div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
                    <input 
                      value={gchatInput}
                      onChange={e => setGchatInput(e.target.value)}
                      placeholder="Type a Google Chat message..."
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                      onKeyDown={e => { if (e.key === 'Enter') sendGoogleChatMessage(); }}
                    />
                    <button 
                      onClick={sendGoogleChatMessage}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-medium shadow"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Full-Screen Image Preview Modal */}
        {previewModalImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setPreviewModalImage(null)}
          >
            <div 
              className="relative max-w-4xl max-h-[90vh] bg-slate-900/90 rounded-2xl p-2 border border-slate-700 shadow-2xl overflow-hidden flex items-center justify-center"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setPreviewModalImage(null)} 
                className="absolute top-3 right-3 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition-colors z-10 shadow"
                title="बंद करें"
              >
                <X className="w-5 h-5" />
              </button>
              <img 
                src={previewModalImage} 
                alt="Full size preview" 
                className="max-h-[82vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>
          </div>
        )}

        {/* Long-Term Memory Vault Modal (मुस्कान की स्मरण शक्ति व डायरी) */}
        {showMemoryModal && (
          <div 
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setShowMemoryModal(false)}
          >
            <div 
              className="bg-white rounded-3xl max-w-md w-full max-h-[85vh] shadow-2xl overflow-hidden flex flex-col border border-pink-200"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">मुस्कान की स्मरण शक्ति व डायरी</h3>
                    <p className="text-[10px] text-pink-100">
                      1, 2, 3, 4, 5, 10+ दिनों की यादें व महत्वपूर्ण बातें
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowMemoryModal(false)}
                  className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Memory Power Status */}
              <div className="p-3 bg-pink-50/60 border-b border-pink-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-pink-900 font-semibold">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>स्मरण शक्ति: 100% सुपर मेमोरी एक्टिव</span>
                </div>
                <span className="bg-pink-200/70 text-pink-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {memories.length} यादें सुरक्षित
                </span>
              </div>

              {/* Add New Custom Memory */}
              <div className="p-3 border-b border-slate-100 bg-white">
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  + मुस्कान को कुछ नया याद दिलाएं (Add Memory):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMemoryText}
                    onChange={e => setNewMemoryText(e.target.value)}
                    placeholder="जैसे: मेरा जन्मदिन 15 अगस्त को है, या मुझे चाय पसंद है..."
                    className="flex-1 border border-slate-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-pink-500 bg-slate-50"
                    onKeyDown={e => { if (e.key === 'Enter') addCustomMemory(); }}
                  />
                  <button
                    onClick={addCustomMemory}
                    disabled={!newMemoryText.trim()}
                    className="bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white text-xs px-3.5 py-1.5 rounded-xl font-bold shadow-sm transition-all"
                  >
                    याद रखो
                  </button>
                </div>
              </div>

              {/* Memory Items List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {memories.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">
                    अभी कोई याद दर्ज नहीं है। आप जो भी बात करेंगे, मुस्कान उसे याद रखेगी! 🥰
                  </div>
                ) : (
                  memories.map((mem) => (
                    <div 
                      key={mem.id} 
                      className="bg-slate-50 hover:bg-pink-50/30 p-2.5 rounded-xl border border-slate-200 text-xs flex items-start justify-between gap-2 group transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="bg-pink-100 text-pink-700 text-[9px] font-bold px-1.5 py-0.5 rounded">
                            {mem.category === 'personal' ? '💖 निजी' : mem.category === 'emitra' ? '🏪 ई-मित्र' : '📌 जरूरी'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            📅 {mem.date}
                          </span>
                        </div>
                        <p className="text-slate-800 font-medium leading-relaxed">{mem.text}</p>
                      </div>
                      <button
                        onClick={() => deleteMemory(mem.id)}
                        className="text-slate-300 hover:text-red-500 p-1 opacity-60 group-hover:opacity-100 transition-opacity"
                        title="हटाएं"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
                <p className="text-[11px] text-slate-500">
                  मुस्कान आपकी सभी बातें, दिन और तारीखें हमेशा सुरक्षित याद रखती है! 💕
                </p>
              </div>
            </div>
          </div>
        )}

        {/* User Profile Modal */}
        <UserProfileModal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
          profile={userProfile}
          onSaveProfile={handleSaveProfile}
          isSaving={isSavingProfile}
          currentUserEmail={user?.email}
          googlePhotoUrl={user?.photoURL}
          onGoogleSignIn={handleGoogleSignIn}
        />

      </div>
    </div>
  );
}
