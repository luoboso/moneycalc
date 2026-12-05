/* ==========================================================================
   Google AdSense 全站設定與手動廣告單元載入器（Zero-CLS）
   ==========================================================================
   1. 全站各頁 <head> 已內建：
      - <meta name="google-adsense-account" content="ca-pub-0224411523872533">
      - adsbygoogle.js 主腳本（網站驗證與「自動廣告 Auto Ads」可直接運作）
   2. 若要啟用頁面內的「手動顯示廣告版位」（標題下方／試算結果下方／頁尾上方）：
      請至 Google AdSense 後台「廣告 → 依廣告單元 → 顯示廣告」建立響應式廣告單元，
      將取得的 10 碼 data-ad-slot 編號貼入下方 defaultSlots（或 pageSlots）即可。
   3. 尚未填入 data-ad-slot 的手動版位會在首屏繪製前自動隱藏，不顯示空虛線框，
      也不會送出無效的 adsbygoogle.push({}) 請求。
   ========================================================================== */

(function () {
  'use strict';

  var MONEYCALC_ADS = {
    client: 'ca-pub-0224411523872533',

    // 預設共用版位（已填入 8963733051 響應式廣告單元，全站 4 頁即刻啟用）
    defaultSlots: {
      top: '8963733051',     // 標題下方橫幅（min-h: 90px）
      mid: '8963733051',     // 試算結果下方矩形（min-h: 250px）
      bottom: '8963733051'   // 頁尾上方橫幅（min-h: 90px）
    },

    // 選填：針對個別頁面覆寫專屬廣告單元編號（優先權最高；留空則沿用元素或 defaultSlots）
    pageSlots: {
      home_top: '',
      home_bottom: '',
      salary_top: '',
      salary_mid: '',
      salary_bottom: '',
      etf_top: '',
      etf_mid: '',
      etf_bottom: '',
      stock_top: '',
      stock_mid: '',
      stock_bottom: '',
      salary_faq: '',
      etf_faq: '',
      stock_faq: ''
    },

    // 合作推薦延伸卡連結（填入 https:// 實際網址後，對應卡片與按鈕才會顯示；留空則全站隱藏）
    // 支援純網址字串，或物件 { url: 'https://...', label: '自訂按鈕文字' }
    affiliateLinks: {
      salary_1: '', // 薪資頁：2027 數位帳戶活存比較
      salary_2: '', // 薪資頁：2027 報稅回饋信用卡整理
      etf_1: '',    // ETF 頁：定期定額 1 元券商整理
      etf_2: '',    // ETF 頁：高股息 ETF 保管銀行表
      stock_1: '',  // 台股頁：台股低折數券商比較
      stock_2: ''   // 台股頁：零股 1 元券商整理
    }
  };

  window.MONEYCALC_ADS = MONEYCALC_ADS;

  var SLOT_POSITION_MAP = {
    home_top: 'top',
    home_bottom: 'bottom',
    salary_top: 'top',
    salary_mid: 'mid',
    salary_bottom: 'bottom',
    etf_top: 'top',
    etf_mid: 'mid',
    etf_bottom: 'bottom',
    stock_top: 'top',
    stock_mid: 'mid',
    stock_bottom: 'bottom',
    salary_faq: 'mid',
    etf_faq: 'mid',
    stock_faq: 'mid'
  };

  function isValidSlotId(val) {
    return /^\d{6,16}$/.test(String(val || '').trim());
  }

  function isValidAffiliateUrl(url) {
    return /^https?:\/\/.+/i.test(String(url || '').trim());
  }

  function resolveSlotId(slotKey, position, inlineSlot) {
    var pageVal = MONEYCALC_ADS.pageSlots && MONEYCALC_ADS.pageSlots[slotKey];
    if (isValidSlotId(pageVal)) return String(pageVal).trim();
    if (isValidSlotId(inlineSlot)) return String(inlineSlot).trim();
    var pos = position || SLOT_POSITION_MAP[slotKey] || '';
    var defVal = MONEYCALC_ADS.defaultSlots && MONEYCALC_ADS.defaultSlots[pos];
    if (isValidSlotId(defVal)) return String(defVal).trim();
    return '';
  }

  // 在 <body> 繪製前先注入可見性規則：
  // - 未設定 slotId 的版位直接不佔高度（避免顯示空白框與 CLS）
  // - 已設定 slotId 的版位自首屏起即保留 min-h 高度（Zero-CLS）
  // - Google 回傳 unfilled 時自動收合
  (function injectVisibilityStyles() {
    var rules = [
      '[data-affiliate-card][hidden], [data-affiliate-key][hidden], .adsense-slot[hidden] { display: none !important; }',
      'ins.adsbygoogle[data-ad-status="unfilled"] { display: none !important; }',
      '.adsense-slot:has(ins.adsbygoogle[data-ad-status="unfilled"]) { display: none; }'
    ];
    Object.keys(SLOT_POSITION_MAP).forEach(function (key) {
      if (!resolveSlotId(key, SLOT_POSITION_MAP[key], '')) {
        rules.push(
          '.adsense-slot[data-ad-slot-key="' + key + '"]:has(ins.adsbygoogle[data-ad-slot=""]) { display: none; }'
        );
      }
    });
    var style = document.createElement('style');
    style.id = 'moneycalc-ads-visibility';
    style.textContent = rules.join('\n');
    (document.head || document.documentElement).appendChild(style);
  })();

  function initAdSlots() {
    var containers = document.querySelectorAll('.adsense-slot');
    containers.forEach(function (aside) {
      var ins = aside.querySelector('ins.adsbygoogle');
      if (!ins || ins.dataset.adPushed === '1') return;

      var inlineSlot = (ins.getAttribute('data-ad-slot') || '').trim();
      var slotKey = aside.getAttribute('data-ad-slot-key') || '';
      var position = aside.getAttribute('data-ad-position') || '';
      var slotId = resolveSlotId(slotKey, position, inlineSlot);

      if (!slotId) {
        aside.hidden = true;
        return;
      }

      aside.hidden = false;
      ins.setAttribute('data-ad-client', MONEYCALC_ADS.client);
      ins.setAttribute('data-ad-slot', slotId);
      ins.dataset.adPushed = '1';

      function requestAd() {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (_) {
          // 忽略廣告攔截器或尚未載入時的例外，不影響主試算工具運作
        }
      }

      // 首屏版位立即載入；其餘版位接近可視範圍才請求，提升可見度（viewability）與廣告單價
      if (position === 'top' || !('IntersectionObserver' in window)) {
        requestAd();
      } else {
        var io = new IntersectionObserver(function (entries) {
          if (entries.some(function (e) { return e.isIntersecting; })) {
            io.disconnect();
            requestAd();
          }
        }, { rootMargin: '400px 0px' });
        io.observe(aside);
      }
    });
  }

  function initAffiliateCards() {
    var linksCfg = MONEYCALC_ADS.affiliateLinks || {};
    var cards = document.querySelectorAll('[data-affiliate-card]');
    cards.forEach(function (card) {
      var anchors = card.querySelectorAll('[data-affiliate-key]');
      var activeCount = 0;

      anchors.forEach(function (a) {
        var key = a.getAttribute('data-affiliate-key') || '';
        var entry = linksCfg[key];
        var url = typeof entry === 'string' ? entry.trim() : (entry && typeof entry.url === 'string' ? entry.url.trim() : '');
        var label = entry && typeof entry === 'object' && typeof entry.label === 'string' ? entry.label.trim() : '';

        if (isValidAffiliateUrl(url)) {
          a.setAttribute('href', url);
          if (label) a.textContent = label;
          a.hidden = false;
          activeCount += 1;
        } else {
          a.removeAttribute('href');
          a.hidden = true;
        }
      });

      card.hidden = activeCount === 0;
    });
  }

  function initAll() {
    initAdSlots();
    initAffiliateCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
