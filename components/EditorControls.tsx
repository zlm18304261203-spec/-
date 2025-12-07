import React, { useState } from 'react';
import { RefreshCw, Code, ArrowRight, Wand2, Copy, Check } from 'lucide-react';
import { GenerationConfig } from '../types';

interface EditorControlsProps {
  onGenerate: (text: string, config: GenerationConfig) => void;
  isGenerating: boolean;
  generatedCode: string | null;
}

const EditorControls: React.FC<EditorControlsProps> = ({ onGenerate, isGenerating, generatedCode }) => {
  const [inputText, setInputText] = useState('');
  const [config, setConfig] = useState<GenerationConfig>({
    tone: 'professional',
    includeEmojis: true,
  });
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!inputText.trim()) return;
    onGenerate(inputText, config);
  };

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white p-6 border-r border-gray-200 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <span className="text-[#07C160]">WeChat</span> Generator
        </h2>
        <p className="text-sm text-gray-500 mt-1">Create MP-styled content for n8n workflows</p>
      </div>

      {/* Input Section */}
      <div className="space-y-4 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Topic or Raw Content
          </label>
          <textarea
            className="w-full h-40 p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#07C160] focus:border-transparent resize-none transition-all"
            placeholder="Paste your article draft or just a topic here. E.g., 'Benefits of waking up early' or 'Company Q3 report summary'..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">
              Tone
            </label>
            <select
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:ring-[#07C160] focus:border-[#07C160]"
              value={config.tone}
              onChange={(e) => setConfig({ ...config, tone: e.target.value as any })}
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual / Blog</option>
              <option value="emotional">Emotional / Story</option>
            </select>
          </div>
          <div>
             <label className="block text-xs font-medium text-gray-500 uppercase mb-1">
              Elements
            </label>
            <label className="flex items-center space-x-2 p-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                className="rounded text-[#07C160] focus:ring-[#07C160]"
                checked={config.includeEmojis}
                onChange={(e) => setConfig({ ...config, includeEmojis: e.target.checked })}
              />
              <span className="text-sm text-gray-700">Use Emojis 🎨</span>
            </label>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !inputText.trim()}
          className={`w-full py-3 px-4 rounded-lg flex items-center justify-center space-x-2 font-medium transition-all ${
            isGenerating || !inputText.trim()
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-[#07C160] text-white hover:bg-[#06ad56] shadow-md hover:shadow-lg'
          }`}
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Generate Article</span>
            </>
          )}
        </button>
      </div>

      {/* Code Output Section */}
      {generatedCode && (
        <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <Code className="w-4 h-4 text-gray-500" />
                    n8n Code Snippet
                </h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">JavaScript</span>
            </div>
          
          <div className="relative flex-1 group">
            <div className="absolute inset-0 bg-gray-900 rounded-lg overflow-hidden border border-gray-700 shadow-inner">
                <pre className="p-4 text-xs font-mono text-green-400 overflow-auto h-full scrollbar-thin scrollbar-thumb-gray-700">
                    {generatedCode}
                </pre>
            </div>
            
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-md text-xs font-medium transition-colors border border-white/10"
                >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy Code'}
                </button>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Paste this into an n8n <strong>Code Node</strong>. It returns the JSON structure required by WeChat API.
          </p>
        </div>
      )}

        {!generatedCode && !isGenerating && (
             <div className="flex-1 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-center p-6 text-gray-400">
                <ArrowRight className="w-8 h-8 mb-2 opacity-20" />
                <p className="text-sm">Generated code for n8n will appear here.</p>
             </div>
        )}
    </div>
  );
};

export default EditorControls;