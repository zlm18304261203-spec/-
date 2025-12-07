import React from 'react';
import { WeChatArticle, ArticleBlock } from '../types';

interface ArticlePreviewProps {
  article: WeChatArticle | null;
  isLoading: boolean;
}

const RenderBlock: React.FC<{ block: ArticleBlock }> = ({ block }) => {
  switch (block.type) {
    case 'heading':
      return <h1 className="text-xl font-bold text-black mt-8 mb-4 leading-snug">{block.content}</h1>;
    case 'subheading':
      return (
        <div className="flex items-center mt-6 mb-3">
          <div className="w-1 h-4 bg-[#07C160] rounded-sm mr-2"></div>
          <h2 className="text-[17px] font-bold text-[#07C160] leading-snug">{block.content}</h2>
        </div>
      );
    case 'paragraph':
      return <p className="text-[16px] text-[#333] leading-[1.7] mb-4 text-justify tracking-wide break-words">{block.content}</p>;
    case 'blockquote':
      return (
        <div className="my-5 p-4 bg-gray-50 border-l-[4px] border-gray-300 text-gray-600 text-[15px] rounded-r-md italic leading-relaxed">
          {block.content}
        </div>
      );
    case 'list':
      return (
        <ul className="list-disc pl-5 mb-4 text-[16px] text-[#333] leading-[1.7]">
          {block.items?.map((item, i) => (
            <li key={i} className="mb-1">{item}</li>
          ))}
        </ul>
      );
    case 'image_placeholder':
      return (
        <div className="w-full h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 my-5 p-4">
            <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <span className="text-sm text-center">Image: {block.content}</span>
        </div>
      );
    default:
      return null;
  }
};

const ArticlePreview: React.FC<ArticlePreviewProps> = ({ article, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-[375px] h-[750px] bg-white border border-gray-200 shadow-xl rounded-[2rem] mx-auto overflow-hidden relative flex items-center justify-center">
        <div className="text-center p-6">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#07C160] mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium animate-pulse">Designing layout...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="w-[375px] h-[750px] bg-gray-50 border border-gray-200 shadow-xl rounded-[2rem] mx-auto overflow-hidden flex items-center justify-center text-gray-400">
        <div className="text-center p-8">
            <p>Enter text to generate a preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[375px] h-[812px] bg-white border border-gray-200 shadow-2xl rounded-[3rem] mx-auto overflow-hidden flex flex-col relative ring-8 ring-gray-900">
        {/* Notch simulation */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-2xl z-20"></div>

        {/* Status Bar */}
        <div className="h-12 bg-white w-full flex justify-between items-end px-6 pb-2 text-xs font-semibold text-black z-10 select-none">
            <span>9:41</span>
            <div className="flex gap-1">
                <div className="w-4 h-3 bg-black rounded-sm"></div>
                <div className="w-4 h-3 bg-black rounded-sm"></div>
            </div>
        </div>

        {/* WeChat Nav Bar */}
        <div className="h-12 border-b border-gray-100 flex items-center px-4 bg-white z-10 shrink-0">
             <button className="text-gray-800"><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
             <span className="ml-2 font-medium">Official Account</span>
             <div className="ml-auto text-gray-800"><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg></div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide bg-white">
            <div className="px-5 py-6">
                {/* Title Section */}
                <h1 className="text-[22px] font-bold leading-[1.4] text-[#000] mb-2">{article.title}</h1>
                <div className="flex items-center text-[15px] text-gray-500 mb-8 font-normal">
                    <span className="text-[#576b95] font-medium mr-2 cursor-pointer">{article.author}</span>
                    <span>Today</span>
                </div>

                {/* Article Body */}
                <div className="text-[16px] text-[#333] leading-relaxed">
                    {article.content.map((block, idx) => (
                        <RenderBlock key={idx} block={block} />
                    ))}
                </div>

                 {/* Fake Read Count/Wow */}
                 <div className="mt-12 mb-8 flex items-center justify-between text-gray-400 text-sm">
                    <div className="flex items-center gap-4">
                        <span>Read 100k+</span>
                        <span>Like 3.2k</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span>Wow 1.5k</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ArticlePreview;