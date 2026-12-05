/* Lớp thay thế cho nền tảng dashboard: nạp dữ liệu từ data/*.js, giữ lựa chọn lọc, vẽ lại trang. */
(function () {
  const store = new Map(), draws = [], hooks = [], params = {};
  let queued = false;

  window.DS = function (id, cols, isStr, dict, body) {
    const rows = body.map((a) => { const o = {}; for (let j = 0; j < cols.length; j++) o[cols[j]] = isStr[j] && a[j] !== null ? dict[a[j]] : a[j]; return o; });
    store.set(id, { status: 'ok', data: rows });
    schedule();
  };

  function request(id) {
    const e = { status: 'loading', data: null };
    store.set(id, e);
    const s = document.createElement('script');
    s.src = 'data/' + id + '.js';
    s.onerror = () => { store.set(id, { status: 'error', data: null }); schedule(); };
    document.head.appendChild(s);
    return e;
  }

  function render() {
    queued = false;
    if (!window.d3) return;
    const run = (fn, a) => { try { fn(a); } catch (err) { console.error(err); } };
    for (const [name, fn] of draws) document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => run(fn, el));
    hooks.forEach((fn) => run(fn));
  }
  function schedule() { if (!queued) { queued = true; setTimeout(render, 0); } }

  window.dash = {
    data: (id) => store.get(id) || request(id),
    params: () => Object.assign({}, params),
    setParams: (o) => { Object.assign(params, o); schedule(); },
    setLink: (tab) => { try { history.replaceState(null, '', '#' + tab); } catch (e) { /* mở từ file */ } },
    draw: (name, fn) => { draws.push([name, fn]); schedule(); },
    onData: (fn) => { hooks.push(fn); schedule(); },
  };

  let timer = 0;
  window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(schedule, 200); });
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['lo', 'mac', 'dn', 'tt', 'cach-doc'].includes(h)) window.dash.setParams({ tab: h }); });
})();
