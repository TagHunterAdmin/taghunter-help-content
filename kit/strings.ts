// Localized chrome strings for the help kit itself (the "?" popover button,
// docs shell search box, PDF button, etc). The kit is app-agnostic and must not
// depend on any app's i18next instance, so these few labels live here and are
// resolved by the viewer language passed to <HelpProvider lang=…>. English is
// the fallback for any unlisted language.

export type KitStringKey =
  | 'openFullDocs'
  | 'help'
  | 'searchPlaceholder'
  | 'openPdf'
  | 'noChapters'
  | 'openHelpForScreen';

const STRINGS: Record<string, Record<KitStringKey, string>> = {
  en: {
    openFullDocs: 'Open full docs →',
    help: 'Help',
    searchPlaceholder: 'Search help…',
    openPdf: 'Open PDF',
    noChapters: 'No help chapters are available for your account.',
    openHelpForScreen: 'Open help for this screen',
  },
  fr: {
    openFullDocs: 'Ouvrir la doc complète →',
    help: 'Aide',
    searchPlaceholder: 'Rechercher dans l’aide…',
    openPdf: 'Ouvrir le PDF',
    noChapters: 'Aucun chapitre d’aide n’est disponible pour votre compte.',
    openHelpForScreen: 'Ouvrir l’aide pour cet écran',
  },
  es: {
    openFullDocs: 'Abrir la documentación completa →',
    help: 'Ayuda',
    searchPlaceholder: 'Buscar en la ayuda…',
    openPdf: 'Abrir el PDF',
    noChapters: 'No hay capítulos de ayuda disponibles para tu cuenta.',
    openHelpForScreen: 'Abrir la ayuda de esta pantalla',
  },
};

/** Resolve a kit-chrome label for the viewer language (bare-code, English fallback). */
export function kitLabel(lang: string | undefined, key: KitStringKey): string {
  const bare = (lang || '').split('-')[0].toLowerCase();
  return (STRINGS[bare] ?? STRINGS.en)[key];
}
