import { useToast } from '../components';

/** Copies text to the clipboard and says so. Tokens, icon names and snippets are all one click away. */
export function useCopy(): (text: string, message?: string) => void {
  const toast = useToast();
  return (text, message) => {
    const done = () => toast.show(message ?? `Copied ${text}`, { tone: 'success' });
    const fallback = () => {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        done();
      } catch {
        toast.show('Could not copy', { tone: 'error' });
      }
      area.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  };
}
