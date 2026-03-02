// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.cuidardeser-psiclaudiovofsi.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.cuidardeser-psiclaudiovofsi.com/","title_tag":"Psicoterapia Curitiba e Saúde Mental | Cuidar de Ser","meta_description":"Psicoterapia em Curitiba com foco em saúde mental, transtorno de ansiedade, transtorno depressivo, autoestima baixa, dependências e vícios, luto e perda."},{"page_url":"https://www.cuidardeser-psiclaudiovofsi.com/sobre-mim","title_tag":"Psicoterapia Curitiba com Psicólogo Cláudio | Cuidar de Ser","meta_description":"Psicólogo Cláudio Vofsi, especialista em psicoterapia em Curitiba, saúde mental, transtorno depressivo, transtorno de ansiedade e disfunções sexuais."},{"page_url":"https://www.cuidardeser-psiclaudiovofsi.com/principais-áreas-de-atuação","title_tag":"Transtorno Ansiedade e Depressivo Curitiba | Cuidar de Ser","meta_description":"Atendimento em Curitiba para transtorno de ansiedade, transtorno depressivo, disfunções sexuais, transtornos alimentares, dependências e vícios, luto e perda."},{"page_url":"https://www.cuidardeser-psiclaudiovofsi.com/sobre","title_tag":"Acompanhamento Psicológico em Curitiba | Cuidar de Ser","meta_description":"Acompanhamento psicológico presencial e on-line em Curitiba, com foco em saúde mental, transtorno de ansiedade, transtorno depressivo e autoestima baixa."},{"page_url":"https://www.cuidardeser-psiclaudiovofsi.com/contato","title_tag":"Psicoterapia e Saúde Mental Curitiba | Cuidar de Ser","meta_description":"Entre em contato para psicoterapia em Curitiba, acompanhamento psicológico em saúde mental, transtorno de ansiedade, depressão, dependências, luto e perda."}],"keywords":["psicoterapia curitiba","saúde mental curitiba","transtorno de ansiedade","transtorno depressivo","disfunções sexuais","transtornos alimentares","autoestima baixa","acompanhamento psicológico","dependências e vícios","luto e perda"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.cuidardeser-psiclaudiovofsi.com/#localbusiness",
  "name": "Cuidar de Ser - Atendimento Psicol\u00f3gico",
  "url": "https://www.cuidardeser-psiclaudiovofsi.com/",
  "description": "Cuidar de Ser oferece atendimento psicol\u00f3gico presencial em Curitiba-PR e on-line, com abordagem fenomenol\u00f3gica existencial para adolescentes, jovens, adultos e idosos, voltado \u00e0 sa\u00fade mental e cuidado com o ser.",
  "image": [
    "https://static.wixstatic.com/media/ee1959_ae5837ae19594867b7ebe7a3df9c4b61~mv2.jpg/v1/fill/w_147,h_83,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/ee1959_ae5837ae19594867b7ebe7a3df9c4b61~mv2.jpg",
    "https://static.wixstatic.com/media/ee1959_8e292e7be95c4728a835c42f08595598~mv2.jpg/v1/fill/w_147,h_83,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/ee1959_8e292e7be95c4728a835c42f08595598~mv2.jpg",
    "https://static.wixstatic.com/media/ee1959_2db2d02c89424290b9131b65ad8ae608~mv2.jpg/v1/fill/w_123,h_118,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/ee1959_2db2d02c89424290b9131b65ad8ae608~mv2.jpg",
    "https://static.wixstatic.com/media/ee1959_93b5459a53754edc9d3d5c78c6cc4598~mv2.jpg/v1/fill/w_147,h_83,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/ee1959_93b5459a53754edc9d3d5c78c6cc4598~mv2.jpg"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Rep. Argentina, 2275 - sala 207 - \u00c1gua Verde",
    "addressLocality": "Curitiba",
    "addressRegion": "PR",
    "postalCode": "80420-010",
    "addressCountry": "BR"
  },
  "telephone": "+5541987384413",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+5541987384413",
    "contactType": "customer service"
  },
  "email": "mailto:psicologoclaudiovofsi@gmail.com",
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Curitiba - PR"
  },
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Servi\u00e7os de Atendimento Psicol\u00f3gico",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento Psicol\u00f3gico Presencial",
          "description": "Atendimento psicol\u00f3gico presencial em consult\u00f3rio, com abordagem fenomenol\u00f3gica existencial, voltado a adolescentes a partir de 13 anos, jovens, adultos e idosos.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Curitiba - PR"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento Psicol\u00f3gico On-line",
          "description": "Atendimento psicol\u00f3gico on-line, com o mesmo acolhimento e qualidade do atendimento presencial, possibilitando acompanhamento a longa dist\u00e2ncia."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Transtorno Depressivo",
          "description": "Atendimento voltado a transtornos depressivos, com foco em humor triste, sensa\u00e7\u00e3o de vazio, apatia e altera\u00e7\u00f5es no funcionamento corporal e cognitivo."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Transtorno de Ansiedade",
          "description": "Atendimento para transtornos de ansiedade, incluindo sintomas subjetivos como ang\u00fastia, inquieta\u00e7\u00e3o e preocupa\u00e7\u00f5es excessivas, e sintomas f\u00edsicos como falta de ar, palpita\u00e7\u00f5es e tonturas."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Disfun\u00e7\u00f5es Sexuais",
          "description": "Acompanhamento psicol\u00f3gico em disfun\u00e7\u00f5es sexuais que envolvem desejo, excita\u00e7\u00e3o, orgasmo e dor, para homens e mulheres."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Transtornos Alimentares",
          "description": "Atendimento para transtornos alimentares como anorexia e bulimia, com foco em altera\u00e7\u00f5es nos comportamentos alimentares e imagem corporal."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Autoles\u00e3o e Idea\u00e7\u00e3o Suicida",
          "description": "Atendimento voltado a comportamentos auto lesivos e idea\u00e7\u00f5es suicidas, considerando hist\u00f3ricos de viol\u00eancias, neglig\u00eancias, ansiedade e depress\u00e3o."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Depend\u00eancias e V\u00edcios",
          "description": "Acompanhamento psicol\u00f3gico em depend\u00eancias e v\u00edcios relacionados a subst\u00e2ncias ou comportamentos compulsivos, como drogas, \u00e1lcool, jogo e pornografia."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento em Perda e Luto",
          "description": "Atendimento para elabora\u00e7\u00e3o de perdas significativas, incluindo morte de entes queridos, separa\u00e7\u00f5es, perda de emprego e diagn\u00f3stico de doen\u00e7as graves."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Atendimento para Condi\u00e7\u00f5es Cr\u00f4nicas",
          "description": "Acompanhamento psicol\u00f3gico de pacientes com doen\u00e7as cr\u00f4nicas, focado em ansiedade, depress\u00e3o, incertezas e impacto emocional da condi\u00e7\u00e3o de sa\u00fade."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
