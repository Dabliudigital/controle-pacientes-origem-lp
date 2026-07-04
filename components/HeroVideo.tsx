function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com") || parsed.hostname.includes("youtu.be")) {
      const videoId = parsed.hostname.includes("youtu.be")
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get("v");
      return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const videoId = parsed.pathname.split("/").filter(Boolean).pop();
      return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Vídeo gancho do hero (briefing, seção 3.3.1). Ainda não recebido do
 * cliente — enquanto NEXT_PUBLIC_HERO_VIDEO_URL não for definida, renderiza
 * um placeholder claramente identificado. Aceita link direto (.mp4/.webm),
 * YouTube ou Vimeo assim que o cliente enviar.
 */
export function HeroVideo() {
  const videoUrl = process.env.NEXT_PUBLIC_HERO_VIDEO_URL;

  if (!videoUrl) {
    return (
      <div className="mt-8 flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-card-line bg-card text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime/20 text-lime">
          ▶
        </span>
        <p className="px-6 text-sm text-text-muted">
          Vídeo gancho — aguardando arquivo/link do cliente
        </p>
        <p className="font-mono text-xs text-text-muted/70">NEXT_PUBLIC_HERO_VIDEO_URL</p>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(videoUrl);

  if (embedUrl) {
    return (
      <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-lg border border-card-line bg-card">
        <iframe
          src={embedUrl}
          title="Vídeo de apresentação do Controle de Pacientes e Origem"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <video controls preload="metadata" className="mt-8 w-full rounded-lg border border-card-line bg-card">
      <source src={videoUrl} />
      Seu navegador não suporta vídeo em HTML5.
    </video>
  );
}
