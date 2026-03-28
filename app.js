// ============================================================
// HELPER FUNCTIONS
// ============================================================

function assetIcon(cls) {
  const map = { crypto: '₿', stocks: '📈', forex: '💱', options: '⚡', futures: '🛢️' };
  return map[cls] || '📊';
}

function assetLabel(cls) {
  const map = { crypto: 'Crypto', stocks: 'Aktien', forex: 'Forex', options: 'Optionen', futures: 'Futures' };
  return map[cls] || cls;
}

function tierLabel(tier) {
  const map = { free: 'Free', premium: 'Premium', vip: 'VIP', none: 'Kein Abo' };
  return map[tier] || tier;
}

function typeLabel(type) {
  const map = { signal: '🎯 Signal', analysis: '📄 Analyse', portfolio: '📊 Portfolio', update: '💬 Update' };
  return map[type] || type;
}

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'Gerade eben';
  if (diff < 3600) return `vor ${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `vor ${Math.floor(diff / 3600)}h`;
  return `vor ${Math.floor(diff / 86400)}d`;
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

// ============================================================
// ROLE TOGGLE (Subscriber / Creator)
// ============================================================
let currentRole = 'subscriber';

function toggleRole() {
  currentRole = currentRole === 'subscriber' ? 'creator' : 'subscriber';
  document.querySelectorAll('.user-role-badge').forEach(el => {
    if (currentRole === 'creator') {
      el.textContent = '⚡ Creator';
      el.classList.add('creator');
    } else {
      el.textContent = '👤 Subscriber';
      el.classList.remove('creator');
    }
  });
}

// ============================================================
// MARKET TICKER
// ============================================================
function renderTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const items = [...TICKER_DATA, ...TICKER_DATA];
  track.innerHTML = items.map(d => `
    <div class="ticker-item">
      <span class="ticker-symbol">${d.symbol}</span>
      <span class="ticker-price">${d.price}</span>
      <span class="ticker-change ${d.up ? 'up' : 'down'}">${d.change}</span>
    </div>
  `).join('');
}

// ============================================================
// TRADER CARD HTML
// ============================================================
function traderCardHTML(trader) {
  const sub = USER_SUBSCRIPTIONS.find(s => s.traderId === trader.id);
  const isSubscribed = !!sub;
  const lowestPaid = trader.tiers.find(t => t.price > 0);

  return `
    <a href="profile.html?id=${trader.id}" class="trader-card">
      <div class="trader-card-cover" style="background:${trader.coverColor}"></div>
      <div class="trader-card-body">
        <div class="trader-card-avatar-row">
          <div class="avatar-md" style="background:${trader.avatarColor}">${trader.initials}</div>
          <div class="trader-card-badges">
            ${trader.verified ? '<span class="badge badge-verified">✓ Verifiziert</span>' : ''}
            ${trader.featured ? '<span class="badge badge-featured">⭐ Featured</span>' : ''}
            ${isSubscribed ? `<span class="badge badge-sub tier-${sub.tier}">${tierLabel(sub.tier)}</span>` : ''}
          </div>
        </div>
        <div class="trader-card-name">${trader.displayName}</div>
        <div class="trader-card-username">@${trader.username}</div>
        <div class="trader-card-assets">
          ${trader.assetClasses.map(a => `<span class="asset-tag-sm">${assetIcon(a)} ${assetLabel(a)}</span>`).join('')}
        </div>
        <p class="trader-card-bio">${trader.bio.substring(0, 90)}…</p>
        <div class="trader-card-stats">
          <div class="tcs-item">
            <span class="positive">${trader.stats.winRate}%</span>
            <span>Win-Rate</span>
          </div>
          <div class="tcs-item">
            <span class="positive">+${trader.stats.avgROI}%</span>
            <span>Ø ROI</span>
          </div>
          <div class="tcs-item">
            <span>${trader.subscriberCount.toLocaleString()}</span>
            <span>Subscriber</span>
          </div>
        </div>
        <div class="trader-card-footer">
          ${isSubscribed
            ? `<span class="btn btn-ghost btn-sm">Profil ansehen →</span>`
            : `<span class="btn btn-primary btn-sm">Ab €${lowestPaid ? lowestPaid.price : 0}/Mo</span>`
          }
        </div>
      </div>
    </a>
  `;
}

// ============================================================
// POST CARD HTML
// ============================================================
function postCardHTML(post, trader, userTier) {
  const tierOrder = { none: 0, free: 1, premium: 2, vip: 3 };
  const required = tierOrder[post.tier] || 0;
  const has = tierOrder[userTier] || 0;
  const locked = has < required;

  let contentHTML = '';

  if (locked) {
    contentHTML = `
      <div class="post-locked">
        <div class="lock-icon">🔒</div>
        <div class="lock-msg">
          <strong>${tierLabel(post.tier)}-Inhalt</strong>
          <span>Abonniere ${trader.displayName} für Zugang</span>
        </div>
        <a href="profile.html?id=${trader.id}" class="btn btn-primary btn-sm">Abonnieren</a>
      </div>
    `;
  } else {
    if (post.type === 'signal' && post.signal) {
      const s = post.signal;
      const rr = s.stopLoss
        ? ((s.targetPrice - s.entryPrice) / (s.entryPrice - s.stopLoss)).toFixed(1)
        : null;
      contentHTML = `
        <div class="signal-card">
          <div class="signal-header">
            <div class="signal-asset">
              <span class="signal-dir ${s.direction}">${s.direction === 'long' ? '▲ LONG' : '▼ SHORT'}</span>
              <span class="signal-name">${s.asset}</span>
              <span class="signal-tf">${s.timeframe || ''}</span>
            </div>
            <span class="signal-status ${s.status}">${s.status === 'open' ? '🟢 Offen' : s.status === 'closed' ? '⚫ Geschlossen' : '✅ TP erreicht'}</span>
          </div>
          <div class="signal-levels">
            <div class="sl-item"><span>Entry</span><strong>$${typeof s.entryPrice === 'number' && s.entryPrice > 100 ? s.entryPrice.toLocaleString() : s.entryPrice}</strong></div>
            <div class="sl-item target"><span>Target</span><strong class="positive">$${typeof s.targetPrice === 'number' && s.targetPrice > 100 ? s.targetPrice.toLocaleString() : s.targetPrice}</strong></div>
            ${s.stopLoss ? `<div class="sl-item stop"><span>Stop-Loss</span><strong class="negative">$${typeof s.stopLoss === 'number' && s.stopLoss > 100 ? s.stopLoss.toLocaleString() : s.stopLoss}</strong></div>` : ''}
            ${rr ? `<div class="sl-item"><span>R:R</span><strong>1:${rr}</strong></div>` : ''}
          </div>
          ${post.body ? `<p class="signal-note">${post.body}</p>` : ''}
        </div>
      `;
    } else if (post.type === 'portfolio' && post.portfolio) {
      const p = post.portfolio;
      contentHTML = `
        <div class="portfolio-preview">
          <div class="pp-val">$${p.value.toLocaleString()}</div>
          <div class="pp-change ${p.change >= 0 ? 'positive' : 'negative'}">${p.change >= 0 ? '+' : ''}${p.change}% diesen Monat</div>
          ${p.positions ? `<div class="pp-pos">${p.positions} offene Positionen</div>` : ''}
        </div>
        <p class="post-body">${post.body}</p>
      `;
    } else {
      contentHTML = `<p class="post-body">${post.body}</p>`;
    }
  }

  return `
    <div class="post-card post-type-${post.type}">
      <div class="post-card-header">
        <a href="profile.html?id=${trader.id}" class="post-trader-info">
          <div class="avatar-sm" style="background:${trader.avatarColor}">${trader.initials}</div>
          <div>
            <div class="post-trader-name">${trader.displayName}</div>
            <div class="post-trader-meta">
              <span class="post-time">${timeAgo(post.createdAt)}</span>
              <span class="tier-badge tier-${post.tier}">${tierLabel(post.tier)}</span>
              <span class="type-badge type-${post.type}">${typeLabel(post.type)}</span>
            </div>
          </div>
        </a>
        ${post.title ? `<div class="post-title">${post.title}</div>` : ''}
      </div>
      <div class="post-card-content">
        ${contentHTML}
      </div>
      ${!locked ? `
      <div class="post-card-footer">
        <button class="post-action" onclick="this.classList.toggle('liked')">
          ❤️ <span>${post.likes}</span>
        </button>
        <button class="post-action">💬 <span>${post.comments}</span></button>
        <button class="post-action" onclick="showToast('📌 Gespeichert!')">🔖 Speichern</button>
      </div>` : ''}
    </div>
  `;
}

// ============================================================
// RENDER TRADER GRID (for index.html)
// ============================================================
function renderTraderGrid(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const traders = limit ? TRADERS.slice(0, limit) : TRADERS;
  container.innerHTML = traders.map(t => traderCardHTML(t)).join('');
}
