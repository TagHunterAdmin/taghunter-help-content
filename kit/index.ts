// Public surface of the shared help kit. Apps import from their generated copy:
//   import { HelpProvider, DocsShell, HelpDot, HelpButton } from '@/help/_generated/kit';
export { HelpProvider, useHelp, audienceVisible } from './HelpProvider';
export type { Audience, DocTarget } from './HelpProvider';
export { HelpDot } from './HelpDot';
export { HelpButton } from './HelpButton';
export { DocsShell } from './DocsShell';
export { Markdown } from './Markdown';
export { Popover } from './Popover';
export { kitLabel } from './strings';
export type { KitStringKey } from './strings';
export {
  helpManifest, helpTopics, helpSearchIndex, helpChapters,
  helpLocales, DEFAULT_LOCALE,
  helpTopicsByLocale, helpSearchByLocale, helpChaptersByLocale,
  resolveTopic, resolveChapterId, getChapters, getChapter, getSearch,
} from '../index';
export type { ChapterMeta, Manifest, TopicEntry, SearchDoc } from '../index';
