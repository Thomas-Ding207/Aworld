export function encodeSlug(name: string): string {
  return name
    .replace(/%/g, '_PCT_')
    .replace(/:/g, '_COLON_')
    .replace(/\//g, '_SLASH_')
    .replace(/\\/g, '_BSLASH_')
    .replace(/\*/g, '_STAR_')
    .replace(/\?/g, '_QMARK_')
    .replace(/"/g, '_QUOTE_')
    .replace(/</g, '_LT_')
    .replace(/>/g, '_GT_')
    .replace(/\|/g, '_PIPE_')
    .replace(/\+/g, '_PLUS_')
    .replace(/#/g, '_HASH_')
    .replace(/&/g, '_AMP_');
}

export function decodeSlug(slug: string): string {
  return slug
    .replace(/_PLUS_/g, '+')
    .replace(/_HASH_/g, '#')
    .replace(/_AMP_/g, '&')
    .replace(/_COLON_/g, ':')
    .replace(/_SLASH_/g, '/')
    .replace(/_BSLASH_/g, '\\')
    .replace(/_STAR_/g, '*')
    .replace(/_QMARK_/g, '?')
    .replace(/_QUOTE_/g, '"')
    .replace(/_LT_/g, '<')
    .replace(/_GT_/g, '>')
    .replace(/_PIPE_/g, '|')
    .replace(/_PCT_/g, '%');
}
