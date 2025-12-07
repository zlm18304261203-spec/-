export type BlockType = 'heading' | 'subheading' | 'paragraph' | 'blockquote' | 'list' | 'image_placeholder';

export interface ArticleBlock {
  type: BlockType;
  content: string;
  items?: string[]; // For lists
}

export interface WeChatArticle {
  title: string;
  author: string;
  digest: string; // The summary shown in the chat list
  content: ArticleBlock[];
}

export interface GenerationConfig {
  tone: 'professional' | 'casual' | 'emotional';
  includeEmojis: boolean;
}