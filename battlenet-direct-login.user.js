// ==UserScript==
// @name         战网登录快捷入口
// @namespace    local.battlenet-direct-login
// @version      1.2.0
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    maxWidth: '100%',
    margin: '12px auto',
    textDecoration: 'none',
  });

  let sourceButton;
  const syncAppearance = () => {
    if (!sourceButton?.isConnected) return;
    const { width, height } = sourceButton.getBoundingClientRect();
    if (!width || !height) return;
    const style = getComputedStyle(sourceButton);
    Object.assign(link.style, {
      width: `${width}px`,
      height: `${height}px`,
      background: style.background,
      color: style.color,
      border: style.border,
      borderRadius: style.borderRadius,
      boxShadow: style.boxShadow,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      letterSpacing: style.letterSpacing,
    });
  };
  const resizeObserver = new ResizeObserver(syncAppearance);

  const findLoginButton = () => Array.from(document.querySelectorAll(loginSelector)).find((element) => {
    const label = element.value || element.textContent || element.getAttribute('aria-label') || '';
    return loginLabels.has(label.trim().replace(/\s+/g, ' ')) && element.getClientRects().length > 0;
  });

  const insertBelowLogin = () => {
    const loginButton = findLoginButton();
    if (!loginButton) return;
    if (sourceButton !== loginButton) {
      resizeObserver.disconnect();
      sourceButton = loginButton;
      resizeObserver.observe(loginButton);
      syncAppearance();
    }
    if (loginButton.nextElementSibling !== link) loginButton.after(link);
  };

  if (!document.body || document.getElementById(buttonId)) return;
  const observer = new MutationObserver(insertBelowLogin);
  observer.observe(document.body, { childList: true, subtree: true });
  insertBelowLogin();
})();
