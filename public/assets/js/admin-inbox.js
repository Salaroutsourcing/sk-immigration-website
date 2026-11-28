/**
 * SK Admin inbox — secure leads / inquiries desk.
 */
(function () {
  const STATUSES = ['new', 'contacted', 'in_progress', 'won', 'lost', 'archived'];
  let snapshot = { leads: [] };
  let activeId = null;
  let serviceFilter = 'status:new';

  function pathwayLabel(data) {
    const p = data && data.pathway;
    if (p === 'study') return 'Study';
    if (p === 'visit') return 'Visit';
    if (p === 'business') return 'Business';
    if (p === 'attestation') return 'Documents';
    return '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('adminRoot');
    if (!root || !window.AdminShell) return;
    document.body.dataset.adminPage = root.dataset.adminPage || 'leads';

    AdminShell.mountShell({
      title: 'Inquiry inbox',
      subtitle: 'New eligibility checks and website enquiries — contact within 2 working days.',
      async render({ content, actions, esc, statusBadge, whatsappLink, typeLabel, SERVICES, filterLeads }) {
        actions.innerHTML = `
          <button type="button" class="adm-btn adm-btn-navy adm-btn-sm" id="exportBtn">Export JSON</button>
          <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" id="refreshBtn">Refresh</button>
        `;

        const chipHtml = [
          `<button type="button" class="adm-chip ${serviceFilter === 'status:new' ? 'active' : ''}" data-chip="status:new">New only</button>`,
          `<button type="button" class="adm-chip ${serviceFilter === '' ? 'active' : ''}" data-chip="">All</button>`,
          `<button type="button" class="adm-chip" data-chip="eligibility">Eligibility Start</button>`,
          `<button type="button" class="adm-chip" data-chip="group:study">Study</button>`,
          `<button type="button" class="adm-chip" data-chip="group:consult">Visit / Contact</button>`,
          `<button type="button" class="adm-chip" data-chip="group:business">Business</button>`,
          `<button type="button" class="adm-chip" data-chip="group:docs">Documents</button>`,
        ].join('');

        content.innerHTML = `
          <div class="adm-stats" id="stats"></div>
          <div class="adm-chip-row" id="serviceChips">${chipHtml}</div>
          <div class="adm-panel">
            <div class="adm-toolbar">
              <h2>Inbox</h2>
              <input class="adm-input" id="search" placeholder="Search name, phone, email…" style="max-width:240px" />
              <select class="adm-select" id="statusFilter" style="max-width:170px">
                <option value="">All statuses</option>
                ${STATUSES.map((s) => `<option value="${s}" ${s === 'new' && serviceFilter === 'status:new' ? 'selected' : ''}>${s.replace(/_/g, ' ')}</option>`).join('')}
              </select>
            </div>
            <div class="adm-table-wrap">
              <table class="adm-table">
                <thead>
                  <tr>
                    <th>When</th><th>Type</th><th>Name</th><th>Contact</th><th>Status</th>
                  </tr>
                </thead>
                <tbody id="leadsBody"></tbody>
              </table>
            </div>
          </div>

          <div class="adm-drawer-backdrop" id="drawerBg"></div>
          <aside class="adm-drawer" id="drawer" aria-hidden="true">
            <div class="adm-drawer-head">
              <div>
                <h2 id="drawerTitle">Lead</h2>
                <div id="drawerSub" class="muted"></div>
              </div>
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" id="closeDrawer">Close</button>
            </div>
            <div class="adm-drawer-body" id="drawerBody"></div>
          </aside>
        `;

        async function refresh() {
          const result = await SalarAPI.fetchLeads({ limit: 500 });
          if (!result.ok) {
            document.getElementById('leadsBody').innerHTML =
              `<tr><td colspan="5" class="adm-empty">Could not load leads (${esc(result.error)}).${
                result.error === 'auth_not_configured' || result.error === 'api_unavailable'
                  ? ' Set Worker secrets ADMIN_PASSWORD_HASH + SESSION_SECRET.'
                  : ''
              }</td></tr>`;
            if (result.error === 'unauthorized') location.reload();
            return;
          }
          snapshot = result;
          renderStats();
          renderTable();
          if (activeId) openLead(activeId);
        }

        function renderStats() {
          const leads = snapshot.leads || [];
          const byStatus = (s) => leads.filter((l) => (l.status || 'new') === s).length;
          const eligibility = leads.filter((l) => l.type === 'eligibility').length;
          document.getElementById('stats').innerHTML = [
            ['New', byStatus('new')],
            ['Eligibility', eligibility],
            ['Contacted', byStatus('contacted')],
            ['In progress', byStatus('in_progress')],
            ['All', leads.length],
          ]
            .map(([label, n]) => `<div class="adm-stat"><strong>${n}</strong><span>${label}</span></div>`)
            .join('');
        }

        function filtered() {
          let rows = snapshot.leads || [];
          const statusSelect = document.getElementById('statusFilter');
          const q = (document.getElementById('search').value || '').toLowerCase().trim();

          if (serviceFilter === 'status:new') {
            rows = rows.filter((l) => (l.status || 'new') === 'new');
          } else if (serviceFilter) {
            rows = filterLeads(rows, serviceFilter);
          }

          const status = statusSelect?.value || '';
          if (status && serviceFilter !== 'status:new') {
            rows = rows.filter((l) => (l.status || 'new') === status);
          } else if (status && serviceFilter === 'status:new' && status !== 'new') {
            rows = (snapshot.leads || []).filter((l) => (l.status || 'new') === status);
          }

          if (q) {
            rows = rows.filter((l) =>
              `${l.name || ''} ${l.phone || ''} ${l.email || ''} ${l.meta || ''} ${typeLabel(l.type)} ${JSON.stringify(l.data || {})}`
                .toLowerCase()
                .includes(q),
            );
          }
          return rows;
        }

        function renderTable() {
          const rows = filtered();
          document.getElementById('leadsBody').innerHTML =
            rows
              .slice(0, 200)
              .map((l) => {
                const path = pathwayLabel(l.data);
                const typeText = path ? `${typeLabel(l.type)} · ${path}` : typeLabel(l.type);
                const score = l.data && l.data.score != null ? `Score ${l.data.score}` : l.meta || '';
                return `
            <tr data-id="${esc(l.id)}" class="${(l.status || 'new') === 'new' ? 'is-new' : ''}">
              <td>${esc((l.createdAt || '').slice(0, 16).replace('T', ' '))}</td>
              <td><span class="adm-badge">${esc(typeText)}</span></td>
              <td>${esc(l.name || '—')}<div class="muted">${esc(score)}</div></td>
              <td>${esc(l.phone || '—')}<div class="muted">${esc(l.email || '')}</div></td>
              <td>${statusBadge(l.status)}</td>
            </tr>`;
              })
              .join('') ||
            `<tr><td colspan="5" class="adm-empty">No inquiries match this filter.</td></tr>`;

          document.querySelectorAll('#leadsBody tr[data-id]').forEach((tr) => {
            tr.addEventListener('click', () => openLead(tr.dataset.id));
          });
        }

        function closeDrawer() {
          activeId = null;
          document.getElementById('drawer')?.classList.remove('open');
          document.getElementById('drawerBg')?.classList.remove('open');
          document.getElementById('drawer')?.setAttribute('aria-hidden', 'true');
        }

        async function openLead(id) {
          activeId = id;
          const drawer = document.getElementById('drawer');
          const body = document.getElementById('drawerBody');
          document.getElementById('drawerBg')?.classList.add('open');
          drawer?.classList.add('open');
          drawer?.setAttribute('aria-hidden', 'false');
          body.innerHTML = `<p class="adm-msg">Loading…</p>`;

          const result = await SalarAPI.fetchLead(id);
          if (!result.ok || !result.lead) {
            body.innerHTML = `<p class="adm-msg err">Could not load inquiry.</p>`;
            return;
          }

          const lead = result.lead;
          const notes = result.notes || [];
          const wa = whatsappLink(lead.phone, lead.name);
          const data = lead.data || {};
          const path = pathwayLabel(data);
          const dataEntries = Object.entries(data).filter(
            ([k, v]) => v !== '' && v != null && k !== 'sk_hp' && k !== 'answers',
          );

          document.getElementById('drawerTitle').textContent = lead.name || 'Inquiry';
          document.getElementById('drawerSub').textContent = `${typeLabel(lead.type)}${
            path ? ` · ${path}` : ''
          } · ${lead.status || 'new'}`;

          const answersBlock =
            data.answers && typeof data.answers === 'object'
              ? Object.entries(data.answers)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join('\n')
              : '';

          body.innerHTML = `
            <div class="adm-kv">
              <div><dt>Type</dt><dd>${esc(typeLabel(lead.type))}${path ? ` · ${esc(path)}` : ''}</dd></div>
              <div><dt>Phone</dt><dd>${esc(lead.phone || '—')}</dd></div>
              <div><dt>Email</dt><dd>${esc(lead.email || '—')}</dd></div>
              <div><dt>Score</dt><dd>${esc(data.score != null ? String(data.score) : '—')}</dd></div>
              <div><dt>City</dt><dd>${esc(data.city || '—')}</dd></div>
              <div><dt>When</dt><dd>${esc((lead.createdAt || '').replace('T', ' ').slice(0, 19))}</dd></div>
            </div>

            ${
              data.message
                ? `<div class="adm-field"><label class="adm-label">Candidate note</label><div class="adm-payload">${esc(data.message)}</div></div>`
                : ''
            }

            <div class="adm-field">
              <label class="adm-label" for="statusSelect">Status</label>
              <select class="adm-select" id="statusSelect">
                ${STATUSES.map(
                  (s) =>
                    `<option value="${s}" ${s === (lead.status || 'new') ? 'selected' : ''}>${s.replace(/_/g, ' ')}</option>`,
                ).join('')}
              </select>
            </div>

            <div class="adm-actions" style="margin-bottom:1rem">
              ${
                wa
                  ? `<a class="adm-btn adm-btn-gold adm-btn-sm" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>`
                  : ''
              }
              ${
                lead.phone
                  ? `<button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" id="copyPhone">Copy phone</button>`
                  : ''
              }
              ${
                lead.email
                  ? `<button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" id="copyEmail">Copy email</button>`
                  : ''
              }
              <button type="button" class="adm-btn adm-btn-navy adm-btn-sm" id="markContacted">Mark contacted</button>
            </div>

            <div class="adm-field">
              <label class="adm-label" for="noteBody">Add note</label>
              <textarea class="adm-textarea" id="noteBody" placeholder="Call outcome, next step, documents requested…"></textarea>
            </div>
            <button type="button" class="adm-btn adm-btn-navy adm-btn-sm" id="saveNote">Save note</button>
            <div class="adm-msg" id="drawerMsg"></div>

            <h3 style="margin:1.25rem 0 0.5rem;font-size:1rem;font-weight:800">Notes</h3>
            <ul class="adm-notes" id="notesList">
              ${
                notes
                  .map(
                    (n) =>
                      `<li><time>${esc((n.createdAt || '').replace('T', ' ').slice(0, 16))}</time>${esc(n.body)}</li>`,
                  )
                  .join('') || '<li class="muted">No notes yet.</li>'
              }
            </ul>

            <h3 style="margin:1.25rem 0 0.5rem;font-size:1rem;font-weight:800">Inquiry details</h3>
            <div class="adm-payload">${esc(
              dataEntries
                .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`)
                .join('\n') || '—',
            )}</div>

            ${
              answersBlock
                ? `<h3 style="margin:1.25rem 0 0.5rem;font-size:1rem;font-weight:800">Quiz answers</h3><div class="adm-payload">${esc(answersBlock)}</div>`
                : ''
            }
          `;

          document.getElementById('statusSelect')?.addEventListener('change', async (e) => {
            const msg = document.getElementById('drawerMsg');
            msg.className = 'adm-msg';
            msg.textContent = 'Updating…';
            const res = await SalarAPI.updateLeadStatus(id, e.target.value);
            if (!res.ok) {
              msg.className = 'adm-msg err';
              msg.textContent = 'Could not update status.';
              return;
            }
            msg.className = 'adm-msg ok';
            msg.textContent = 'Status saved.';
            await refresh();
          });

          document.getElementById('markContacted')?.addEventListener('click', async () => {
            const select = document.getElementById('statusSelect');
            if (select) select.value = 'contacted';
            const res = await SalarAPI.updateLeadStatus(id, 'contacted');
            const msg = document.getElementById('drawerMsg');
            if (!res.ok) {
              msg.className = 'adm-msg err';
              msg.textContent = 'Could not update status.';
              return;
            }
            msg.className = 'adm-msg ok';
            msg.textContent = 'Marked contacted.';
            await refresh();
            await openLead(id);
          });

          document.getElementById('saveNote')?.addEventListener('click', async () => {
            const text = document.getElementById('noteBody').value.trim();
            const msg = document.getElementById('drawerMsg');
            if (!text) {
              msg.className = 'adm-msg err';
              msg.textContent = 'Write a note first.';
              return;
            }
            msg.className = 'adm-msg';
            msg.textContent = 'Saving…';
            const res = await SalarAPI.addLeadNote(id, text);
            if (!res.ok) {
              msg.className = 'adm-msg err';
              msg.textContent = 'Could not save note.';
              return;
            }
            await openLead(id);
            await refresh();
          });

          document.getElementById('copyPhone')?.addEventListener('click', () => {
            navigator.clipboard?.writeText(lead.phone || '');
          });
          document.getElementById('copyEmail')?.addEventListener('click', () => {
            navigator.clipboard?.writeText(lead.email || '');
          });
        }

        document.getElementById('serviceChips')?.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-chip]');
          if (!btn) return;
          serviceFilter = btn.dataset.chip || '';
          document.querySelectorAll('#serviceChips .adm-chip').forEach((c) => c.classList.remove('active'));
          btn.classList.add('active');
          const statusSelect = document.getElementById('statusFilter');
          if (serviceFilter === 'status:new' && statusSelect) statusSelect.value = 'new';
          renderTable();
        });

        document.getElementById('refreshBtn')?.addEventListener('click', refresh);
        document.getElementById('exportBtn')?.addEventListener('click', () => {
          SalarAPI.exportJSON('sk-inquiries-export.json', snapshot);
        });
        document.getElementById('statusFilter')?.addEventListener('change', () => {
          if (serviceFilter === 'status:new') {
            serviceFilter = '';
            document.querySelectorAll('#serviceChips .adm-chip').forEach((c) => {
              c.classList.toggle('active', (c.dataset.chip || '') === '');
            });
          }
          renderTable();
        });
        document.getElementById('search')?.addEventListener('input', renderTable);
        document.getElementById('closeDrawer')?.addEventListener('click', closeDrawer);
        document.getElementById('drawerBg')?.addEventListener('click', closeDrawer);

        await refresh();
      },
    });
  });
})();
