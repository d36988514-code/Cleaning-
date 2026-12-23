import {
  buildWhatsAppUrl,
  type PropertySize,
  type PropertyType,
} from '../data/jalsaData';

interface FloatingWhatsAppProps {
  propertySize?: PropertySize | null;
  propertyType?: PropertyType | null;
}

const DEFAULT_MESSAGE =
  'Hello Jalsa Home Cleaning, I would like to book a cleaning service.';

export function FloatingWhatsApp(_props: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(DEFAULT_MESSAGE);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Jalsa Home Cleaning"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/45"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.544-1.716a12.744 12.744 0 0 0 6.26 1.632h.006c7.066 0 12.794-5.73 12.794-12.8 0-3.42-1.332-6.634-3.75-9.054a12.716 12.716 0 0 0-9.05-3.662zm0 23.356h-.004a10.6 10.6 0 0 1-5.402-1.48l-.388-.23-4.018 1.054 1.072-3.916-.252-.402a10.586 10.586 0 0 1-1.622-5.642c0-5.854 4.764-10.618 10.622-10.618 2.836 0 5.502 1.106 7.506 3.112a10.556 10.556 0 0 1 3.108 7.512c0 5.856-4.764 10.61-10.62 10.61zm5.822-7.95c-.318-.16-1.886-.932-2.178-1.038-.292-.106-.504-.16-.716.16-.212.318-.824 1.038-1.01 1.25-.186.212-.372.24-.69.08-.318-.16-1.346-.496-2.564-1.582-.948-.846-1.588-1.89-1.774-2.208-.186-.318-.02-.49.14-.65.144-.142.318-.372.478-.558.16-.186.212-.318.318-.532.106-.212.054-.398-.026-.558-.08-.16-.716-1.728-.982-2.366-.258-.62-.52-.536-.716-.546-.186-.008-.398-.01-.61-.01-.212 0-.558.08-.85.398-.292.318-1.116 1.09-1.116 2.66s1.142 3.084 1.302 3.296c.16.212 2.248 3.434 5.446 4.814.76.328 1.354.524 1.816.67.764.242 1.458.208 2.008.126.612-.092 1.886-.77 2.152-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
      </svg>
    </a>
  );
}
