import { WeChatArticle, ArticleBlock } from '../types';

// WeChat style constants for inline styling
const STYLES = {
  container: `font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif; font-size: 16px; line-height: 1.6; color: #333; letter-spacing: 0.034em; text-align: justify;`,
  h1: `font-size: 20px; font-weight: bold; margin-top: 32px; margin-bottom: 16px; color: #000;`,
  h2: `font-size: 17px; font-weight: bold; margin-top: 24px; margin-bottom: 14px; color: #07c160; display: flex; align-items: center;`,
  h2_border: `display: inline-block; width: 4px; height: 18px; background-color: #07c160; margin-right: 8px; border-radius: 2px; vertical-align: middle;`,
  p: `margin-bottom: 16px; min-height: 1em; text-align: justify; word-wrap: break-word;`,
  blockquote: `margin: 20px 0; padding: 16px; background-color: #f7f7f7; border-left: 4px solid #d1d5db; color: #555; font-size: 15px; border-radius: 4px;`,
  list: `margin-bottom: 16px; padding-left: 20px;`,
  li: `margin-bottom: 8px;`,
  image: `display: block; width: 100%; margin: 20px 0; background-color: #f3f4f6; color: #888; text-align: center; padding: 40px 0; border-radius: 8px; border: 1px dashed #cbd5e1;`
};

const renderBlockToHtml = (block: ArticleBlock): string => {
  switch (block.type) {
    case 'heading':
      return `<section style="${STYLES.h1}">${block.content}</section>`;
    case 'subheading':
      // Emulating the "Green Bar" style popular in WeChat
      return `<section style="${STYLES.h2}"><span style="${STYLES.h2_border}"></span><span>${block.content}</span></section>`;
    case 'paragraph':
      return `<p style="${STYLES.p}">${block.content}</p>`;
    case 'blockquote':
      return `<section style="${STYLES.blockquote}">${block.content}</section>`;
    case 'list':
      const listItems = block.items?.map(item => `<li style="${STYLES.li}">${item}</li>`).join('') || '';
      return `<ul style="${STYLES.list}">${listItems}</ul>`;
    case 'image_placeholder':
      return `<div style="${STYLES.image}">[Image: ${block.content}]<br/><span style="font-size: 12px;">(Replace with media_id in n8n)</span></div>`;
    default:
      return '';
  }
};

export const generateHtmlContent = (article: WeChatArticle): string => {
  const blocksHtml = article.content.map(renderBlockToHtml).join('');
  return `<div style="${STYLES.container}">${blocksHtml}</div>`;
};

export const generateN8nCode = (article: WeChatArticle): string => {
  const htmlContent = generateHtmlContent(article);
  const jsonContent = JSON.stringify(htmlContent); // Escape for JS string

  return `
// Copy this code into an n8n "Code" node
// It outputs the structure required for WeChat "Upload News" or "Mass Send" APIs

const articleHtml = ${jsonContent};

return [
  {
    json: {
      articles: [
        {
          "title": "${article.title.replace(/"/g, '\\"')}",
          "author": "${article.author.replace(/"/g, '\\"')}",
          "digest": "${article.digest.replace(/"/g, '\\"')}",
          "content": articleHtml,
          "content_source_url": "",
          "thumb_media_id": "REPLACE_WITH_YOUR_MEDIA_ID",
          "show_cover_pic": 1,
          "need_open_comment": 1,
          "only_fans_can_comment": 0
        }
      ]
    }
  }
];
  `.trim();
};