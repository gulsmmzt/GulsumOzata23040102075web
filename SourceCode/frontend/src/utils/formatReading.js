// Gemini'nin döndürdüğü metindeki markdown işaretlerini (*, **, ###, ---) temizleyip
// ekranda düzgün görünmesi için paragraf dizisine çevirir.
export function readingToParagraphs(text = '') {
  return text
    .split('\n')
    .map((line) =>
      line
        .replace(/^#+\s*/, '') // başlık işaretleri
        .replace(/^[-*]\s+/, '• ') // madde işaretleri
        .replace(/\*+/g, '') // kalın / italik yıldızları
        .replace(/#{2,}\s*/g, '') // satır ortasında kalan ### işaretleri
        .trim()
    )
    .filter((line) => line && !/^[-_•\s]+$/.test(line)); // boş ve "---" satırları
}
