// ==UserScript==
// @name         战网登录快捷入口
// @namespace    local.battlenet-direct-login
// @version      1.1.0
// @description  在网易 OAuth 页面添加战网官方登录入口。
// @match        https://oauth.g.mkey.163.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const buttonId = 'battlenet-direct-login-link';
  const loginSelector = 'button, input[type="submit"], input[type="button"], a, [role="button"]';
  const loginLabels = new Set(['登录', '立即登录', '登 录', '登陆', '立即登陆']);

  const link = document.createElement('a');
  link.id = buttonId;
  link.textContent = '战网登录';
  link.href = 'https://account.battlenet.com.cn/login/zh/?app=apph&showCredentials=true';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  Object.assign(link.style, {
    display: 'table',
    margin: '12px auto 0',
    padding: '10px 16px',
    borderRadius: '8px',
    backgroundColor: '#005bc4',
    color: '#fff',
    font: '600 14px/1.5 system-ui, sans-serif',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgb(0 0 0 / 24%)',
  });

  const findLoginButton = () => Array.from(document.querySelectorAll(loginSelector)).find((element) => {
    const label = element.value || element.textContent || element.getAttribute('aria-label') || '';
    return loginLabels.has(label.trim().replace(/\s+/g, ' ')) && element.getClientRects().length > 0;
  });

  const insertBelowLogin = () => {
    const loginButton = findLoginButton();
    if (loginButton && loginButton.nextElementSibling !== link) loginButton.after(link);
  };

  if (!document.body || document.getElementById(buttonId)) return;
  const observer = new MutationObserver(insertBelowLogin);
  observer.observe(document.body, { childList: true, subtree: true });
  insertBelowLogin();
})();
