import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';
import { markdown } from '@codemirror/lang-markdown';

export type CodeMirrorLanguage = 'typescript' | 'javascript' | 'json' | 'markdown' | 'css' | 'html';

export function codeMirrorLanguageExtension(language: string | undefined) {
  switch (language) {
    case 'javascript':
      return javascript({ typescript: false });
    case 'json':
      return json();
    case 'markdown':
      return markdown();
    case 'css':
      return css();
    case 'html':
      return html();
    default:
      return javascript({ typescript: true });
  }
}

export const languageNames: Record<CodeMirrorLanguage, string> = {
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  json: 'JSON',
  markdown: 'Markdown',
  css: 'CSS',
  html: 'HTML',
};
