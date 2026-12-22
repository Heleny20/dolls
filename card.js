(function () {
  const style = document.createElement('style');
  style.textContent = `
    .vcard {
      margin-top: 44px;
      padding-top: 16px;
      border-top: 1px solid rgba(74, 35, 90, 0.12);
      color: #7c6b84;
      font-size: 12px;
      line-height: 1.6;
      text-align: center;
    }
    .vcard-line {
      margin: 0 0 6px;
    }
    .vcard-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2px 16px;
    }
    .vcard-link {
      color: #6b5875;
      padding: 4px 0;
      text-decoration: underline;
      text-decoration-color: rgba(74, 35, 90, 0.25);
      text-underline-offset: 3px;
    }
    .vcard-link:hover {
      color: #4a235a;
      text-decoration-color: rgba(74, 35, 90, 0.55);
    }
  `;
  document.head.appendChild(style);

  const html = `
    <footer class="vcard" dir="rtl">
      <p class="vcard-line">ילנה ורביצקי · סדנאות אמנות ומדעים · חיפה</p>
      <div class="vcard-links">
        <a class="vcard-link" href="https://wa.me/972532344674" target="_blank" rel="noopener" dir="ltr">WhatsApp · 053-2344674</a>
        <a class="vcard-link" href="mailto:elenaphysicsprojects@gmail.com" dir="ltr">elenaphysicsprojects@gmail.com</a>
      </div>
    </footer>
  `;

  const script = document.currentScript;
  if (script && script.parentNode) {
    script.insertAdjacentHTML('afterend', html);
  } else {
    const container = document.querySelector('main') || document.body;
    container.insertAdjacentHTML('beforeend', html);
  }
})();
