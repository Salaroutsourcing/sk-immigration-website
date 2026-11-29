import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, type StudioLead, type StudioLeadNote } from '../api';

const STATUSES = ['new', 'contacted', 'in_progress', 'won', 'lost', 'archived'] as const;

function pathwayLabel(data?: Record<string, unknown> | null) {
  const p = data?.pathway;
  if (p === 'study') return 'Study';
  if (p === 'visit') return 'Visit';
  if (p === 'business') return 'Business';
  if (p === 'attestation') return 'Documents';
  return '';
}

function typeLabel(type?: string) {
  const map: Record<string, string> = {
    eligibility: 'Eligibility inquiry',
    student: 'Study visa',
    contact: 'Contact',
    booking: 'Booking',
    attestation: 'Attestation',
    checklist: 'Checklist',
    lead: 'General lead',
  };
  return map[type || ''] || type || 'Lead';
}

function waLink(phone?: string | null, name?: string | null) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    `Hi ${name || ''}, this is SK Immigration Services following up on your enquiry.`,
  )}`;
}

export function Inquiries({ toast }: { toast: (kind: 'ok' | 'err', text: string) => void }) {
  const [leads, setLeads] = useState<StudioLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'new' | 'eligibility' | 'all'>('new');
  const [q, setQ] = useState('');
  const [active, setActive] = useState<StudioLead | null>(null);
  const [notes, setNotes] = useState<StudioLeadNote[]>([]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.leads({ limit: 500 });
      setLeads(res.leads || []);
    } catch (err) {
      toast('err', err instanceof Error ? err.message : 'Could not load inquiries');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const filtered = useMemo(() => {
    let rows = leads;
    if (filter === 'new') rows = rows.filter((l) => (l.status || 'new') === 'new');
    if (filter === 'eligibility') rows = rows.filter((l) => l.type === 'eligibility');
    const query = q.trim().toLowerCase();
    if (query) {
      rows = rows.filter((l) =>
        `${l.name} ${l.phone} ${l.email} ${l.type} ${pathwayLabel(l.data)} ${JSON.stringify(l.data || {})}`
          .toLowerCase()
          .includes(query),
      );
    }
    return rows;
  }, [leads, filter, q]);

  const counts = useMemo(() => {
    return {
      new: leads.filter((l) => (l.status || 'new') === 'new').length,
      eligibility: leads.filter((l) => l.type === 'eligibility').length,
      all: leads.length,
    };
  }, [leads]);

  async function openLead(id: string) {
    setBusy(true);
    try {
      const res = await api.lead(id);
      setActive(res.lead);
      setNotes(res.notes || []);
      setNote('');
    } catch (err) {
      toast('err', err instanceof Error ? err.message : 'Could not open inquiry');
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(status: string) {
    if (!active) return;
    setBusy(true);
    try {
      await api.updateLeadStatus(active.id, status);
      toast('ok', `Marked ${status.replace(/_/g, ' ')}`);
      await refresh();
      await openLead(active.id);
    } catch (err) {
      toast('err', err instanceof Error ? err.message : 'Status update failed');
    } finally {
      setBusy(false);
    }
  }

  async function saveNote() {
    if (!active || !note.trim()) return;
    setBusy(true);
    try {
      await api.addLeadNote(active.id, note.trim());
      setNote('');
      toast('ok', 'Note saved');
      await openLead(active.id);
    } catch (err) {
      toast('err', err instanceof Error ? err.message : 'Note failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Inquiries</h1>
          <p>Study, visit, business and document eligibility checks — contact within 2 working days.</p>
        </div>
        <div className="actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void refresh()} disabled={loading}>
            Refresh
          </button>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: '1rem' }}>
        <button type="button" className={`card stat ${filter === 'new' ? 'active-filter' : ''}`} onClick={() => setFilter('new')}>
          <strong>{counts.new}</strong>
          <span>New</span>
        </button>
        <button
          type="button"
          className={`card stat ${filter === 'eligibility' ? 'active-filter' : ''}`}
          onClick={() => setFilter('eligibility')}
        >
          <strong>{counts.eligibility}</strong>
          <span>Eligibility Start</span>
        </button>
        <button type="button" className={`card stat ${filter === 'all' ? 'active-filter' : ''}`} onClick={() => setFilter('all')}>
          <strong>{counts.all}</strong>
          <span>All leads</span>
        </button>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <input
          className="field"
          placeholder="Search name, phone, email, pathway…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ width: '100%' }}
        />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '1.25rem' }}>
            <div className="skel" />
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>Type</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ padding: '1.25rem', color: 'var(--muted)' }}>
                      No inquiries yet for this filter. When someone finishes <code>/start/</code> and submits, they appear
                      here.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, 200).map((l) => {
                    const path = pathwayLabel(l.data);
                    const score = l.data?.score != null ? `Score ${l.data.score}` : '';
                    return (
                      <tr key={l.id} onClick={() => void openLead(l.id)} style={{ cursor: 'pointer' }}>
                        <td>{(l.createdAt || '').slice(0, 16).replace('T', ' ')}</td>
                        <td>
                          {typeLabel(l.type)}
                          {path ? ` · ${path}` : ''}
                        </td>
                        <td>
                          {l.name || '—'}
                          {score ? <div style={{ color: 'var(--muted)', fontSize: '0.85em' }}>{score}</div> : null}
                        </td>
                        <td>
                          {l.phone || '—'}
                          {l.email ? <div style={{ color: 'var(--muted)', fontSize: '0.85em' }}>{l.email}</div> : null}
                        </td>
                        <td>
                          <span className={`badge ${(l.status || 'new') === 'new' ? 'draft' : 'published'}`}>
                            {(l.status || 'new').replace(/_/g, ' ')}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {active && (
        <div className="drawer-scrim" onClick={() => setActive(null)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2>{active.name || 'Inquiry'}</h2>
                <p>
                  {typeLabel(active.type)}
                  {pathwayLabel(active.data) ? ` · ${pathwayLabel(active.data)}` : ''} · {(active.status || 'new').replace(/_/g, ' ')}
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
            <div className="drawer-body">
              <div className="kv">
                <div>
                  <span>Phone</span>
                  <strong>{active.phone || '—'}</strong>
                </div>
                <div>
                  <span>Email</span>
                  <strong>{active.email || '—'}</strong>
                </div>
                <div>
                  <span>Score</span>
                  <strong>{active.data?.score != null ? String(active.data.score) : '—'}</strong>
                </div>
                <div>
                  <span>City</span>
                  <strong>{typeof active.data?.city === 'string' ? active.data.city : '—'}</strong>
                </div>
                <div>
                  <span>When</span>
                  <strong>{(active.createdAt || '').replace('T', ' ').slice(0, 19)}</strong>
                </div>
              </div>

              {typeof active.data?.message === 'string' && active.data.message ? (
                <div className="card" style={{ marginTop: '1rem' }}>
                  <strong>Candidate note</strong>
                  <p style={{ marginBottom: 0 }}>{active.data.message}</p>
                </div>
              ) : null}

              <div className="actions" style={{ marginTop: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                {waLink(active.phone, active.name) ? (
                  <a className="btn btn-primary btn-sm" href={waLink(active.phone, active.name)!} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                ) : null}
                <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => void setStatus('contacted')}>
                  Mark contacted
                </button>
                <select
                  className="field"
                  value={active.status || 'new'}
                  disabled={busy}
                  onChange={(e) => void setStatus(e.target.value)}
                  style={{ maxWidth: 180 }}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>

              <label className="label" style={{ marginTop: '1rem', display: 'block' }}>
                Add note
              </label>
              <textarea className="field" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Call outcome, next step…" />
              <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }} disabled={busy} onClick={() => void saveNote()}>
                Save note
              </button>

              <h3 style={{ marginTop: '1.25rem', fontSize: '1rem' }}>Notes</h3>
              <ul className="note-list">
                {notes.length === 0 ? (
                  <li style={{ color: 'var(--muted)' }}>No notes yet.</li>
                ) : (
                  notes.map((n) => (
                    <li key={n.id}>
                      <time>{(n.createdAt || '').replace('T', ' ').slice(0, 16)}</time>
                      <div>{n.body}</div>
                    </li>
                  ))
                )}
              </ul>

              <h3 style={{ marginTop: '1.25rem', fontSize: '1rem' }}>Details</h3>
              <pre className="payload">
                {Object.entries(active.data || {})
                  .filter(([k, v]) => v != null && v !== '' && k !== 'sk_hp' && k !== 'answers')
                  .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`)
                  .join('\n') || '—'}
              </pre>

              {active.data?.answers && typeof active.data.answers === 'object' ? (
                <>
                  <h3 style={{ marginTop: '1.25rem', fontSize: '1rem' }}>Quiz answers</h3>
                  <pre className="payload">
                    {Object.entries(active.data.answers as Record<string, unknown>)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join('\n')}
                  </pre>
                </>
              ) : null}
            </div>
          </aside>
        </div>
      )}

      <style>{`
        .active-filter { outline: 2px solid var(--accent, #0161ef); }
        .table-wrap { overflow: auto; }
        .data-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
        .data-table th, .data-table td { text-align: left; padding: 0.75rem 1rem; border-bottom: 1px solid var(--line, rgba(127,127,127,.2)); }
        .data-table tbody tr:hover { background: rgba(1,97,239,.06); }
        .drawer-scrim { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 40; display: flex; justify-content: flex-end; }
        .drawer { width: min(440px, 100%); background: var(--panel, #fff); height: 100%; overflow: auto; box-shadow: -8px 0 30px rgba(0,0,0,.15); }
        .drawer-head { display: flex; justify-content: space-between; gap: 1rem; padding: 1rem 1.1rem; border-bottom: 1px solid var(--line, rgba(127,127,127,.2)); }
        .drawer-head h2 { margin: 0; font-size: 1.15rem; }
        .drawer-head p { margin: 0.25rem 0 0; color: var(--muted); font-size: 0.9rem; }
        .drawer-body { padding: 1rem 1.1rem 2rem; }
        .kv { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .kv span { display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
        .note-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.65rem; }
        .note-list time { display: block; font-size: 0.75rem; color: var(--muted); }
        .payload { white-space: pre-wrap; background: rgba(127,127,127,.08); padding: 0.85rem; border-radius: 0.75rem; font-size: 0.82rem; overflow: auto; }
      `}</style>
    </>
  );
}
