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
      margin: 0 0 4px;
    }
    .vcard-contacts {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2px 16px;
      margin: 0;
    }
    .vcard a {
      color: inherit;
      text-decoration: none;
    }
  `;
  document.head.appendChild(style);

  const html = `
    <footer class="vcard" dir="rtl">
      <p class="vcard-line">ילנה ורביצקי · סדנאות אמנות ומדעים · חיפה וקריות</p>
      <p class="vcard-contacts">
        <span dir="ltr">WhatsApp · 050-8253062</span>
        <span dir="ltr">elenaphysicsprojects@gmail.com</span>
      </p>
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
