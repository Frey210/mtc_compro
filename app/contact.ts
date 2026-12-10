export function contactWhatsApp(message = 'Halo Aerasea, saya ingin berkonsultasi tentang Aquanotes.') {
  return `https://wa.me/6285179608280?text=${encodeURIComponent(message)}`;
}
