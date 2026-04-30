import { escapeAttr, escapeHtml } from './utils.js';

// <bdi> isolates domain text from surrounding bidi context — safe for both LTR and RTL pages.
// escapeAttr/escapeHtml guard against malformed hostname injection.
const linkDomain = (homeUrl, domain) =>
  `<a href="${escapeAttr(homeUrl)}" rel="noopener" style="color:inherit;text-decoration:none"><bdi>${escapeHtml(domain)}</bdi></a>`;

export const translations = {
  tr: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Tüm Hakları Saklıdır. Bu site ${blakfyLink} tarafından oluşturuldu.`,

  en: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. All Rights Reserved. This site was created by ${blakfyLink}.`,

  de: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Alle Rechte vorbehalten. Diese Website wurde von ${blakfyLink} erstellt.`,

  fr: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Tous droits réservés. Ce site a été créé par ${blakfyLink}.`,

  zh: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}。版权所有。本网站由 ${blakfyLink} 创建。`,

  // RTL: wrap © + year in dir="ltr" so bidi algorithm keeps them in correct order.
  // blakfyLink anchor ('Blakfy', 'Blakfy Studio' …) is Latin script — render.js adds dir="ltr" to the <a>.
  he: ({ year, domain, homeUrl, blakfyLink }) =>
    `<span dir="ltr">© ${year}</span> ${linkDomain(homeUrl, domain)}. כל הזכויות שמורות. אתר זה נוצר על ידי ${blakfyLink}.`,

  ja: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}。すべての権利を保有。このウェブサイトは ${blakfyLink} によって作成されました。`,

  ru: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Все права защищены. Этот сайт создан ${blakfyLink}.`,

  // RTL: same pattern as Hebrew.
  ar: ({ year, domain, homeUrl, blakfyLink }) =>
    `<span dir="ltr">© ${year}</span> ${linkDomain(homeUrl, domain)}. جميع الحقوق محفوظة. تم إنشاء هذا الموقع بواسطة ${blakfyLink}.`,

  es: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Todos los derechos reservados. Este sitio fue creado por ${blakfyLink}.`,

  it: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Tutti i diritti riservati. Questo sito è stato creato da ${blakfyLink}.`,

  pt: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Todos os direitos reservados. Este site foi criado por ${blakfyLink}.`,

  ko: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. 모든 권리 보유. 이 사이트는 ${blakfyLink}에 의해 제작되었습니다.`,

  hi: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. सर्वाधिकार सुरक्षित। यह साइट ${blakfyLink} द्वारा बनाई गई थी।`,

  nl: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Alle rechten voorbehouden. Deze site is gemaakt door ${blakfyLink}.`,

  pl: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Wszelkie prawa zastrzeżone. Ta strona została stworzona przez ${blakfyLink}.`,

  id: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Hak Cipta Dilindungi. Situs ini dibuat oleh ${blakfyLink}.`,

  vi: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. Đã đăng ký bản quyền. Trang web này được tạo bởi ${blakfyLink}.`,

  th: ({ year, domain, homeUrl, blakfyLink }) =>
    `© ${year} ${linkDomain(homeUrl, domain)}. สงวนลิขสิทธิ์ เว็บไซต์นี้สร้างโดย ${blakfyLink}`,
};

export const DEFAULT_LOCALE = 'tr';
