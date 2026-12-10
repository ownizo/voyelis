/** Minimal inline Markdown for short frontmatter texts: escapes HTML, then **bold**. */
export function inlineMd(s: string): string {
    const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    return esc.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
