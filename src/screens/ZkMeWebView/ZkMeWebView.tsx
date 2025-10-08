import React, { useEffect, useMemo, useState } from 'react';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { API_ENDPOINTS } from '../../config/api';
import { fetchZkMeAccessToken, zkMeService } from '../../services/zkMeService';
import { zkMeConfig } from '../../config/zkMeConfig';
import { useWalletInfo } from '@reown/appkit-wagmi-react-native';

type Props = {
    navigation: any;
};

const ZkMeWebView: React.FC<Props> = ({ navigation }) => {
    const { walletInfo } = useWalletInfo();
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [tokenError, setTokenError] = useState<string | null>(null);
    const [widgetJs, setWidgetJs] = useState<string | null>(null);
    const [widgetCss, setWidgetCss] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const t = await fetchZkMeAccessToken();
                setAccessToken(t);
                // Log the access token to the native console for debugging
                // eslint-disable-next-line no-console
                console.log('ZkMe access token:', t);
            } catch (e: any) {
                setTokenError(String(e?.message || e));
            }
        })();
    }, []);

    useEffect(() => {
        (async () => {
            try {
                // eslint-disable-next-line no-console
                console.log('Fetching widget JS from jsDelivr...');
                const resJs = await fetch(
                    'https://cdn.jsdelivr.net/npm/@zkmelabs/widget@0.3.6/dist/index.umd.js'
                );
                if (resJs.ok) {
                    const textJs = await resJs.text();
                    // eslint-disable-next-line no-console
                    console.log('Widget JS fetched, length:', textJs.length);
                    setWidgetJs(textJs);
                } else {
                    // eslint-disable-next-line no-console
                    console.warn(
                        'Optional: widget JS prefetch not available',
                        `HTTP ${resJs.status}: ${resJs.statusText}`
                    );
                }
            } catch (e: any) {
                // eslint-disable-next-line no-console
                console.warn(
                    'Optional: widget JS prefetch failed',
                    String(e?.message || e)
                );
            }
            try {
                // eslint-disable-next-line no-console
                console.log('Fetching widget CSS from jsDelivr...');
                const resCss = await fetch(
                    'https://cdn.jsdelivr.net/npm/@zkmelabs/widget@0.3.6/dist/style.css'
                );
                if (resCss.ok) {
                    const textCss = await resCss.text();
                    // eslint-disable-next-line no-console
                    console.log('Widget CSS fetched, length:', textCss.length);
                    setWidgetCss(textCss);
                } else {
                    // eslint-disable-next-line no-console
                    console.warn(
                        'Optional: widget CSS prefetch not available',
                        `HTTP ${resCss.status}: ${resCss.statusText}`
                    );
                }
            } catch (e: any) {
                // eslint-disable-next-line no-console
                console.warn(
                    'Optional: widget CSS prefetch failed',
                    String(e?.message || e)
                );
            }
        })();
    }, []);
    const injectedBefore = `
      (function(){
        var noop = function(){};
        if (typeof document === 'undefined') {
          window.document = { addEventListener: noop, removeEventListener: noop, dispatchEvent: noop };
        }
        if (typeof window.addEventListener !== 'function') {
          if (document && typeof document.addEventListener === 'function') {
            window.addEventListener = function(type, listener, options){ return document.addEventListener(type, listener, options); };
            window.removeEventListener = function(type, listener, options){ return document.removeEventListener(type, listener, options); };
            window.dispatchEvent = function(event){ return document.dispatchEvent(event); };
          } else {
            window.addEventListener = noop;
            window.removeEventListener = noop;
            window.dispatchEvent = noop;
          }
        }
      })();
    `;

    const html = useMemo(() => {
        const appId = zkMeConfig.appId;
        const programNo = zkMeConfig.programNo;
        const chainId = zkMeConfig.chainId;
        const dappName = zkMeConfig.dappName;
        const tokenUrl = API_ENDPOINTS.ZK_ME_ACCESS_TOKEN;
        const fromHook = (
            walletInfo?.address ||
            walletInfo?.caipAddress ||
            ''
        ).toString();
        const normalizedFromHook = fromHook.includes(':')
            ? fromHook.split(':').pop() || ''
            : fromHook;
        const fallback = zkMeService.getUserAddress?.() || '';
        const userAddress = (normalizedFromHook || fallback).toLowerCase();

        return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
    <style>html,body,#app{height:100%;margin:0;background:#fff;color:#fff}</style>
    <style>${widgetCss || ''}</style>
    <style>
      html, body { padding: 0; }
      #app { padding: 0; }
      /* Отключаем iOS zoom на фокусе инпутов
      input, textarea, select { font-size: 16px !important; }
      html { -webkit-text-size-adjust: 100%; }
      
      /* Utility class we will add to full-screen overlays to inset them */
      .zkme-inset-overlay {
        position: fixed !important;
        top: calc(env(safe-area-inset-top, 0px) + 34px) !important;
        left: calc(env(safe-area-inset-left, 0px) + 16px) !important;
        right: calc(env(safe-area-inset-right, 0px) + 16px) !important;
        bottom: calc(env(safe-area-inset-bottom, 0px) + 24px) !important;
        border-radius: 12px !important;
        overflow: hidden !important;
        box-sizing: border-box !important;
        width: auto !important; /* allow right inset to win over width:100vw */
        height: auto !important;
        max-width: none !important;
        max-height: none !important;
        transform: none !important; /* cancel translate(-50%, -50%) centering */
      }
    </style>
    <script>
      // Minimal polyfill BEFORE loading widget
      (function(){
        var noop = function(){};
        if (typeof window.addEventListener !== 'function') {
          window.addEventListener = noop;
          window.removeEventListener = noop;
          window.dispatchEvent = noop;
        }
        // Bridge console to RN
        var _post = function(level, args){
          try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type:'console', level: level, args: Array.prototype.map.call(args, String) })); } catch(e) {}
        };
        ['log','warn','error'].forEach(function(k){ var o=console[k]; console[k]=function(){ _post(k, arguments); try{ o&&o.apply(console, arguments);}catch(e){} }; });
        try {
          window.onerror = function(msg, src, line, col, err){
            _post('error', [ 'window.onerror', String(msg), String(src||''), String(line||''), String(col||''), String(err||'') ]);
          };
          window.onunhandledrejection = function(ev){
            var reason = (ev && (ev.reason||ev)) || 'unknown';
            _post('error', [ 'unhandledrejection', String(reason) ]);
          };
        } catch(e) { _post('error', [ 'error hook failed', String(e) ]); }
      })();
    </script>
    <script type="module">
import zkmelabswidget from 'https://cdn.jsdelivr.net/npm/@zkmelabs/widget@0.3.6/+esm'
</script>
  </head>
  <body>
    <div id="app"></div>
    <script>
      const ACCESS_TOKEN = ${JSON.stringify(accessToken)};
      const TOKEN_ERROR = ${JSON.stringify(tokenError)};
      const USER_ADDRESS = ${JSON.stringify(userAddress)};
      if (!ACCESS_TOKEN) {
        console.error('No access token inlined', TOKEN_ERROR||'');
        var el = document.getElementById('app'); if (el) el.innerText = 'Failed to get token: '+(TOKEN_ERROR||'');
      }
      try {
        if (USER_ADDRESS) {
          window.userConnectedAddress = USER_ADDRESS;
        }
      } catch(_) {}
      const getAccessToken = async () => ACCESS_TOKEN;
      try {
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type:'dbg', payload: { label:'USER_ADDRESS', value: USER_ADDRESS } }));
      } catch(_) {}

      // Minimal EIP-1193 shim so widget can optionally call eth_accounts
      try {
        if (!window.ethereum) {
          window.ethereum = {
            request: async ({ method }) => {
              if (method === 'eth_accounts') {
                const a = (window.userConnectedAddress||'').toString();
                const clean = (a.includes(':') ? a.split(':').pop() : a)||'';
                const hex = clean.trim();
                const ok = /^0x[0-9a-fA-F]{40}$/.test(hex);
                return ok ? [hex] : [];
              }
              return [];
            }
          };
        }
      } catch(_) {}

      const provider = {
        getAccessToken,
        getUserAccounts: async () => {
          try {
            const raw = (window.userConnectedAddress||'').toString();
            const clean = raw.includes(':') ? (raw.split(':').pop()||'') : raw;
            const addr = clean.trim().toLowerCase();
            const isHex = /^0x[0-9a-f]{40}$/.test(addr);
            try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type:'dbg', payload: { label:'getUserAccounts', raw, addr, isHex } })); } catch(_) {}
            if (isHex) return [addr];
            console.warn('getUserAccounts: invalid or empty address', raw);
            return [];
          } catch(e) {
            console.error('getUserAccounts error', String(e));
            try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type:'dbg', payload: { label:'getUserAccountsError', error: String(e) } })); } catch(_) {}
            return [];
          }
        }
      };
      try { window.provider = provider; } catch(_) {}

      function setStatus(text){ try{ var el=document.getElementById('app'); if(el){ el.innerText=String(text); } }catch(e){} }

      function initWidget(){
        try {
          var GlobalCtor = window.ZkMeWidget || (window.ZkMe && window.ZkMe.Widget);
          console.log('GlobalCtor kind:', typeof GlobalCtor);
          if (!GlobalCtor) { console.error('ZkMeWidget not loaded'); setStatus('Widget global not found'); return; }
          const widget = new GlobalCtor(
            '${appId}',
            '${dappName}',
            '${chainId}',
            provider,
            { lv: 'zkKYC', programNo: '${programNo}', theme: 'auto', locale: 'en' }
          );
          try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type:'dbg', payload: { label:'widgetCreated' } })); } catch(_) {}
          widget.on('kycFinished', (results) => {
            window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'kycFinished', payload: results }));
          });
          if (typeof widget.on === 'function') {
            try {
              widget.on('close', () => {
                window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'widgetClosed' }));
              });
            } catch(_) {}
          }
          widget.launch();
          const el = document.getElementById('app'); if (el) el.innerHTML = '';
          console.log('Widget launched');
        } catch(e) { console.error('ZkMe init error', String(e)); setStatus('Init error: '+String(e)); }
      }

      (function(){
        try {
          var esmUrl = 'https://esm.sh/@zkmelabs/widget@latest?bundle&target=es2019';
          var esm = document.createElement('script');
          esm.type = 'module';
          esm.textContent = "import { ZkMeWidget } from '" + esmUrl + "'; window.ZkMeWidget = ZkMeWidget;";
          esm.onload = function(){
            setTimeout(function(){
              if (typeof window.ZkMeWidget === 'function' || (window.ZkMe && window.ZkMe.Widget)) {
                console.log('Widget ESM loaded');
                initWidget();
              } else {
                console.error('Widget global missing after ESM import');
                setStatus('Widget global missing after ESM import');
              }
            }, 0);
          };
          esm.onerror = function(){ console.error('Failed to load ESM for widget'); setStatus('Failed to load ESM for widget'); };
          document.head.appendChild(esm);
        } catch(e) {
          console.error('Failed to setup ESM import', String(e));
          setStatus('Failed to setup ESM import');
        }
      })();

      // Try to keep widget content inset from edges for easier interaction
      (function(){
        try {
          var isFullScreenFixed = function(el){
            try {
              var cs = getComputedStyle(el);
              if (cs.position !== 'fixed') return false;
              var top = cs.top || 'auto';
              var left = cs.left || 'auto';
              var right = cs.right || 'auto';
              var bottom = cs.bottom || 'auto';
              var coversEdges = (top === '0px' || top === '0') && (left === '0px' || left === '0') && (right === '0px' || right === '0') && (bottom === '0px' || bottom === '0');
              var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
              var vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
              var rect = el.getBoundingClientRect();
              var coversViewport = rect.width >= vw - 2 && rect.height >= vh - 2;
              return coversEdges || coversViewport;
            } catch(_) { return false; }
          };
          var scan = function(){
            try {
              var nodes = document.querySelectorAll('*');
              for (var i=0;i<nodes.length;i++){
                var el = nodes[i];
                if (isFullScreenFixed(el)) {
                  if (!el.classList.contains('zkme-inset-overlay')) {
                    el.classList.add('zkme-inset-overlay');
                  }
                  try {
                    el.style.left = 'calc(env(safe-area-inset-left, 0px) + 16px)';
                    el.style.right = 'calc(env(safe-area-inset-right, 0px) + 16px)';
                    el.style.top = 'calc(env(safe-area-inset-top, 0px) + 24px)';
                    el.style.bottom = 'calc(env(safe-area-inset-bottom, 0px) + 24px)';
                    el.style.width = 'auto';
                    el.style.height = 'auto';
                    el.style.maxWidth = 'none';
                    el.style.maxHeight = 'none';
                    el.style.transform = 'none';
                  } catch(_e2) {}
                }
              }
            } catch(_) {}
          };
          setInterval(scan, 500);
          document.addEventListener('DOMContentLoaded', scan);
        } catch(_) {}
      })();

      // Fallback: attempt to trap clicks on a likely close button and notify native
      (function(){
        try {
          var selectors = [
            'button[aria-label="Close"]',
            'button[aria-label="close"]',
            '.close', '.zkme-close', '.zkme-widget-close', '.zkmewidget-close',
            '[data-testid*="close" i]'
          ];
          var attach = function(){
            try {
              var btn = null;
              for (var i=0;i<selectors.length;i++){
                var el = document.querySelector(selectors[i]);
                if (el) { btn = el; break; }
              }
              if (btn && !btn.__zkmeCloseHooked) {
                btn.__zkmeCloseHooked = true;
                btn.addEventListener('click', function(){
                  try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'widgetClosed' })); } catch(_e) {}
                }, { capture: true });
              }
            } catch(_e) {}
          };
          setInterval(attach, 500);
        } catch(_e) {}
      })();
    </script>
  </body>
</html>`;
    }, [
        accessToken,
        tokenError,
        widgetJs,
        widgetCss,
        walletInfo?.address,
        walletInfo?.caipAddress,
    ]);

    const onMessage = (e: WebViewMessageEvent) => {
        try {
            const { type, payload } = JSON.parse(e.nativeEvent.data || '{}');
            if (type === 'console') {
                const lvl = (payload?.level ||
                    payload?.type ||
                    'log') as string;
                const args = payload?.args || [];
                // Bridge web console to native log
                // eslint-disable-next-line no-console
                (console as any)[lvl]?.('ZkMeWebView:', ...args);
                return;
            }
            if (type === 'kycFinished') {
                navigation.goBack();
            }
            if (type === 'widgetClosed') {
                // Set zkMe as connected when widget is closed
                zkMeService.handleKycComplete({
                    isGrant: true,
                    associatedAccount: '',
                });
                navigation.goBack();
                return;
            }
        } catch {}
    };

    return (
        <WebView
            originWhitelist={['*']}
            source={{ html, baseUrl: zkMeConfig.widgetBaseUrl }}
            onMessage={onMessage}
            javaScriptEnabled
            injectedJavaScriptBeforeContentLoaded={injectedBefore}
            setSupportMultipleWindows={false}
            allowsInlineMediaPlayback
            decelerationRate="normal"
            overScrollMode="never"
        />
    );
};

export default ZkMeWebView;
