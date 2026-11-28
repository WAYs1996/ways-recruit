// Googleのサーバーとの通信（ログイン状態に関係なく動くよう、Cookieを送らずに呼び出す）
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbwufBZ-OLnLLfg4B1XF7uEnIUFE0_nsavK26OZjKt9VNodpWwBtvMLzCZZLRZ0wQx931g/exec';
  function runner(ok, ng) {
    return new Proxy({}, { get: function (_, k) {
      if (k === 'withSuccessHandler') return function (h) { return runner(h, ng); };
      if (k === 'withFailureHandler') return function (h) { return runner(ok, h); };
      return function () {
        var args = Array.prototype.slice.call(arguments);
        fetch(API, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: k, args: args }) })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j.ok) { ok && ok(j.data); } else { ng && ng(new Error(j.error)); } })
          .catch(function () { ng && ng(new Error('通信できませんでした。電波の良いところで、もう一度お試しください。')); });
      };
    } });
  }
  window.google = { script: { run: runner(null, null) } };
})();
