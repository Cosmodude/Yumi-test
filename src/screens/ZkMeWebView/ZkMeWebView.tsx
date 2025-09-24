import React, { useEffect, useMemo, useState } from 'react';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { API_ENDPOINTS } from '../../config/api';
import { fetchZkMeAccessToken, zkMeService } from '../../services/zkMeService';
import { zkMeConfig } from '../../config/zkMeConfig';

type Props = {
    navigation: any;
};

const ZkMeWebView: React.FC<Props> = ({ navigation }) => {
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
                console.log('Fetching widget JS from unpkg...');
                const resJs = await fetch(
                    'https://unpkg.com/@zkmelabs/widget@latest/dist/index.umd.js'
                );
                if (!resJs.ok) {
                    throw new Error(
                        `HTTP ${resJs.status}: ${resJs.statusText}`
                    );
                }
                const textJs = await resJs.text();
                // eslint-disable-next-line no-console
                console.log('Widget JS fetched, length:', textJs.length);
                // eslint-disable-next-line no-console
                console.log('Widget JS starts with:', textJs.substring(0, 200));
                setWidgetJs(textJs);
            } catch (e: any) {
                // eslint-disable-next-line no-console
                console.error(
                    'Failed to fetch widget JS',
                    String(e?.message || e)
                );
            }
            try {
                // eslint-disable-next-line no-console
                console.log('Fetching widget CSS from unpkg...');
                const resCss = await fetch(
                    'https://unpkg.com/@zkmelabs/widget@latest/dist/style.css'
                );
                if (!resCss.ok) {
                    throw new Error(
                        `HTTP ${resCss.status}: ${resCss.statusText}`
                    );
                }
                const textCss = await resCss.text();
                // eslint-disable-next-line no-console
                console.log('Widget CSS fetched, length:', textCss.length);
                setWidgetCss(textCss);
            } catch (e: any) {
                // eslint-disable-next-line no-console
                console.error(
                    'Failed to fetch widget CSS',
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
        const userAddress = (
            zkMeService.getUserAddress?.() || ''
        ).toLowerCase();

        return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>html,body,#app{height:100%;margin:0;background:#000;color:#fff}</style>
    <style>${widgetCss || ''}</style>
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
      try { if (USER_ADDRESS) { window.userConnectedAddress = USER_ADDRESS; } } catch(_) {}
      const getAccessToken = async () => ACCESS_TOKEN;

      const provider = {
        getAccessToken,
        getUserAccounts: async () => {
          const addr = (window.userConnectedAddress||'').toString().toLowerCase();
          if (addr) return [addr];
          console.error('No connected wallet address available for getUserAccounts');
          return [];
        }
      };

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
          widget.on('kycFinished', (results) => {
            window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'kycFinished', payload: results }));
          });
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
    </script>
  </body>
</html>`;
    }, [accessToken, tokenError, widgetJs, widgetCss]);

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
        } catch {}
    };

    return (
        <WebView
            originWhitelist={['*']}
            source={{ html }}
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
