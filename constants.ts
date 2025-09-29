
import React from 'react';
import type { Feature } from './types';

// FIX: Replaced JSX with React.createElement to allow component definition in a .ts file without causing syntax errors.
const LanguageIcon: React.FC = () => (
  React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 5h12M9 3v2m4 13-4-4m0 0l4-4m-4 4h12M3 21h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" })
  )
);

// FIX: Replaced JSX with React.createElement to allow component definition in a .ts file without causing syntax errors.
const ThemeIcon: React.FC = () => (
  React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" })
  )
);

// FIX: Replaced JSX with React.createElement to allow component definition in a .ts file without causing syntax errors.
const AuthIcon: React.FC = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" })
    )
);

// FIX: Replaced JSX with React.createElement to allow component definition in a .ts file without causing syntax errors.
const NotificationIcon: React.FC = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" })
    )
);

export const FEATURES: Feature[] = [
  {
    id: 'languageSwitch',
    label: '語言切換',
    // FIX: Replaced JSX with React.createElement to instantiate components in a .ts file without causing syntax errors.
    icon: React.createElement(LanguageIcon),
    promptText: '在「設定」功能中，加入多國語言切換功能，至少支援繁體中文與英文。',
  },
  {
    id: 'themeSettings',
    label: '外觀主題',
    // FIX: Replaced JSX with React.createElement to instantiate components in a .ts file without causing syntax errors.
    icon: React.createElement(ThemeIcon),
    promptText: '在「使用者設定」中，提供淺色與深色兩種外觀主題，並可讓使用者自由切換。',
  },
  {
    id: 'userAuth',
    label: '使用者認證',
    // FIX: Replaced JSX with React.createElement to instantiate components in a .ts file without causing syntax errors.
    icon: React.createElement(AuthIcon),
    promptText: '包含完整的使用者註冊、登入、登出流程。支援使用 Email/密碼及 Google 第三方登入。',
  },
  {
    id: 'notifications',
    label: '推播通知',
    // FIX: Replaced JSX with React.createElement to instantiate components in a .ts file without causing syntax errors.
    icon: React.createElement(NotificationIcon),
    promptText: '設計一個推播通知系統，在關鍵事件發生時（例如：任務完成、收到新訊息）提醒使用者。',
  },
];
