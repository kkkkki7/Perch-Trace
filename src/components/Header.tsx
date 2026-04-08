import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Mic, Loader2 } from 'lucide-react';
import { Bird } from '../constants';
import { GoogleGenAI, Modality } from "@google/genai";

interface HeaderProps {
  selectedBird: Bird;
}

export const Header = ({ selectedBird }: HeaderProps) => {
  const [isNarrating, setIsNarrating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const bgSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const bgBufferRef = useRef<AudioBuffer | null>(null);
  const aiRef = useRef<any>(null);

  useEffect(() => {
    // 初始化 Gemini AI
    if (!aiRef.current) {
      aiRef.current = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    
    // 预加载背景音乐
    preloadBackgroundMusic();

    return () => {
      stopNarrating();
    };
  }, []);

  const preloadBackgroundMusic = async () => {
    if (bgBufferRef.current || !aiRef.current) return;
    
    try {
      const response = await aiRef.current.models.generateContentStream({
        model: "lyria-3-clip-preview",
        contents: "Generate a 30-second peaceful ambient background music with soft forest sounds and gentle bird chirping. No loud instruments, very subtle and atmospheric.",
      });

      let audioBase64 = "";
      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;
        for (const part of parts) {
          if (part.inlineData?.data) {
            audioBase64 += part.inlineData.data;
          }
        }
      }

      if (audioBase64) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const binaryString = atob(audioBase64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        bgBufferRef.current = await audioContextRef.current.decodeAudioData(bytes.buffer);
      }
    } catch (error) {
      console.warn("Lyria generation failed, falling back to static bird sounds:", error);
      // 如果 Lyria 权限受限，回退到静态的自然环境音
      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        // 使用一个公开的、高质量的自然环境音 URL
        const response = await fetch('https://assets.mixkit.co/active_storage/sfx/2432/2432-preview.mp3');
        const arrayBuffer = await response.arrayBuffer();
        bgBufferRef.current = await audioContextRef.current.decodeAudioData(arrayBuffer);
      } catch (fallbackError) {
        console.error("Fallback audio also failed:", fallbackError);
      }
    }
  };

  const stopNarrating = () => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current = null;
    }
    if (bgSourceRef.current) {
      bgSourceRef.current.stop();
      bgSourceRef.current = null;
    }
    setIsNarrating(false);
  };

  const playAudio = async (base64Data: string) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      const binaryString = atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      let audioBuffer: AudioBuffer;
      
      // 检查是否为 WAV 格式 (RIFF header)
      const isWav = binaryString.startsWith('RIFF');
      
      if (isWav) {
        audioBuffer = await audioContextRef.current.decodeAudioData(bytes.buffer);
      } else {
        // 如果不是 WAV，则假定为 Gemini TTS 返回的原始 PCM 16-bit 24000Hz 数据
        const pcmBuffer = bytes.length % 2 === 0 ? bytes.buffer : bytes.buffer.slice(0, bytes.length - 1);
        const pcmData = new Int16Array(pcmBuffer);
        audioBuffer = audioContextRef.current.createBuffer(1, pcmData.length, 24000);
        const channelData = audioBuffer.getChannelData(0);
        
        for (let i = 0; i < pcmData.length; i++) {
          channelData[i] = pcmData[i] / 32768.0;
        }
      }
      
      stopNarrating();

      // 播放背景音乐 (循环)
      if (bgBufferRef.current) {
        const bgSource = audioContextRef.current.createBufferSource();
        const bgGain = audioContextRef.current.createGain();
        bgSource.buffer = bgBufferRef.current;
        bgSource.loop = true;
        bgGain.gain.value = 0.15; // 背景音乐音量调小
        bgSource.connect(bgGain);
        bgGain.connect(audioContextRef.current.destination);
        bgSource.start(0);
        bgSourceRef.current = bgSource;
      }

      // 播放人声
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      
      source.onended = () => {
        stopNarrating();
      };

      sourceRef.current = source;
      source.start(0);
      setIsNarrating(true);
    } catch (error) {
      console.error("Error playing audio:", error);
      setIsNarrating(false);
    }
  };

  const startNarrating = async (bird: Bird) => {
    if (!aiRef.current || isLoading) return;

    stopNarrating();
    setIsLoading(true);

    try {
      const response = await aiRef.current.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `你是一位富有情感的故事讲述者。请用充满磁性、深沉且略带沧桑感的男声，像讲古老传说一样，深情地讲述这段候鸟的故事。注意语气的起伏和情感的流露：\n\n${bird.story}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              // 'Zephyr' 通常是一个比较成熟、有磁性的男声
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        await playAudio(base64Audio);
      }
    } catch (error) {
      console.error("Gemini TTS Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 当选中的鸟改变时，如果正在解说，则切换解说内容
  useEffect(() => {
    if (isNarrating) {
      startNarrating(selectedBird);
    }
  }, [selectedBird.id]);

  const toggleNarrator = () => {
    if (isNarrating) {
      stopNarrating();
    } else {
      startNarrating(selectedBird);
    }
  };

  return (
    <header className="h-20 border-b border-[#2D3E40]/10 flex items-center justify-between px-10 bg-white/50 backdrop-blur-md z-50 font-serif">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <h1 className="text-2xl font-serif tracking-tight text-[#2D3E40]">Perch Trace</h1>
          <span className="text-[9px] font-serif uppercase tracking-[0.4em] text-[#2D3E40]/40">Migration Archive / v2.2</span>
        </div>
        <div className="h-8 w-[1px] bg-[#2D3E40]/10 mx-2"></div>
        <div className="flex flex-col">
          <span className="text-[10px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Status</span>
          <span className="text-[10px] text-[#2D3E40]/60 font-serif font-medium uppercase tracking-widest">Active Monitoring</span>
        </div>
      </div>
      
      <div className="flex gap-12 items-center">
        <div className="text-right">
          <span className="block text-[9px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Current Observation</span>
          <span className="block text-xs font-serif italic text-[#2D3E40]/70 tracking-wide">East Asian-Australasian Flyway</span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleNarrator}
            disabled={isLoading}
            className={`group flex items-center gap-3 px-4 py-2 rounded-full border transition-all duration-300 ${
              isNarrating 
                ? 'bg-[#4FC3F7]/10 border-[#4FC3F7]/30' 
                : 'border-[#2D3E40]/10 hover:bg-[#2D3E40]/5'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="relative">
              {isLoading ? (
                <Loader2 size={14} className="text-[#4FC3F7] animate-spin" />
              ) : isNarrating ? (
                <>
                  <Volume2 size={14} className="text-[#4FC3F7]" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#4FC3F7]/20 scale-150"></span>
                </>
              ) : (
                <Mic size={14} className="text-[#2D3E40]/40" />
              )}
            </div>
            <span className={`text-[9px] font-serif uppercase tracking-widest ${
              isNarrating ? 'text-[#4FC3F7]' : 'text-[#2D3E40]/60'
            }`}>
              {isLoading ? 'Preparing Story...' : isNarrating ? 'Narrating Story...' : 'Listen to Story'}
            </span>
          </button>

          <div className="w-10 h-10 rounded-full border border-[#2D3E40]/20 flex items-center justify-center group cursor-pointer hover:bg-[#2D3E40]/5 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4FC3F7] animate-pulse shadow-[0_0_8px_rgba(79,195,247,0.5)]"></div>
          </div>
        </div>
      </div>
    </header>
  );
};
