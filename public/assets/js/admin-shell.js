/**
 * Shared admin shell — password gate + inbox chrome.
 * Auth: HttpOnly sk_admin cookie via /api/admin/* (ADMIN_PASSWORD_HASH + SESSION_SECRET).
 */
(function () {
  const PAGE = document.body?.dataset?.adminPage || 'leads';

  const SERVICES = [
    {
      id: 'eligibility',
      name: 'Eligibility Start',
      blurb: 'Pathway readiness checks from /start/ with score + inquiry.',
      types: ['eligibility'],
      href: '/start/',
      filter: 'eligibility',
    },
    {
      id: 'study',
      name: 'Study Visa',
      blurb: 'Study pathway and student forms.',
      types: ['student', 'eligibility'],
      href: '/start/study/',
      filter: 'group:study',
    },
    {
      id: 'visit',
      name: 'Visit / Contact',
      blurb: 'Visit checks, contact and booking enquiries.',
      types: ['contact', 'booking', 'lead'],
      href: '/start/visit/',
      filter: 'group:consult',
    },
    {
      id: 'business',
      name: 'Business Visa',
      blurb: 'Business pathway inquiries and related contact forms.',
      types: ['contact', 'eligibility'],
      href: '/start/business/',
      filter: 'group:business',
    },
    {
      id: 'docs',
      name: 'Document Attestation',
      blurb: 'Attestation readiness and document checklist leads.',
      types: ['attestation', 'checklist'],
      href: '/start/attestation/',
      filter: 'group:docs',
    },
  ];

  const TYPE_LABELS = {
    contact: 'Consult / Contact',
    booking: 'Booking',
    lead: 'General lead',
    student: 'Study visa',
    eligibility: 'Eligibility inquiry',
    visa_appointment: 'Visa appointment',
    saudi: 'Saudi visa',
    attestation: 'Attestation',
    checklist: 'Doc checklist',
    cv: 'CV builder',
    job_application: 'Job application',
    employer: 'Employer registration',
    workforce: 'Workforce request',
    quotation: 'Quotation request',
  };

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]),
    );
  }

  function typeLabel(type) {
    return TYPE_LABELS[type] || type || 'Lead';
  }

  function statusBadge(status) {
    const s = status || 'new';
    return `<span class="adm-badge adm-badge-${esc(s)}">${esc(String(s).replace(/_/g, ' '))}</span>`;
  }

  function whatsappLink(phone, name) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return null;
    const text = encodeURIComponent(
      `Hi ${name || ''}, this is SK Immigration Services following up on your enquiry.`,
    );
    return `https://wa.me/${digits}?text=${text}`;
  }

  function countByTypes(leads, types) {
    const set = new Set(types);
    return (leads || []).filter((l) => set.has(l.type)).length;
  }

  function filterLeads(leads, filter) {
    const list = leads || [];
    if (!filter) return list;
    if (filter === 'group:study') {
      return list.filter(
        (l) =>
          ['student', 'eligibility'].includes(l.type) &&
          (!l.data?.pathway || l.data.pathway === 'study' || l.type === 'student'),
      );
    }
    if (filter === 'group:consult') {
      return list.filter(
        (l) =>
          ['contact', 'booking', 'lead'].includes(l.type) ||
          (l.type === 'eligibility' && l.data?.pathway === 'visit'),
      );
    }
    if (filter === 'group:business') {
      return list.filter(
        (l) =>
          (l.type === 'eligibility' && l.data?.pathway === 'business') ||
          (l.type === 'contact' && /business/i.test(JSON.stringify(l.data || {}))),
      );
    }
    if (filter === 'group:docs') {
      return list.filter(
        (l) =>
          ['attestation', 'checklist'].includes(l.type) ||
          (l.type === 'eligibility' && l.data?.pathway === 'attestation'),
      );
    }
    if (filter === 'group:employers') {
      return list.filter((l) => ['employer', 'quotation', 'workforce'].includes(l.type));
    }
    return list.filter((l) => l.type === filter);
  }

  function shellHtml() {
    return `
      <aside class="adm-side">
        <div class="brand"><span class="adm-mark">SK</span><span>Admin</span></div>
        <nav class="adm-nav">
          <a href="/admin/" data-nav="leads">Inquiry inbox</a>
          <a href="/studio/" target="_blank" rel="noopener">Content studio ↗</a>
        </nav>
        <div class="adm-side-foot">
          <a href="/start/" target="_blank" rel="noopener">Eligibility Start ↗</a>
          <a href="/" target="_blank" rel="noopener">Website ↗</a>
          <a href="#" id="logoutBtn">Log out</a>
        </div>
      </aside>
      <main class="adm-main" id="admMain"></main>
    `;
  }

  function loginHtml() {
    return `
      <div class="adm-login" id="loginGate">
        <form class="adm-login-card" id="loginForm">
          <div class="brand"><span class="adm-mark">SK</span><span>Staff access</span></div>
          <h1>Secure admin inbox</h1>
          <p>Password-protected desk for new inquiries. Sessions expire after 12 hours.</p>
          <div class="adm-field">
            <label class="adm-label" for="adminPass">Admin password</label>
            <input class="adm-input" type="password" id="adminPass" required autocomplete="current-password" />
          </div>
          <button class="adm-btn adm-btn-gold adm-btn-block" type="submit">Sign in</button>
          <div class="adm-msg" id="loginMsg"></div>
          <p class="adm-login-hint">Protected by Cloudflare Worker auth · HttpOnly cookie · rate-limited login</p>
          <p style="margin-top:1rem;text-align:center"><a href="/">← Back to site</a></p>
        </form>
      </div>
    `;
  }

  async function mountShell({ title, subtitle, render }) {
    document.body.innerHTML =
      loginHtml() + `<div class="adm-shell hidden" id="adminApp">${shellHtml()}</div>`;

    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === PAGE) a.classList.add('active');
    });

    async function showApp() {
      document.getElementById('loginGate')?.classList.add('hidden');
      document.getElementById('adminApp')?.classList.remove('hidden');
      const main = document.getElementById('admMain');
      main.innerHTML = `
        <div class="adm-top">
          <div>
            <h1>${esc(title)}</h1>
            <p>${esc(subtitle || '')}</p>
          </div>
          <div class="adm-actions" id="admTopActions"></div>
        </div>
        <div id="admContent"></div>
      `;
      await render({
        content: document.getElementById('admContent'),
        actions: document.getElementById('admTopActions'),
        esc,
        statusBadge,
        whatsappLink,
        typeLabel,
        SERVICES,
        countByTypes,
        filterLeads,
      });
    }

    document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('loginMsg');
      msg.className = 'adm-msg';
      msg.textContent = 'Signing in…';
      const result = await SalarAPI.loginAdmin(document.getElementById('adminPass').value);
      if (result && result.ok) {
        await showApp();
        return;
      }
      msg.className = 'adm-msg err';
      if (result?.error === 'too_many_attempts') {
        msg.textContent = 'Too many attempts. Try again in 15 minutes.';
      } else if (result?.error === 'auth_not_configured') {
        msg.textContent = 'Admin password is not configured on the Worker yet.';
      } else if (result?.error === 'api_unavailable') {
        msg.textContent = 'Admin API unavailable here. Use the live site after deploy.';
      } else {
        msg.textContent = 'Incorrect password.';
      }
    });

    document.getElementById('logoutBtn')?.addEventListener('click', async (e) => {
      e.preventDefault();
      await SalarAPI.logoutAdmin();
      location.reload();
    });

    if (await SalarAPI.isAdminLoggedIn()) await showApp();
  }

  window.AdminShell = {
    mountShell,
    esc,
    statusBadge,
    whatsappLink,
    typeLabel,
    SERVICES,
    countByTypes,
    filterLeads,
  };
})();
