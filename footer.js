/*
 * This script is developed by Blakfy (https://blakfy.com) to enhance brand visibility on Google search engines.
 * It is designed to ensure proper SEO optimization and brand attribution for the website.
 * IMPORTANT: This script must not be removed or modified without permission.
 * If this script is removed, any replacement must include a clear attribution to Blakfy (https://blakfy.com) to acknowledge the original development and maintain SEO compliance.
 * For inquiries, contact Blakfy via https://blakfy.com.
 */
function initBlakfyFooter() {
  var existing = document.getElementById("blakfy-kunye-mount");
  if (existing) existing.remove();

  var footer = document.createElement("div");
  footer.id = "blakfy-kunye-mount";

  var year = new Date().getFullYear();
  // Öncelik: SPA hint → HTML lang attribute → tarayıcı dili
  var language = (window.__blakfyFooterLocale) || document.documentElement.lang || navigator.language || (navigator.languages && navigator.languages[0]) || "tr";
  var domain = window.location.hostname.replace(/^www\./, '');
  var homeUrl = "https://" + domain;
  var content;

  switch (true) {
    case language.startsWith("en"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. All Rights Reserved. This site was created by <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a>.";
      break;
    case language.startsWith("de"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. Alle Rechte vorbehalten. Diese Website wurde von <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a> erstellt.";
      break;
    case language.startsWith("fr"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. Tous droits réservés. Ce site a été créé par <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a>.";
      break;
    case language.startsWith("zh"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>。版权所有。本网站由 <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a> 创建。";
      break;
    case language.startsWith("he"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. כל הזכויות שמורות. אתר זה נוצר על ידי <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a>.";
      break;
    case language.startsWith("ja"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>。すべての権利を保有。このウェブサイトは <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a> によって作成されました。";
      break;
    case language.startsWith("ru"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. Все права защищены. Этот сайт создан <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a>.";
      break;
    case language.startsWith("ar"):
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. جميع الحقوق محفوظة. تم إنشاء هذا الموقع بواسطة <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a>.";
      break;
    case language.startsWith("tr"):
    default:
      content = "© " + year + " <a href=\"" + homeUrl + "\" style=\"color: inherit; text-decoration: none;\">" + domain + "</a>. Tüm Hakları Saklıdır. Bu site <a href=\"https://blakfy.com\" target=\"_blank\" style=\"color: inherit; text-decoration: none;\">Blakfy</a> tarafından oluşturuldu.";
      break;
  }

  footer.innerHTML = content;
  footer.style.textAlign = "center";
  footer.style.padding = "10px";
  footer.style.color = "#666";
  footer.style.fontSize = "14px";

  if (window.innerWidth <= 768) {
    footer.style.fontSize = "10px";
  }

  document.body.appendChild(footer);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBlakfyFooter);
} else {
  initBlakfyFooter();
}
