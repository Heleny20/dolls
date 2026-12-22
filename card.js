(function () {
  const style = document.createElement('style');
  style.textContent = `
    .vcard {
      margin-top: 28px;
      padding: 18px 16px;
      background: #ffffff;
      border: 1px solid #eadff0;
      border-radius: 14px;
      box-shadow: 0 2px 10px rgba(74, 35, 90, 0.06);
    }
    .vcard-name {
      margin: 0 0 6px;
      font-size: 17px;
      font-weight: 700;
      color: #4a235a;
    }
    .vcard-role {
      margin: 0 0 14px;
      font-size: 14px;
      line-height: 1.5;
      color: #2b1d30;
    }
    .vcard-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
    }
    .vcard-btn {
      display: inline-block;
      padding: 9px 15px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      text-decoration: none;
    }
    .vcard-btn-wa {
      background: #4a235a;
      color: #ffffff;
    }
    .vcard-btn-mail {
      background: #f3ebf7;
      color: #4a235a;
    }
  `;
  document.head.appendChild(style);

  const html = `
    <footer class="vcard" dir="rtl">
      <p class="vcard-name">ילנה ורביצקי</p>
      <p class="vcard-role">סדנאות אמנות ומדעים · חיפה</p>
      <div class="vcard-links">
        <a class="vcard-btn vcard-btn-wa" href="https://wa.me/972532344674" target="_blank" rel="noopener" dir="ltr">WhatsApp · 053-2344674</a>
        <a class="vcard-btn vcard-btn-mail" href="mailto:elenaphysicsprojects@gmail.com" dir="ltr">elenaphysicsprojects@gmail.com</a>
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
