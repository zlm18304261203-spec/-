import React, { useState } from 'react';
import EditorControls from './components/EditorControls';
import ArticlePreview from './components/ArticlePreview';
import { generateWeChatArticle } from './services/gemini';
import { generateN8nCode } from './utils/n8nGenerator';
import { WeChatArticle, GenerationConfig } from './types';

function App() {
  const [article, setArticle] = useState<WeChatArticle | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (text: string, config: GenerationConfig) => {
    setIsGenerating(true);
    setGeneratedCode(null);
    setArticle(null);

    try {
      const generatedArticle = await generateWeChatArticle(text, config);
      setArticle(generatedArticle);
      
      // Generate the n8n code immediately after article generation
      const code = generateN8nCode(generatedArticle);
      setGeneratedCode(code);
      
    } catch (error) {
      console.error("Failed to generate article:", error);
      alert("Failed to generate content. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex w-full h-screen bg-gray-100 overflow-hidden font-sans">
      {/* Sidebar / Editor */}
      <div className="w-[450px] flex-shrink-0 h-full shadow-xl z-20">
        <EditorControls 
            onGenerate={handleGenerate} 
            isGenerating={isGenerating}
            generatedCode={generatedCode}
        />
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 h-full overflow-y-auto bg-gray-100 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8 min-h-[900px]">
           <ArticlePreview article={article} isLoading={isGenerating} />
        </div>
        
        {/* Footer info */}
        <div className="py-4 text-center text-gray-400 text-xs">
            Powered by Gemini 2.5 Flash &bull; Designed for n8n Automation
        </div>
      </div>
    </div>
  );
}

export default App;