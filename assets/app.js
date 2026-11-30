/* ============================================================
   蓝桉互娱 · 页面交互逻辑 (超豪华艺人展陈与海报级交互)
   ============================================================ */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var list = window.STREAMERS || [];
  var currentTrack = 'all';

  /* ---------- 小工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel) { return document.querySelector(sel); }

  /* ---------- 全局 Toast 轻提示 ---------- */
  function showToast(msg) {
    var toast = $('#appToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  }

  /* ---------- 主题切换 (纸白 / 暗夜) ---------- */
  function bindThemeToggle() {
    var btn = $('#themeToggle');
    if (!btn) return;

    function getTheme() {
      return document.documentElement.getAttribute('data-theme') || 'light';
    }

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem('lananhuyu-theme', theme); } catch (e) {}

      var meta = $('#themeMeta');
      if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#141413' : '#FAF9F5');
      }

      var nameEl = btn.querySelector('.theme-name');
      if (nameEl) {
        nameEl.textContent = theme === 'dark' ? '暗夜' : '纸白';
      }
    }

    // 初始化按钮文字
    var cur = getTheme();
    var nameEl = btn.querySelector('.theme-name');
    if (nameEl) {
      nameEl.textContent = cur === 'dark' ? '暗夜' : '纸白';
    }

    btn.addEventListener('click', function () {
      var next = getTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  /* ---------- 主播卡片渲染 (豪华海报级质感 + 四方星芒 + 动效) ---------- */
  function renderStreamers(filterTrack) {
    var grid = $('#streamerGrid');
    if (!grid) return;

    filterTrack = filterTrack || currentTrack;
    var filtered = (filterTrack && filterTrack !== 'all')
      ? list.filter(function (s) { return s.gameTrack === filterTrack; })
      : list;

    if (!filtered.length) {
      grid.innerHTML = '<div class="streamers-empty"><p>该赛道暂无展示主播，更多优秀二游主播正在孵化接入中。</p></div>';
      return;
    }

    var total = filtered.length < 10 ? '0' + filtered.length : String(filtered.length);

    grid.innerHTML = filtered.map(function (s, index) {
      var originalIndex = list.indexOf(s);
      var num = (index + 1) < 10 ? '0' + (index + 1) : String(index + 1);
      var hue = Number(s.hue) || 210;
      var hasUrl = /^https:\/\/www\.douyin\.com\/user\/[A-Za-z0-9_-]+(?:\?[^\s#]*)?$/.test(s.douyinUrl || '');
      var avatar = s.avatar
        ? '<img class="savatar-image" src="' + esc(s.avatar) + '" alt="' + esc(s.name) + '" loading="eager" decoding="async" onerror="this.onerror=null;this.style.display=\'none\';this.parentElement.setAttribute(\'data-fallback\',\'' + esc(s.name.charAt(0)) + '\');">'
        : esc(String(s.name || '?').charAt(0));
      var avatarClass = s.avatar ? 'savatar has-image' : 'savatar';

      var action = hasUrl
        ? '<a class="btn btn-ghost btn-sm" href="' + esc(s.douyinUrl) + '" target="_blank" rel="noopener noreferrer">' +
            '进入抖音主页 <svg style="width:13px;height:13px"><use href="#i-arrow"/></svg></a>'
        : '<span class="btn btn-ghost btn-sm is-disabled" role="link" aria-disabled="true">主页链接待补充</span>';

      return '' +
        '<article class="scard reveal in" data-streamer-idx="' + originalIndex + '" style="--s-hue:' + hue + '">' +
          '<div class="scard-bg-glow" aria-hidden="true"></div>' +
          '<span class="scard-watermark" aria-hidden="true">' + num + '</span>' +
          '<div class="scard-top">' +
            '<span class="sindex">NO.' + num + ' / ' + total + '</span>' +
            '<div class="scard-top-right">' +
              '<span class="stag"><span class="stag-dot">✦</span>' + esc(s.gameName || s.tag || '二游赛道') + '</span>' +
              '<span class="audio-equalizer" title="直播声波律动" aria-hidden="true">' +
                '<span class="a-bar"></span><span class="a-bar"></span><span class="a-bar"></span>' +
              '</span>' +
            '</div>' +
          '</div>' +
          '<div class="savatar-box">' +
            '<div class="savatar-halo" aria-hidden="true"></div>' +
            '<div class="savatar-pulse" aria-hidden="true"></div>' +
            '<div class="savatar-ring" aria-hidden="true">' +
              '<span class="savatar-spark s-sp-top" aria-hidden="true">✦</span>' +
              '<span class="savatar-spark s-sp-right" aria-hidden="true">✦</span>' +
              '<span class="savatar-spark s-sp-bottom" aria-hidden="true">✦</span>' +
              '<span class="savatar-spark s-sp-left" aria-hidden="true">✦</span>' +
            '</div>' +
            '<div class="' + avatarClass + '" aria-hidden="true">' + avatar + '</div>' +
            '<div class="savatar-badge" title="蓝桉签约主播" aria-hidden="true">✦ 签约</div>' +
          '</div>' +
          '<div class="scard-headline">' +
            '<div class="sname-block">' +
              '<h3>' + esc(s.name) + '</h3>' +
            '</div>' +
            (s.fans ? '<span class="s-fans-pill"><span class="fans-fire">🔥</span>粉丝 ' + esc(s.fans.replace(/^粉丝\s*/, '')) + '</span>' : '') +
          '</div>' +
          '<p class="sdesc">蓝桉互娱旗下主播</p>' +
          '<div class="scard-actions">' +
            '<button class="btn btn-dossier" type="button" data-open-idx="' + originalIndex + '">' +
              '<span>查阅主播档案</span>' +
              '<span class="btn-dossier-icon" aria-hidden="true">✦</span>' +
            '</button>' +
            action +
          '</div>' +
        '</article>';
    }).join('');

    bindCardInteractions();
  }

  /* ---------- 主播卡片交互 (3D悬浮视差、全息光追与档案唤醒) ---------- */
  function bindCardInteractions() {
    var cards = document.querySelectorAll('.scard');
    var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    cards.forEach(function (card) {
      // 1. 点击唤醒档案模态窗 (排除直接点击抖音主页按钮)
      card.addEventListener('click', function (e) {
        if (e.target.closest('.btn-ghost') || e.target.closest('a')) return;
        var idx = Number(card.getAttribute('data-streamer-idx'));
        if (!isNaN(idx) && list[idx]) {
          openTalentModal(list[idx]);
        }
      });

      // 2. 3D 鼠标视差倾斜与全息高光扫光 (仅在支持细精度鼠标的设备生效)
      if (isFinePointer && !prefersReducedMotion()) {
        card.addEventListener('mousemove', function (e) {
          var rect = card.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var centerX = rect.width / 2;
          var centerY = rect.height / 2;
          var rotateX = ((y - centerY) / centerY) * -6; // 最大 -6deg
          var rotateY = ((x - centerX) / centerX) * 6;  // 最大 6deg
          var px = Math.round((x / rect.width) * 100);
          var py = Math.round((y / rect.height) * 100);

          card.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-5px)';
          card.style.setProperty('--mx', px + '%');
          card.style.setProperty('--my', py + '%');
        });

        card.addEventListener('mouseleave', function () {
          card.style.transform = '';
          card.style.setProperty('--mx', '50%');
          card.style.setProperty('--my', '50%');
        });
      }
    });

    // 档案按钮独立绑定
    document.querySelectorAll('.btn-dossier, .btn-dossier-link').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = Number(btn.getAttribute('data-open-idx'));
        if (!isNaN(idx) && list[idx]) {
          openTalentModal(list[idx]);
        }
      });
    });
  }

  /* ---------- 主播赛道切换 Tab & 专属光环境联动 (Feature 7) ---------- */
  function bindTrackFilters() {
    var tabs = document.querySelectorAll('.s-filter-btn');
    var indicator = document.getElementById('tabIndicatorText');
    if (!tabs.length) return;

    var trackLabels = {
      all: '当前展示：全部签约主播矩阵（11位在约二游主播）',
      mingchao: '✦ 当前赛道：库洛游戏《鸣潮》专区 · 6位在约高能主播 ✦',
      bengtie: '✦ 当前赛道：米哈游《崩坏：星穹铁道》专区 · 2位在约高能主播 ✦',
      juequling: '✦ 当前赛道：米哈游《绝区零》专区 · 2位在约高能主播 ✦',
      yihuan: '✦ 当前赛道：完美世界《异环》专区 · 1位在约高能主播 ✦'
    };

    // 初始化赛道光环境
    document.documentElement.setAttribute('data-active-track', currentTrack || 'all');
    if (indicator && trackLabels[currentTrack]) {
      indicator.textContent = trackLabels[currentTrack];
    }

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var track = btn.getAttribute('data-filter') || 'all';
        if (track === currentTrack) return;
        currentTrack = track;

        // 全局动态联动赛道光环境属性
        document.documentElement.setAttribute('data-active-track', currentTrack);

        // 动态更新赛道指示条
        if (indicator && trackLabels[currentTrack]) {
          indicator.textContent = trackLabels[currentTrack];
        }

        tabs.forEach(function (t) {
          var active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        renderStreamers(currentTrack);
      });
    });
  }

  /* ---------- 主播豪华档案模态窗 ---------- */
  function openTalentModal(streamer) {
    var modal = $('#talentModal');
    var body = $('#talentModalBody');
    if (!modal || !body || !streamer) return;

    var hue = Number(streamer.hue) || 210;
    var hasUrl = /^https:\/\/www\.douyin\.com\/user\/[A-Za-z0-9_-]+(?:\?[^\s#]*)?$/.test(streamer.douyinUrl || '');
    var avatar = streamer.avatar
      ? '<img class="modal-avatar-img" src="' + esc(streamer.avatar) + '" alt="' + esc(streamer.name) + '" loading="eager" decoding="async" onerror="this.onerror=null;this.style.display=\'none\';this.parentElement.setAttribute(\'data-fallback\',\'' + esc(streamer.name.charAt(0)) + '\');">'
      : esc(String(streamer.name || '?').charAt(0));

    var actionBtn = hasUrl
      ? '<a class="btn btn-primary btn-modal-jump" href="' + esc(streamer.douyinUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '直达官方抖音主页 <svg style="width:13px;height:13px"><use href="#i-arrow"/></svg></a>'
      : '<span class="btn btn-ghost btn-modal-jump is-disabled" role="link" aria-disabled="true">主页链接待补充</span>';

    var copyBtn = hasUrl
      ? '<button class="btn btn-ghost btn-copy-link" type="button" data-url="' + esc(streamer.douyinUrl) + '">复制抖音链接</button>'
      : '';

    body.innerHTML = '' +
      '<div class="modal-top-glow" style="--m-hue:' + hue + '"></div>' +
      '<div class="modal-profile-header">' +
        '<div class="modal-avatar-box" style="--m-hue:' + hue + '">' +
          '<div class="modal-avatar-ring"></div>' +
          '<div class="modal-avatar-halo"></div>' +
          '<div class="modal-avatar-inner">' + avatar + '</div>' +
          '<span class="modal-avatar-vip">✦ 签约艺人</span>' +
        '</div>' +
        '<div class="modal-profile-title">' +
          '<div class="modal-name-row">' +
            '<h3>' + esc(streamer.name) + '</h3>' +
            (streamer.fans ? '<span class="s-fans-pill"><span class="fans-fire">🔥</span>粉丝 ' + esc(streamer.fans.replace(/^粉丝\s*/, '')) + '</span>' : '') +
          '</div>' +
          '<div class="modal-badges-row">' +
            '<span class="m-badge-game">✦ 《' + esc(streamer.gameName || '二游') + '》赛道签约主播</span>' +
          '</div>' +
          '<p class="modal-corp-tag">✔ 陕西省蓝桉互娱文化传媒有限公司 · 独家签约主播</p>' +
        '</div>' +
      '</div>' +
      '<div class="modal-footer-actions">' +
        actionBtn +
        copyBtn +
        '<button class="btn btn-ghost btn-modal-close-foot" type="button">关闭档案</button>' +
      '</div>';

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    var copyEl = body.querySelector('.btn-copy-link');
    if (copyEl) {
      copyEl.addEventListener('click', function () {
        var url = copyEl.getAttribute('data-url');
        if (!url) return;
        copyText(url).then(function (ok) {
          if (ok) {
            showToast('已复制主播抖音主页链接');
          } else {
            prompt('主播主页链接：', url);
          }
        });
      });
    }

    var footCloseBtn = body.querySelector('.btn-modal-close-foot');
    if (footCloseBtn) {
      footCloseBtn.addEventListener('click', closeTalentModal);
    }
  }

  function closeTalentModal() {
    var modal = $('#talentModal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function bindModalEvents() {
    var modal = $('#talentModal');
    var closeBtn = $('#talentModalClose');
    if (!modal) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeTalentModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeTalentModal();
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeTalentModal();
      }
    });
  }

  /* ---------- 创意 8：连续点击 Logo 触发“欧气金光”抽卡彩蛋 (Feature 8) ---------- */
  function triggerGachaEasterEgg() {
    var modal = $('#gachaModal');
    var seedEl = $('#gachaSeedCode');
    if (!modal) return;

    if (seedEl) {
      var randomCode = 'SSR-' + Math.floor(1000 + Math.random() * 9000) + '-LUCK';
      seedEl.textContent = randomCode;
    }

    modal.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    showToast('✦ 触发隐藏彩蛋：恭喜获得 SSR 蓝桉欧气见证勋章！');
  }

  function closeGachaEasterEgg() {
    var modal = $('#gachaModal');
    if (!modal) return;
    modal.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  function bindLogoEasterEgg() {
    var logoTriggers = document.querySelectorAll('.nav-brand, .brand-monograph, .brand-crest');
    var clickCount = 0;
    var clickTimer = null;

    logoTriggers.forEach(function (trigger) {
      trigger.style.cursor = 'pointer';
      trigger.setAttribute('title', '连续点击探索隐藏彩蛋');
      trigger.addEventListener('click', function () {
        clickCount++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(function () {
          clickCount = 0;
        }, 1200);

        if (clickCount >= 3) {
          clickCount = 0;
          clearTimeout(clickTimer);
          triggerGachaEasterEgg();
        }
      });
    });

    var modal = $('#gachaModal');
    var closeBtn = $('#gachaModalClose');
    var claimBtn = $('#gachaClaimBtn');

    if (closeBtn) closeBtn.addEventListener('click', closeGachaEasterEgg);
    if (claimBtn) {
      claimBtn.addEventListener('click', function () {
        closeGachaEasterEgg();
        showToast('✦ 欧气已注入！祝每一次十连都出金，开播一路向阳！');
      });
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeGachaEasterEgg();
      });
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-active')) {
        closeGachaEasterEgg();
      }
    });
  }

  /* ---------- 游戏孵化方向渲染 (三大核心赛道 + P1蜂巢矩阵 + 反向联动) ---------- */
  function renderGameTracks() {
    var coreGrid = $('#coreTracksGrid');
    var honeyWrapper = $('#honeycombWrapper');
    var coreTracks = window.CORE_GAME_TRACKS || [];
    var honeyGames = window.HONEYCOMB_GAMES || [];

    // 1. 渲染三大核心孵化方向卡片 (鸣潮、崩铁、绝区零)
    if (coreGrid && coreTracks.length) {
      coreGrid.innerHTML = coreTracks.map(function (t, i) {
        var hPills = (t.highlights || []).map(function (h) {
          return '<span class="track-hpill"><span class="hpill-dot">✦</span>' + esc(h) + '</span>';
        }).join('');

        return '' +
          '<article class="track-card reveal in" style="--track-accent:' + esc(t.accent) + '" data-track-id="' + esc(t.id) + '">' +
            '<div class="track-card-top">' +
              '<span class="track-badge-pill">' + esc(t.badge) + '</span>' +
              '<span class="track-publisher">' + esc(t.publisher) + '</span>' +
            '</div>' +
            '<div class="track-main-info">' +
              '<div class="track-avatar-wrap" aria-hidden="true">' +
                '<img class="track-avatar-img" src="' + esc(t.icon) + '" alt="' + esc(t.title) + '">' +
              '</div>' +
              '<div class="track-title-block">' +
                '<div class="track-titles">' +
                  '<h3 class="track-title">' + esc(t.title) + '</h3>' +
                  '<span class="track-en">' + esc(t.enTitle) + '</span>' +
                '</div>' +
                '<span class="track-genre-tag">' + esc(t.genre) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="track-highlights-list">' + hPills + '</div>' +
            '<div class="track-strategy-box">' +
              '<span class="strategy-label">逐场复盘辅导侧重</span>' +
              '<p class="strategy-text">' + esc(t.strategy) + '</p>' +
            '</div>' +
            '<div class="track-action-strip">' +
              '<button class="btn-track-jump" type="button" data-filter-jump="' + esc(t.id) + '">' +
                '查看《' + esc(t.title) + '》旗下主播 ↓' +
              '</button>' +
            '</div>' +
          '</article>';
      }).join('');
    }

    // 2. 渲染三大核心方向蜂巢矩阵 (致敬P1展陈，严格仅呈现三大核心重点方向)
    if (honeyWrapper && honeyGames.length) {
      function findGame(id) {
        for (var k = 0; k < honeyGames.length; k++) {
          if (honeyGames[k].id === id) return honeyGames[k];
        }
        return null;
      }

      function renderHexCell(g) {
        if (!g) return '';
        return '' +
          '<div class="hex-item" data-game-id="' + esc(g.id) + '">' +
            '<div class="hex-cell is-core" style="--hex-accent:' + esc(g.accent || '#D97757') + '">' +
              '<div class="hex-content">' +
                '<img class="hex-icon" src="' + esc(g.icon) + '" alt="' + esc(g.title) + '">' +
                '<span class="hex-name">' + esc(g.title) + '</span>' +
                '<span class="hex-tag">' + esc(g.tag || '核心重点') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>';
      }

      var centerHexHtml = '' +
        '<div class="hex-item hex-center-item">' +
          '<div class="hex-cell is-center">' +
            '<div class="hex-center-inner">' +
              '<img class="hex-center-graphic" src="assets/games/lananhuyu_center.svg" alt="游戏孵化方向">' +
            '</div>' +
          '</div>' +
        '</div>';

      var gMingchao = findGame('mingchao');
      var gBengtie = findGame('bengtie');
      var gJuequling = findGame('juequling');
      var gYihuan = findGame('yihuan');

      var topRowHtml = renderHexCell(gMingchao) + (gYihuan ? renderHexCell(gYihuan) : '');
      var midRowHtml = renderHexCell(gBengtie) + centerHexHtml + renderHexCell(gJuequling);

      honeyWrapper.innerHTML = '' +
        '<div class="honeycomb-container reveal in">' +
          '<div class="honeycomb-row honey-row-top">' + topRowHtml + '</div>' +
          '<div class="honeycomb-row honey-row-mid">' + midRowHtml + '</div>' +
        '</div>';
    }

    // 绑定赛道跳转联动
    document.querySelectorAll('[data-filter-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var trackId = btn.getAttribute('data-filter-jump');
        var streamersSec = $('#streamers');
        if (streamersSec) {
          var targetTab = $('[data-filter="' + trackId + '"]');
          if (targetTab) {
            targetTab.click();
          }
          var nav = $('.nav');
          var navH = nav ? nav.offsetHeight : 80;
          var top = streamersSec.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - navH - 10;
          window.scrollTo({
            top: top,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
          });
        }
      });
    });

    document.querySelectorAll('.hex-item[data-game-id]').forEach(function (hex) {
      hex.addEventListener('click', function () {
        var gameId = hex.getAttribute('data-game-id');
        var targetCard = document.querySelector('.track-card[data-track-id="' + gameId + '"]');
        var nav = $('.nav');
        var navH = nav ? nav.offsetHeight : 70;
        if (targetCard) {
          var top = targetCard.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - navH - 12;
          window.scrollTo({
            top: top,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
          });
          targetCard.classList.add('is-highlighted');
          setTimeout(function () {
            targetCard.classList.remove('is-highlighted');
          }, 1400);
        } else {
          var streamersSec = $('#streamers');
          var targetTab = $('[data-filter="' + gameId + '"]');
          if (targetTab) targetTab.click();
          if (streamersSec) {
            var sTop = streamersSec.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - navH - 10;
            window.scrollTo({
              top: sTop,
              behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
          }
        }
      });
    });

    var centerHex = document.querySelector('.hex-center-item');
    if (centerHex) {
      centerHex.addEventListener('click', function () {
        var grid = $('#coreTracksGrid');
        if (grid) {
          var nav = $('.nav');
          var navH = nav ? nav.offsetHeight : 70;
          var top = grid.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - navH - 12;
          window.scrollTo({
            top: top,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
          });
        }
      });
    }
  }

  /* ---------- 页脚信息 ---------- */
  function renderFooter() {
    var c = $('#footCompany'), i = $('#footIcp');
    if (c) c.textContent = cfg.company || '陕西省蓝桉互娱文化传媒有限公司';
    if (i) {
      i.textContent = cfg.icp || '';
      i.hidden = !cfg.icp;
    }
  }

  /* ---------- 联系运营 / 复制微信号 ---------- */
  function bindWechat() {
    var btn = $('#wechatBtn');
    if (!btn) return;
    var id = cfg.wechat || '';

    if (!id) {
      btn.textContent = '联系方式待补充';
      btn.setAttribute('aria-disabled', 'true');
      btn.classList.add('is-disabled');
      return;
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      copyText(id).then(function (ok) {
        if (ok) {
          showToast('微信号已成功复制：' + id);
        } else {
          prompt('微信号：', id);
        }
      });
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) { return false; }
  }

  /* ---------- 手机端吸底 CTA ---------- */
  function bindSticky() {
    var el = $('#stickyCta');
    var join = $('#join');
    if (!el) return;

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      var past = y > 380;
      var joinTop = join ? join.getBoundingClientRect().top : Infinity;
      var atJoin = joinTop < window.innerHeight * 0.75;
      el.classList.toggle('show', past && !atJoin);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 数字跳动微动效 (Count-Up) ---------- */
  function playCountUp() {
    var counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    counters.forEach(function (counter) {
      var target = Number(counter.getAttribute('data-target')) || 0;
      if (counter.dataset.counted || prefersReducedMotion()) {
        counter.textContent = String(target);
        return;
      }
      counter.dataset.counted = 'true';
      var duration = 1200;
      var start = 0;
      var startTime = null;

      function step(now) {
        if (!startTime) startTime = now;
        var progress = Math.min((now - startTime) / duration, 1);
        var ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        var current = Math.round(start + (target - start) * ease);
        counter.textContent = String(current);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = String(target);
        }
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- 滚动入场效果独立控制 ---------- */
  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function playEntry(el, index) {
    if (!el || prefersReducedMotion() || typeof el.animate !== 'function') return;

    var isBrand = el.classList.contains('hero-brand');
    var isCard = el.classList.contains('scard') || el.classList.contains('acard') || el.classList.contains('track-card');
    var keyframes = isBrand
      ? [
          { opacity: 0, transform: 'translate3d(0, 16px, 0) scale(.97)', filter: 'blur(4px)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0)' }
        ]
      : [
          { opacity: 0, transform: 'translate3d(0, ' + (isCard ? 18 : 14) + 'px, 0) scale(' + (isCard ? '.985' : '1') + ')', filter: 'blur(3px)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0)' }
        ];

    el.animate(keyframes, {
      duration: isBrand ? 720 : 580,
      delay: (index % 3) * 60,
      easing: 'cubic-bezier(.16, 1, .3, 1)',
      fill: 'none'
    });
  }

  function bindReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      playCountUp();
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        playEntry(en.target, Number(en.target.getAttribute('data-motion-index')) || 0);
        if (en.target.querySelector('.count-up') || en.target.classList.contains('hero-stats-band')) {
          playCountUp();
        }
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    items.forEach(function (el, i) {
      el.setAttribute('data-motion-index', String(i));
      io.observe(el);
    });

    // 默认触发首屏数字计数
    setTimeout(playCountUp, 300);
  }

  /* ---------- 导航锚点平滑跳转 (跨设备防阻断) ---------- */
  function bindNavLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;
        var target = $(href);
        if (target) {
          e.preventDefault();
          var nav = $('.nav');
          var navH = nav ? nav.offsetHeight : 80;
          var rect = target.getBoundingClientRect();
          var top = rect.top + (window.pageYOffset || document.documentElement.scrollTop) - navH - 12;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
          });
          if (history.pushState) {
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  /* ---------- 启动初始化 ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    bindThemeToggle();
    renderStreamers();
    bindTrackFilters();
    bindModalEvents();
    renderGameTracks();
    renderFooter();
    bindWechat();
    bindSticky();
    bindReveal();
    bindNavLinks();
    bindLogoEasterEgg();
  });
})();
