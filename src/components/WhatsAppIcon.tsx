/** Ícone do WhatsApp (traço único, desenhado em SVG). */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
      <path d="M9.2 8.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1 1.4 1.7 1.9.6.4 1 .6 1.3.7.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4 0 .5-.1 1.1-.5 1.4-.5.4-1.2.7-2 .6-1-.1-2.4-.6-3.8-1.9-1.4-1.3-2.2-2.7-2.4-3.6-.2-.9 0-1.6.3-2.1z" />
    </svg>
  );
}
