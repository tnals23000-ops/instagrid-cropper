/* InstaGrid Cropper — app.js
   모든 처리는 브라우저 안에서만 (Canvas). 서버 전송 없음. */
(function () {
  'use strict';

  var OUT_W = 1080;          // 출력 폭 고정
  var PREV_W = 840;          // 미리보기 캔버스 논리 폭
  var CELL_PX = 300;         // 그리드 칸 캔버스 한 변

  var state = {
    lang: 'ko',
    img: null,               // { el, w, h, name }
    ratio: 0.75,             // width / height
    fit: 'crop',             // 'crop' | 'fit'
    bg: '#ffffff',
    zoom: 1,
    off: { x: 0, y: 0 },
    tiles: new Array(9).fill(null)
  };

  /* ---------------- i18n ---------------- */

  var I18N = {
    ko: {
      title: '인스타 3:4 크롭 · 3열 그리드 미리보기 | InstaGrid Cropper',
      desc: '인스타그램 피드 사진을 3:4·4:5·1:1로 바로 크롭하고, 3열 프로필 그리드에서 어떻게 보이는지 실시간으로 확인하세요. 잘리는 영역 % 표시, 1080px PNG·JPG 저장, 설치·로그인·서버 전송 없이 브라우저에서 끝납니다.',
      dropTitle: '사진을 끌어다 놓거나 눌러서 선택',
      dropSub: 'JPG · PNG · WebP · 서버로 보내지 않습니다',
      pick: '사진 선택',
      fillCrop: '꽉 채우기',
      fitPad: '여백 맞춤',
      hint: '드래그로 위치를 옮기고, 휠·두 손가락으로 확대하세요',
      zoom: '확대',
      lossLabel: '잘리는 영역',
      reset: '위치 초기화',
      change: '사진 바꾸기',
      gridTitle: '3열 그리드 미리보기',
      gridSub: '새 사진이 1번 칸에 올라갔을 때의 모습',
      igSub: '게시물 · 프로필',
      addOthers: '다른 칸에 내 사진 넣기',
      samples: '샘플로 채우기',
      clear: '칸 비우기',
      gridNote: '칸을 누르면 그 자리에 내 사진을 넣을 수 있습니다. 사진은 순서대로 번호가 붙습니다.',
      guideTitle: '사용법과 인스타 비율 안내',
      faqTitle: '자주 묻는 질문',
      footNote: '사진은 브라우저 안에서만 처리됩니다 · 계정·서버 없음',
      badType: '이미지 파일만 열 수 있습니다.',
      badDecode: '이 사진을 브라우저가 읽지 못했습니다. HEIC 같은 형식은 JPG·PNG로 변환해 올려 주세요.',
      saved: '저장했습니다'
    },
    en: {
      title: 'Instagram 3:4 & 4:5 Crop with 3-Column Grid Preview | InstaGrid Cropper',
      desc: 'Crop an Instagram photo to 3:4, 4:5 or 1:1 and see instantly how it looks in a 3-column profile grid. Shows how much is cropped away, saves 1080 px PNG or JPG, and runs entirely in your browser — no sign-up, no upload.',
      dropTitle: 'Drop a photo here or tap to choose',
      dropSub: 'JPG · PNG · WebP · never uploaded',
      pick: 'Choose photo',
      fillCrop: 'Fill (crop)',
      fitPad: 'Fit (pad)',
      hint: 'Drag to reposition, scroll or pinch to zoom',
      zoom: 'Zoom',
      lossLabel: 'Cropped away',
      reset: 'Reset position',
      change: 'Change photo',
      gridTitle: '3-column grid preview',
      gridSub: 'How it looks with the new photo in cell 1',
      igSub: 'posts · profile',
      addOthers: 'Add my photos to other cells',
      samples: 'Fill with samples',
      clear: 'Clear cells',
      gridNote: 'Tap a cell to put one of your photos there. Photos are numbered in order.',
      guideTitle: 'How to use it, and Instagram ratios',
      faqTitle: 'Questions',
      footNote: 'Photos are processed in your browser only · no account, no server',
      badType: 'Only image files can be opened.',
      badDecode: 'This browser could not read that photo. Convert HEIC and similar formats to JPG or PNG first.',
      saved: 'Saved'
    }
  };

  function t(key) {
    var pack = I18N[state.lang] || I18N.ko;
    return pack[key] || I18N.ko[key] || key;
  }

  /* ---------------- elements ---------------- */

  var $ = function (id) { return document.getElementById(id); };

  var dropEl, fileEl, pickBtn, stageEl, preview, lossEl, dimEl, zoomInput, hintEl;
  var gridEl, extraFiles, noticeEl, bgPicks;
  var cells = [];
  var tempCanvas = document.createElement('canvas');

  /* ---------------- samples ---------------- */

  var sampleCanvases = null;

  function buildSamples() {
    var palettes = [
      ['#ffd8a8', '#f76707', '#7c2d12'],
      ['#d0ebff', '#1c7ed6', '#0b3552'],
      ['#e5dbff', '#7048e8', '#241b52'],
      ['#d3f9d8', '#2f9e44', '#0b2f1a'],
      ['#ffe3e3', '#e03131', '#4d1010'],
      ['#fff3bf', '#f08c00', '#4a2c00'],
      ['#c5f6fa', '#0c8599', '#063e47'],
      ['#f3d9fa', '#ae3ec9', '#3a0f45']
    ];
    sampleCanvases = palettes.map(function (p, idx) {
      var c = document.createElement('canvas');
      c.width = c.height = 480;
      var x = c.getContext('2d');
      var g = x.createLinearGradient(0, 0, 480, 480);
      g.addColorStop(0, p[0]);
      g.addColorStop(1, p[1]);
      x.fillStyle = g;
      x.fillRect(0, 0, 480, 480);

      // 큰 원
      x.globalAlpha = 0.35;
      x.fillStyle = p[2];
      x.beginPath();
      x.arc(140 + (idx % 3) * 90, 180 + (idx % 2) * 120, 120, 0, Math.PI * 2);
      x.fill();

      // 대각 스트라이프
      x.globalAlpha = 0.18;
      x.strokeStyle = '#ffffff';
      x.lineWidth = 26;
      for (var i = -2; i < 8; i++) {
        x.beginPath();
        x.moveTo(i * 90, 480);
        x.lineTo(i * 90 + 480, 0);
        x.stroke();
      }

      // 하단 띠
      x.globalAlpha = 0.5;
      x.fillStyle = p[2];
      x.fillRect(0, 400, 480, 80);
      x.globalAlpha = 1;
      return c;
    });
  }

  function sampleTile(i) {
    return { kind: 'sample', canvas: sampleCanvases[i % sampleCanvases.length], order: 0 };
  }

  /* ---------------- geometry ---------------- */

  function outH() { return Math.round(OUT_W / state.ratio); }

  function scaleFor(W, H) {
    var img = state.img;
    var base = state.fit === 'crop'
      ? Math.max(W / img.w, H / img.h)
      : Math.min(W / img.w, H / img.h);
    return base * state.zoom;
  }

  function clampOff() {
    if (!state.img) return;
    var H = outH();
    var s = scaleFor(OUT_W, H);
    var dw = state.img.w * s;
    var dh = state.img.h * s;
    var mx = Math.abs(dw - OUT_W) / 2;
    var my = Math.abs(dh - H) / 2;
    state.off.x = Math.max(-mx, Math.min(mx, state.off.x));
    state.off.y = Math.max(-my, Math.min(my, state.off.y));
  }

  function drawTo(ctx, W, H) {
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    if (state.fit === 'fit') {
      ctx.fillStyle = state.bg;
      ctx.fillRect(0, 0, W, H);
    }
    if (state.img) {
      var img = state.img;
      var k = W / OUT_W;
      var s = scaleFor(W, H);
      var dw = img.w * s;
      var dh = img.h * s;
      var x = W / 2 + state.off.x * k - dw / 2;
      var y = H / 2 + state.off.y * k - dh / 2;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img.el, x, y, dw, dh);
    }
    ctx.restore();
  }

  /* ---------------- rendering ---------------- */

  function resizePreview() {
    var H = Math.round(PREV_W / state.ratio);
    if (preview.width !== PREV_W || preview.height !== H) {
      preview.width = PREV_W;
      preview.height = H;
    }
  }

  function renderPreview() {
    resizePreview();
    var ctx = preview.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    drawTo(ctx, preview.width, preview.height);
  }

  function renderStats() {
    var H = outH();
    var loss = 0;
    if (state.img) {
      var s = scaleFor(OUT_W, H);
      var dw = state.img.w * s;
      var dh = state.img.h * s;
      var visW = Math.min(OUT_W, dw) / dw;
      var visH = Math.min(H, dh) / dh;
      loss = (1 - visW * visH) * 100;
    }
    lossEl.textContent = loss < 0.05 ? '0%' : loss.toFixed(1) + '%';
    lossEl.style.color = loss >= 40 ? '#e8590c' : (loss >= 20 ? '#b8860b' : '');
    dimEl.textContent = '1080 × ' + H;
  }

  function mainThumb() {
    var W = 540;
    var H = Math.round(W / state.ratio);
    if (tempCanvas.width !== W || tempCanvas.height !== H) {
      tempCanvas.width = W;
      tempCanvas.height = H;
    }
    var ctx = tempCanvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    drawTo(ctx, W, H);
    return tempCanvas;
  }

  function drawTile(i) {
    var tile = state.tiles[i];
    var cv = cells[i].cv;
    var ctx = cv.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!tile) return;

    if (tile.kind === 'main') {
      var tmp = mainThumb();
      var side = Math.min(tmp.width, tmp.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(tmp, (tmp.width - side) / 2, (tmp.height - side) / 2, side, side, 0, 0, cv.width, cv.height);
      return;
    }

    var src = tile.kind === 'sample' ? tile.canvas : tile.el;
    var sw = src.width || src.naturalWidth;
    var sh = src.height || src.naturalHeight;
    var s2 = Math.min(sw, sh);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, (sw - s2) / 2, (sh - s2) / 2, s2, s2, 0, 0, cv.width, cv.height);
  }

  function renumber() {
    var n = 0;
    for (var i = 0; i < 9; i++) {
      var tile = state.tiles[i];
      if (tile && (tile.kind === 'main' || tile.kind === 'photo')) {
        n += 1;
        tile.order = n;
      }
    }
  }

  function refreshGrid() {
    renumber();
    for (var i = 0; i < 9; i++) {
      var tile = state.tiles[i];
      var c = cells[i];
      c.btn.classList.toggle('empty', !tile);
      c.btn.classList.toggle('main', !!tile && tile.kind === 'main');
      if (tile && tile.kind !== 'sample' && tile.order) {
        c.badge.hidden = false;
        c.badge.textContent = String(tile.order);
      } else if (!tile && i === 0) {
        c.badge.hidden = false;
        c.badge.textContent = '1';
      } else {
        c.badge.hidden = true;
        c.badge.textContent = '';
      }
      c.rm.hidden = !tile || tile.kind === 'main';
      drawTile(i);
    }
  }

  function renderMainTileOnly() {
    if (state.tiles[0] && state.tiles[0].kind === 'main') drawTile(0);
  }

  function render() {
    clampOff();
    renderPreview();
    renderStats();
    renderMainTileOnly();
    if (zoomInput.value !== String(state.zoom)) zoomInput.value = String(state.zoom);
  }

  /* ---------------- notice ---------------- */

  var noticeTimer = null;
  function setNotice(msg, ok) {
    noticeEl.textContent = msg;
    noticeEl.classList.toggle('ok', !!ok);
    noticeEl.hidden = !msg;
    if (noticeTimer) clearTimeout(noticeTimer);
    if (msg) noticeTimer = setTimeout(function () { noticeEl.hidden = true; }, 6000);
  }

  /* ---------------- file loading ---------------- */

  function readImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type || '')) {
        reject(new Error('type'));
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        if (!img.naturalWidth || !img.naturalHeight) { reject(new Error('decode')); return; }
        resolve({ el: img, w: img.naturalWidth, h: img.naturalHeight, name: file.name || 'photo' });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('decode'));
      };
      img.src = url;
    });
  }

  function handleError(err) {
    var type = (err && err.message) || '';
    setNotice(type === 'type' ? t('badType') : t('badDecode'));
  }

  function setMain(file) {
    readImage(file).then(function (info) {
      state.img = info;
      state.zoom = 1;
      state.off = { x: 0, y: 0 };
      state.tiles[0] = { kind: 'main', el: info.el, order: 1 };
      dropEl.hidden = true;
      stageEl.hidden = false;
      setNotice('');
      refreshGrid();
      render();
    }).catch(handleError);
  }

  function addPhotoToCell(file, index) {
    readImage(file).then(function (info) {
      state.tiles[index] = { kind: 'photo', el: info.el, order: 99 };
      refreshGrid();
      setNotice('');
    }).catch(handleError);
  }

  // 빈 칸을 먼저 쓰고, 빈 칸이 없으면 샘플 자리를 내 사진으로 바꾼다.
  function nextTargetCell(from) {
    var i;
    for (i = from; i < 9; i++) {
      if (!state.tiles[i]) return i;
    }
    for (i = from; i < 9; i++) {
      if (state.tiles[i] && state.tiles[i].kind === 'sample') return i;
    }
    return -1;
  }

  function addPhotosStartingAt(files) {
    var list = Array.prototype.slice.call(files || []);
    var idx = 1;
    var queue = Promise.resolve();
    list.forEach(function (file) {
      var target = nextTargetCell(idx);
      if (target < 0) return;
      idx = target + 1;
      queue = queue.then(function () {
        return readImage(file).then(function (info) {
          state.tiles[target] = { kind: 'photo', el: info.el, order: 99 };
          refreshGrid();
        }).catch(handleError);
      });
    });
  }

  function pickIntoCell(index) {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) addPhotoToCell(input.files[0], index);
    });
    input.click();
  }

  /* ---------------- grid cells ---------------- */

  function buildGrid() {
    for (var i = 0; i < 9; i++) {
      (function (idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cell';
        btn.dataset.index = String(idx);
        btn.setAttribute('aria-label', 'cell ' + (idx + 1));

        var cv = document.createElement('canvas');
        cv.width = CELL_PX;
        cv.height = CELL_PX;
        btn.appendChild(cv);

        var badge = document.createElement('span');
        badge.className = 'badge';
        badge.hidden = true;

        var rm = document.createElement('span');
        rm.className = 'rm';
        rm.textContent = '×';
        rm.hidden = true;
        rm.setAttribute('role', 'button');
        rm.setAttribute('aria-label', 'remove');

        btn.appendChild(badge);
        btn.appendChild(rm);
        gridEl.appendChild(btn);

        cells.push({ btn: btn, cv: cv, badge: badge, rm: rm });

        btn.addEventListener('click', function (e) {
          if (e.target === rm) return;
          var tile = state.tiles[idx];
          if (!tile || tile.kind === 'sample') pickIntoCell(idx);
        });
        rm.addEventListener('click', function (e) {
          e.stopPropagation();
          if (idx === 0) return;
          state.tiles[idx] = null;
          refreshGrid();
        });
      })(i);
    }
  }

  function fillSamples() {
    for (var i = 1; i < 9; i++) {
      if (!state.tiles[i]) state.tiles[i] = sampleTile(i);
    }
    refreshGrid();
  }

  function clearTiles() {
    for (var i = 1; i < 9; i++) state.tiles[i] = null;
    refreshGrid();
  }

  /* ---------------- export ---------------- */

  function exportImage(type) {
    if (!state.img) return;
    var W = OUT_W;
    var H = outH();
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    drawTo(ctx, W, H);

    var mime = type === 'jpeg' ? 'image/jpeg' : 'image/png';
    var ext = type === 'jpeg' ? 'jpg' : 'png';
    var label = state.ratio === 1 ? '1x1' : (state.ratio === 0.8 ? '4x5' : '3x4');
    var name = 'instagrid-' + label + '-' + W + 'x' + H + '.' + ext;

    c.toBlob(function (blob) {
      if (!blob) { setNotice(t('badDecode')); return; }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      setNotice(t('saved') + ' · ' + W + ' × ' + H + ' ' + ext.toUpperCase(), true);
    }, mime, 0.92);
  }

  /* ---------------- controls ---------------- */

  function setRatio(r) {
    state.ratio = r;
    state.zoom = 1;
    state.off = { x: 0, y: 0 };
    Array.prototype.forEach.call(document.querySelectorAll('[data-ratio]'), function (b) {
      var on = Math.abs(parseFloat(b.dataset.ratio) - r) < 1e-6;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (state.img) { refreshGrid(); render(); }
  }

  function setFit(mode) {
    state.fit = mode;
    state.zoom = 1;
    state.off = { x: 0, y: 0 };
    Array.prototype.forEach.call(document.querySelectorAll('[data-fit]'), function (b) {
      var on = b.dataset.fit === mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    bgPicks.hidden = mode !== 'fit';
    zoomInput.value = '1';
    if (state.img) { refreshGrid(); render(); }
  }

  function setBg(color) {
    state.bg = color;
    Array.prototype.forEach.call(document.querySelectorAll('[data-bg]'), function (b) {
      b.classList.toggle('on', b.dataset.bg.toLowerCase() === color.toLowerCase());
    });
    if (state.img && state.fit === 'fit') render();
  }

  function resetPosition() {
    state.zoom = 1;
    state.off = { x: 0, y: 0 };
    zoomInput.value = '1';
    render();
  }

  /* ---------------- pointer interaction ---------------- */

  var pointers = new Map();
  var pinch = null;

  function pointerScale() {
    var rect = preview.getBoundingClientRect();
    return {
      x: OUT_W / rect.width,
      y: outH() / rect.height
    };
  }

  function onPointerDown(e) {
    if (!state.img) return;
    preview.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      var pts = Array.from(pointers.values());
      pinch = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        zoom: state.zoom
      };
    }
  }

  function onPointerMove(e) {
    var p = pointers.get(e.pointerId);
    if (!p || !state.img) return;
    var prevX = p.x, prevY = p.y;
    p.x = e.clientX;
    p.y = e.clientY;

    if (pointers.size === 1) {
      var s = pointerScale();
      state.off.x += (p.x - prevX) * s.x;
      state.off.y += (p.y - prevY) * s.y;
      render();
    } else if (pointers.size === 2 && pinch) {
      var pts = Array.from(pointers.values());
      var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinch.dist > 0) {
        state.zoom = Math.max(1, Math.min(3, pinch.zoom * (d / pinch.dist)));
        render();
      }
    }
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
  }

  function onWheel(e) {
    if (!state.img) return;
    e.preventDefault();
    var factor = Math.exp(-e.deltaY * 0.0015);
    state.zoom = Math.max(1, Math.min(3, state.zoom * factor));
    render();
  }

  /* ---------------- language ---------------- */

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ko';
    document.documentElement.lang = state.lang;

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val) el.textContent = val;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang-block]'), function (el) {
      el.hidden = el.getAttribute('data-lang-block') !== state.lang;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.classList.toggle('on', b.dataset.lang === state.lang);
    });

    document.title = t('title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('desc'));
    var ogT = document.querySelector('meta[property="og:title"]');
    if (ogT) ogT.setAttribute('content', t('title'));
    var ogD = document.querySelector('meta[property="og:description"]');
    if (ogD) ogD.setAttribute('content', t('desc'));
    var ogL = document.querySelector('meta[property="og:locale"]');
    if (ogL) ogL.setAttribute('content', state.lang === 'en' ? 'en_US' : 'ko_KR');

    try { localStorage.setItem('igc-lang', state.lang); } catch (err) { /* ignore */ }
  }

  /* ---------------- init ---------------- */

  function init() {
    dropEl = $('drop');
    fileEl = $('file');
    pickBtn = $('pickBtn');
    stageEl = $('stage');
    preview = $('preview');
    lossEl = $('loss');
    dimEl = $('dim');
    zoomInput = $('zoom');
    hintEl = $('hint');
    gridEl = $('grid');
    extraFiles = $('extraFiles');
    noticeEl = $('notice');
    bgPicks = $('bgPicks');

    buildSamples();
    buildGrid();
    for (var i = 1; i < 9; i++) state.tiles[i] = sampleTile(i);
    refreshGrid();

    var saved = null;
    try { saved = localStorage.getItem('igc-lang'); } catch (err) { /* ignore */ }
    var initial = saved || ((navigator.language || 'ko').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en');
    applyLang(initial);

    // 업로드
    var openPicker = function (e) {
      if (e) e.preventDefault();
      fileEl.click();
    };
    dropEl.addEventListener('click', function (e) {
      if (e.target === pickBtn) return;
      openPicker(e);
    });
    dropEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPicker(); }
    });
    pickBtn.addEventListener('click', openPicker);
    fileEl.addEventListener('change', function () {
      if (fileEl.files && fileEl.files[0]) setMain(fileEl.files[0]);
      fileEl.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        e.preventDefault();
        if (!stageEl.hidden) dropEl.classList.remove('over');
        else dropEl.classList.add('over');
      });
    });
    document.addEventListener('dragleave', function (e) {
      if (e.relatedTarget === null) dropEl.classList.remove('over');
    });
    document.addEventListener('drop', function (e) {
      e.preventDefault();
      dropEl.classList.remove('over');
      var files = e.dataTransfer && e.dataTransfer.files;
      if (!files || !files.length) return;
      if (!state.tiles[0] || !state.img) {
        setMain(files[0]);
        if (files.length > 1) addPhotosStartingAt(Array.prototype.slice.call(files, 1));
      } else {
        addPhotosStartingAt(files);
      }
    });

    // 비율·모드
    Array.prototype.forEach.call(document.querySelectorAll('[data-ratio]'), function (b) {
      b.addEventListener('click', function () { setRatio(parseFloat(b.dataset.ratio)); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fit]'), function (b) {
      b.addEventListener('click', function () { setFit(b.dataset.fit); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-bg]'), function (b) {
      b.addEventListener('click', function () { setBg(b.dataset.bg); });
    });

    // 줌 슬라이더
    zoomInput.addEventListener('input', function () {
      state.zoom = Math.max(1, Math.min(3, parseFloat(zoomInput.value) || 1));
      render();
    });

    $('resetBtn').addEventListener('click', resetPosition);
    $('changeBtn').addEventListener('click', function () {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.addEventListener('change', function () {
        if (input.files && input.files[0]) setMain(input.files[0]);
      });
      input.click();
    });
    $('savePng').addEventListener('click', function () { exportImage('png'); });
    $('saveJpg').addEventListener('click', function () { exportImage('jpeg'); });

    // 그리드 패널
    $('addOthers').addEventListener('click', function () { extraFiles.click(); });
    extraFiles.addEventListener('change', function () {
      if (extraFiles.files && extraFiles.files.length) addPhotosStartingAt(extraFiles.files);
      extraFiles.value = '';
    });
    $('fillSamples').addEventListener('click', fillSamples);
    $('clearTiles').addEventListener('click', clearTiles);

    // 포인터
    preview.addEventListener('pointerdown', onPointerDown);
    preview.addEventListener('pointermove', onPointerMove);
    preview.addEventListener('pointerup', onPointerUp);
    preview.addEventListener('pointercancel', onPointerUp);
    preview.addEventListener('wheel', onWheel, { passive: false });

    // 언어
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.addEventListener('click', function () { applyLang(b.dataset.lang); });
    });

    renderStats();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
