import { useToast } from '../components';
import { useSiteT } from './messages';

/** Copies text to the clipboard and says so. Tokens, icon names and snippets are all one click away. */
export function useCopy(): (text: string, message?: string) => void {
  const toast = useToast();
  const t = useSiteT();
  return (text, message) => {
    const done = () => toast.show(message ?? t('copy.copied', { text }), { tone: 'success' });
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
        toast.show(t('copy.failed'), { tone: 'error' });
      }
      area.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  };
}
