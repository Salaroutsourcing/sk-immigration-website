/**
 * Pathway Start — interactive eligibility wizard for Study / Visit / Business / Documents.
 * Guidance only. Authorities decide outcomes.
 */
(function () {
  const META = {
    study: {
      title: 'Study Visa',
      eyebrow: 'Study eligibility check',
      lead: 'Answer a few questions. See how ready your file looks — then get a clear next step.',
      accent: '#0161ef',
      hub: '/study-visa/',
      checklist: '/checklist/?type=study',
    },
    visit: {
      title: 'Visit Visa',
      eyebrow: 'Visit eligibility check',
      lead: 'Tourist or family visit — check ties, funds and purpose before you build the file.',
      accent: '#7c3aed',
      hub: '/visit-visa/',
      checklist: '/checklist/?type=visit',
    },
    business: {
      title: 'Business Visa',
      eyebrow: 'Business eligibility check',
      lead: 'Meetings, trade or company travel — see what your invitation and papers need next.',
      accent: '#6366f1',
      hub: '/business-registration/',
      checklist: '/checklist/?type=business',
    },
    attestation: {
      title: 'Document Attestation',
      eyebrow: 'Attestation readiness check',
      lead: 'Map your document type, destination and current stage — then follow the sequence.',
      accent: '#ea580c',
      hub: '/document-services/',
      checklist: '/document-services/',
    },
  };

  const QUESTIONS = {
    study: [
      {
        key: 'destination',
        title: 'Where do you want to study?',
        hint: 'Pick the region you are most serious about right now.',
        options: [
          { v: 'eu', t: 'Europe (Schengen)', s: 18 },
          { v: 'uk', t: 'United Kingdom', s: 16 },
          { v: 'settler', t: 'Canada / USA / Australia', s: 14 },
          { v: 'asia', t: 'Asia (Malaysia, UAE, etc.)', s: 18 },
          { v: 'open', t: 'Still deciding — need guidance', s: 10 },
        ],
      },
      {
        key: 'level',
        title: 'What level are you aiming for?',
        hint: 'This shapes admissions and visa paperwork.',
        options: [
          { v: 'bachelor', t: "Bachelor's degree", s: 16 },
          { v: 'master', t: "Master's degree", s: 18 },
          { v: 'phd', t: 'PhD / research', s: 16 },
          { v: 'foundation', t: 'Foundation / pathway year', s: 14 },
        ],
      },
      {
        key: 'marks',
        title: 'How do your academic marks look?',
        hint: 'Be honest — a realistic start beats a surprise later.',
        options: [
          { v: 'high', t: 'Above 80% / strong GPA', s: 20 },
          { v: 'mid', t: '65–80%', s: 16 },
          { v: 'low', t: '50–65%', s: 10 },
          { v: 'verylow', t: 'Below 50%', s: 4 },
        ],
      },
      {
        key: 'english',
        title: 'English test status today?',
        hint: 'IELTS / TOEFL / MOI — whatever you already have.',
        options: [
          { v: 'ready', t: 'IELTS 6.5+ / TOEFL ready', s: 18 },
          { v: 'mid', t: 'IELTS 5.5–6.0', s: 12 },
          { v: 'plan', t: 'Booking / preparing soon', s: 8 },
          { v: 'none', t: 'No plan yet', s: 3 },
          { v: 'moi', t: 'Want MOI / without-IELTS options', s: 10 },
        ],
      },
      {
        key: 'budget',
        title: 'Realistic year-1 budget (tuition + living)?',
        hint: 'Include living costs — embassies look at this closely.',
        options: [
          { v: 'premium', t: 'Above USD 25,000', s: 18 },
          { v: 'high', t: 'USD 15,000–25,000', s: 16 },
          { v: 'mid', t: 'USD 8,000–15,000', s: 12 },
          { v: 'low', t: 'Under USD 8,000', s: 6 },
        ],
      },
      {
        key: 'docs',
        title: 'How ready are your core documents?',
        hint: 'Degree, transcripts, passport, bank statements.',
        options: [
          { v: 'ready', t: 'Most documents are ready', s: 16 },
          { v: 'partial', t: 'Some ready, some missing', s: 10 },
          { v: 'start', t: 'Just starting the checklist', s: 5 },
        ],
      },
    ],
    visit: [
      {
        key: 'destination',
        title: 'Where do you want to visit?',
        hint: 'One primary destination keeps the file focused.',
        options: [
          { v: 'schengen', t: 'Schengen / Europe', s: 16 },
          { v: 'uk', t: 'United Kingdom', s: 14 },
          { v: 'usa', t: 'USA', s: 12 },
          { v: 'uae', t: 'Dubai / UAE', s: 18 },
          { v: 'other', t: 'Another destination', s: 12 },
        ],
      },
      {
        key: 'purpose',
        title: 'What is the main purpose?',
        hint: 'Purpose must match your invitation and itinerary.',
        options: [
          { v: 'tourism', t: 'Tourism / holiday', s: 14 },
          { v: 'family', t: 'Family visit', s: 16 },
          { v: 'event', t: 'Event / wedding / medical', s: 12 },
          { v: 'unsure', t: 'Still clarifying purpose', s: 6 },
        ],
      },
      {
        key: 'history',
        title: 'Previous travel / visa history?',
        hint: 'Prior travel can strengthen credibility — refusals need honesty.',
        options: [
          { v: 'strong', t: 'Schengen / UK / USA stamps before', s: 18 },
          { v: 'gulf', t: 'Gulf / Asia travel only', s: 12 },
          { v: 'none', t: 'First international visa', s: 8 },
          { v: 'refusal', t: 'Previous refusal (will disclose)', s: 6 },
        ],
      },
      {
        key: 'funds',
        title: 'Can you show travel funds clearly?',
        hint: 'Bank statements, sponsors, or host support.',
        options: [
          { v: 'strong', t: 'Yes — clear personal funds', s: 18 },
          { v: 'sponsor', t: 'Sponsor / host will support', s: 14 },
          { v: 'partial', t: 'Partial — need structuring', s: 8 },
          { v: 'weak', t: 'Not ready yet', s: 3 },
        ],
      },
      {
        key: 'ties',
        title: 'Ties to home that show you will return?',
        hint: 'Job, business, family, property, ongoing studies.',
        options: [
          { v: 'strong', t: 'Strong ties (job / business / family)', s: 18 },
          { v: 'mid', t: 'Some ties — can document', s: 12 },
          { v: 'weak', t: 'Weak / unclear ties', s: 4 },
        ],
      },
      {
        key: 'timeline',
        title: 'When do you want to travel?',
        hint: 'Rush files often miss evidence quality.',
        options: [
          { v: 'flexible', t: '3+ months — flexible', s: 14 },
          { v: 'soon', t: '4–12 weeks', s: 10 },
          { v: 'urgent', t: 'Under 4 weeks', s: 5 },
        ],
      },
    ],
    business: [
      {
        key: 'destination',
        title: 'Business destination?',
        hint: 'Pick where meetings or company activity will happen.',
        options: [
          { v: 'eu', t: 'Europe / Schengen', s: 16 },
          { v: 'uk', t: 'United Kingdom', s: 14 },
          { v: 'usa', t: 'USA / Canada', s: 12 },
          { v: 'gulf', t: 'Gulf / UAE', s: 16 },
          { v: 'other', t: 'Other market', s: 12 },
        ],
      },
      {
        key: 'purpose',
        title: 'Business purpose?',
        hint: 'Keep it specific — meetings, trade, conference, setup.',
        options: [
          { v: 'meetings', t: 'Client / partner meetings', s: 16 },
          { v: 'conference', t: 'Conference / trade fair', s: 14 },
          { v: 'setup', t: 'Company setup / documentation', s: 12 },
          { v: 'explore', t: 'Market exploration', s: 8 },
        ],
      },
      {
        key: 'invite',
        title: 'Invitation / agenda status?',
        hint: 'Hosts and agendas make purpose credible.',
        options: [
          { v: 'ready', t: 'Invitation letter ready', s: 18 },
          { v: 'pending', t: 'Host confirmed — letter pending', s: 12 },
          { v: 'none', t: 'No invitation yet', s: 4 },
        ],
      },
      {
        key: 'company',
        title: 'Company documents ready?',
        hint: 'NTN, registration, letterhead, bank — as applicable.',
        options: [
          { v: 'ready', t: 'Company pack is organised', s: 16 },
          { v: 'partial', t: 'Some papers, some gaps', s: 10 },
          { v: 'start', t: 'Need a document map', s: 5 },
        ],
      },
      {
        key: 'history',
        title: 'Prior business / travel visas?',
        hint: 'Past travel helps; refusals must be disclosed.',
        options: [
          { v: 'strong', t: 'Prior business / visit visas', s: 16 },
          { v: 'some', t: 'Some travel history', s: 12 },
          { v: 'none', t: 'First business file', s: 8 },
        ],
      },
      {
        key: 'timeline',
        title: 'How soon do you need to travel?',
        hint: 'We plan the file around embassy timelines — not guesses.',
        options: [
          { v: 'flexible', t: 'Flexible (2+ months)', s: 14 },
          { v: 'soon', t: '4–8 weeks', s: 10 },
          { v: 'urgent', t: 'Urgent (under 4 weeks)', s: 5 },
        ],
      },
    ],
    attestation: [
      {
        key: 'doctype',
        title: 'What document needs attestation?',
        hint: 'Educational, personal or commercial — sequences differ.',
        options: [
          { v: 'degree', t: 'Degree / transcript', s: 16 },
          { v: 'personal', t: 'Birth / marriage / CNIC related', s: 14 },
          { v: 'commercial', t: 'Commercial / company papers', s: 12 },
          { v: 'other', t: 'Other / mixed set', s: 10 },
        ],
      },
      {
        key: 'destination',
        title: 'Which country needs the attested copy?',
        hint: 'Destination rules decide MOFA / apostille / embassy steps.',
        options: [
          { v: 'gulf', t: 'UAE / Saudi / Gulf', s: 16 },
          { v: 'eu', t: 'Europe / UK', s: 14 },
          { v: 'settler', t: 'Canada / USA / Australia', s: 12 },
          { v: 'other', t: 'Other / not sure', s: 8 },
        ],
      },
      {
        key: 'stage',
        title: 'Where is the document today?',
        hint: 'Knowing the stage prevents wasted fees.',
        options: [
          { v: 'raw', t: 'Original only — no stamps yet', s: 8 },
          { v: 'notary', t: 'Notary / HEC / IBCC done', s: 14 },
          { v: 'mofa', t: 'MOFA done — embassy next', s: 16 },
          { v: 'unsure', t: 'Not sure of the sequence', s: 6 },
        ],
      },
      {
        key: 'copies',
        title: 'Do you have clear scans / soft copies?',
        hint: 'Remote guidance starts faster with readable scans.',
        options: [
          { v: 'ready', t: 'Yes — clear scans ready', s: 16 },
          { v: 'partial', t: 'Some pages only', s: 10 },
          { v: 'none', t: 'Need help preparing copies', s: 5 },
        ],
      },
      {
        key: 'urgency',
        title: 'How urgent is this?',
        hint: 'Honest timing helps us sequence the right desk.',
        options: [
          { v: 'normal', t: 'Normal (2–4 weeks ok)', s: 14 },
          { v: 'soon', t: 'Soon (within 2 weeks)', s: 10 },
          { v: 'rush', t: 'Rush / deadline fixed', s: 6 },
        ],
      },
    ],
  };

  const LETTERS = 'ABCDEFGH';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function waLink(text) {
    return `https://wa.me/923045999859?text=${encodeURIComponent(text)}`;
  }

  function band(score) {
    if (score >= 75) return { label: 'Strong start', tone: 'Your profile looks organised enough to map a real next step.' };
    if (score >= 55) return { label: 'Promising', tone: 'You have a workable base — a few gaps to close before filing.' };
    if (score >= 35) return { label: 'Needs work', tone: 'Useful progress already — strengthen the weak spots before you pay anyone.' };
    return { label: 'Early stage', tone: 'Perfect time to plan. We will show what to fix first — no pressure, no false promises.' };
  }

  function strengthsAndGaps(path, answers, questions) {
    const strengths = [];
    const gaps = [];
    questions.forEach((q) => {
      const opt = q.options.find((o) => o.v === answers[q.key]);
      if (!opt) return;
      if (opt.s >= 14) strengths.push(opt.t);
      else if (opt.s <= 8) gaps.push(`${q.title.replace(/\?$/, '')}: ${opt.t}`);
    });

    if (path === 'study') {
      if (answers.english === 'none' || answers.english === 'plan') gaps.unshift('Lock an English plan (test date or MOI route)');
      if (answers.docs === 'start') gaps.unshift('Build a document checklist before applications');
      if (answers.marks === 'high' || answers.marks === 'mid') strengths.unshift('Academics are in a workable band');
    }
    if (path === 'visit') {
      if (answers.ties === 'weak') gaps.unshift('Document home ties more clearly');
      if (answers.funds === 'weak' || answers.funds === 'partial') gaps.unshift('Structure travel funds / sponsor evidence');
      if (answers.history === 'strong') strengths.unshift('Prior travel history helps credibility');
    }
    if (path === 'business') {
      if (answers.invite === 'none') gaps.unshift('Secure a clear invitation / meeting agenda');
      if (answers.company === 'start') gaps.unshift('Organise company documents into one pack');
      if (answers.invite === 'ready') strengths.unshift('Invitation is already in motion');
    }
    if (path === 'attestation') {
      if (answers.stage === 'unsure' || answers.stage === 'raw') gaps.unshift('Confirm the correct attestation sequence for the destination');
      if (answers.copies === 'ready') strengths.unshift('Soft copies are ready for remote review');
    }

    return {
      strengths: [...new Set(strengths)].slice(0, 4),
      gaps: [...new Set(gaps)].slice(0, 4),
    };
  }

  function prepHints(path, score) {
    if (path === 'study') {
      return [
        { t: 'Document checklist', d: 'Tick what you already have for admissions and visa.' },
        {
          t: score >= 55 ? 'Programme shortlist' : 'Academics & language first',
          d: score >= 55 ? 'Match destinations to budget and marks.' : 'Strengthen the weak spots before you apply.',
        },
      ];
    }
    if (path === 'visit') {
      return [
        { t: 'Visit file pack', d: 'Purpose, funds, ties and itinerary — one clear story.' },
        { t: 'Host / itinerary', d: 'Invitation and day plan must match your purpose.' },
      ];
    }
    if (path === 'business') {
      return [
        { t: 'Company + invite pack', d: 'Agenda, invitation, company papers, financial evidence.' },
        { t: 'Travel window', d: 'Align meetings with realistic embassy timing.' },
      ];
    }
    return [
      { t: 'Attestation sequence', d: 'Notary → HEC/IBCC (if needed) → MOFA → embassy / apostille.' },
      { t: 'Clear scans', d: 'Readable soft copies speed up remote review.' },
    ];
  }

  function scoreAnswers(questions, answers) {
    let total = 0;
    let max = 0;
    questions.forEach((q) => {
      const best = Math.max(...q.options.map((o) => o.s));
      max += best;
      const opt = q.options.find((o) => o.v === answers[q.key]);
      if (opt) total += opt.s;
    });
    return max ? Math.round((total / max) * 100) : 0;
  }

  function checklistUrl(country, type) {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (country) params.set('country', country);
    const q = params.toString();
    return q ? `/checklist/?${q}` : '/checklist/';
  }

  /**
   * Map quiz answers → specific pathway guide + checklist (not the generic hubs).
   * Region picks use the strongest matching country page we publish.
   */
  function linksFor(path, answers) {
    const meta = META[path];
    const dest = answers.destination;
    let hub = meta.hub;
    let checklist = meta.checklist;

    if (path === 'study') {
      const map = {
        eu: { hub: '/study-visa/germany-study-visa-pakistan/', country: 'de' },
        uk: { hub: '/study-visa/uk-study-visa-pakistan/', country: 'gb' },
        settler: { hub: '/study-visa/canada-study-visa-pakistan/', country: 'ca' },
        asia: { hub: '/study-visa/malaysia-study-visa-pakistan/', country: 'my' },
        open: { hub: '/study-visa/germany-study-visa-pakistan/', country: 'de' },
      };
      const hit = map[dest];
      if (hit) {
        hub = hit.hub;
        checklist = checklistUrl(hit.country, 'study');
      }
    }

    if (path === 'visit') {
      const map = {
        schengen: { hub: '/visit-visa/schengen-visit-visa-pakistan/', country: 'de' },
        uk: { hub: '/visit-visa/uk-visit-visa-pakistan/', country: 'gb' },
        usa: { hub: '/visit-visa/usa-visit-visa-pakistan/', country: null },
        uae: { hub: '/visit-visa/dubai-visit-visa-pakistan/', country: 'ae' },
        other: { hub: '/visit-visa/schengen-visit-visa-pakistan/', country: 'de' },
      };
      const hit = map[dest];
      if (hit) {
        hub = hit.hub;
        checklist = checklistUrl(hit.country, 'visit');
      }
    }

    if (path === 'business') {
      // No country-specific business pages yet — deep-link visit checklists by market.
      const map = {
        eu: { hub: '/visit-visa/schengen-visit-visa-pakistan/', country: 'de', type: 'visit' },
        uk: { hub: '/visit-visa/uk-visit-visa-pakistan/', country: 'gb', type: 'visit' },
        usa: { hub: '/visit-visa/usa-visit-visa-pakistan/', country: null, type: 'visit' },
        gulf: { hub: '/visit-visa/dubai-visit-visa-pakistan/', country: 'ae', type: 'visit' },
        other: { hub: '/business-registration/', country: 'de', type: 'visit' },
      };
      const hit = map[dest];
      if (hit) {
        hub = answers.purpose === 'setup' ? '/business-registration/' : hit.hub;
        checklist = checklistUrl(hit.country, hit.type);
      }
    }

    if (path === 'attestation') {
      if (dest === 'gulf') {
        hub =
          answers.stage === 'mofa'
            ? '/document-services/saudi-embassy-attestation/'
            : '/document-services/mofa-attestation/';
        checklist = hub;
      } else if (dest === 'eu' || dest === 'settler') {
        hub = '/document-services/apostille-pakistan/';
        checklist = hub;
      } else if (answers.stage === 'mofa') {
        hub = '/document-services/mofa-attestation/';
        checklist = hub;
      }
    }

    return { hub, checklist };
  }

  function mount(rootSelector, path) {
    const root = document.querySelector(rootSelector);
    if (!root) return;
    const meta = META[path];
    const questions = QUESTIONS[path];
    if (!meta || !questions) return;

    root.style.setProperty('--start-accent', meta.accent);

    let step = 0;
    const answers = {};

    let inquiryDone = false;
    let inquiryName = '';
    let inquiryFallback = false;

    function summaryBits() {
      return questions
        .map((q) => {
          const opt = q.options.find((o) => o.v === answers[q.key]);
          return opt ? `${q.key}:${opt.t}` : '';
        })
        .filter(Boolean)
        .join(' · ');
    }

    function inquiryWaText(score, payload) {
      const bits = [
        `Hi SK Immigration — ${meta.title} inquiry after eligibility check (score ${score}).`,
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        payload.email ? `Email: ${payload.email}` : '',
        payload.city ? `City: ${payload.city}` : '',
        payload.message ? `Note: ${payload.message}` : '',
        'Please contact me within 2 working days to start my process.',
      ].filter(Boolean);
      return bits.join('\n');
    }

    function bindResultChrome(score) {
      document.getElementById('startRedo')?.addEventListener('click', () => {
        step = 0;
        inquiryDone = false;
        inquiryName = '';
        inquiryFallback = false;
        Object.keys(answers).forEach((k) => delete answers[k]);
        render();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      document.getElementById('startLead')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const msg = document.getElementById('startMsg');
        const btn = e.target.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Submitting…';
        }
        const name = String(fd.get('name') || '').trim();
        const payload = {
          name,
          phone: String(fd.get('phone') || '').trim(),
          email: String(fd.get('email') || '').trim(),
          city: String(fd.get('city') || '').trim(),
          message: String(fd.get('message') || '').trim(),
          pathway: path,
          score,
          answers,
          summary: summaryBits(),
          source: 'pathway-start-inquiry',
          intent: 'start_process',
          sla: 'contact_within_2_working_days',
        };

        let saved = false;
        try {
          if (window.SalarAPI?.saveEligibilityLead) {
            await SalarAPI.saveEligibilityLead(payload);
            saved = true;
          } else if (window.SalarAPI?.saveLead) {
            await SalarAPI.saveLead('eligibility', payload);
            saved = true;
          }
        } catch {
          saved = false;
        }

        if (!saved) {
          try {
            localStorage.setItem(
              'sk_pending_inquiry',
              JSON.stringify({ ...payload, savedAt: new Date().toISOString() }),
            );
          } catch {
            /* ignore */
          }
          inquiryFallback = true;
          window.open(waLink(inquiryWaText(score, payload)), '_blank', 'noopener');
        }

        inquiryDone = true;
        inquiryName = name;
        render();
        document.getElementById('startInquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (msg) msg.className = 'start-msg';
      });
    }

    function render() {
      if (step >= questions.length) {
        const score = scoreAnswers(questions, answers);
        const vibe = band(score);
        const { strengths, gaps } = strengthsAndGaps(path, answers, questions);
        const hints = prepHints(path, score);
        const links = linksFor(path, answers);
        const waHref = waLink(
          `Hi SK Immigration — I completed the ${meta.title} eligibility check (score ${score}). I want to submit an inquiry and start my process.`,
        );

        root.innerHTML = `
          <div class="start-card start-result" style="--start-accent:${meta.accent}">
            <p class="start-card__eyebrow">${escapeHtml(meta.eyebrow)} · your result</p>
            <div class="start-result__top">
              <div class="start-ring" style="--pct:${score};--start-accent:${meta.accent}" aria-label="Readiness score ${score} percent">
                <div class="start-ring__inner">
                  <span class="start-ring__score">${score}</span>
                  <span class="start-ring__label">ready</span>
                </div>
              </div>
              <div>
                <h2>${escapeHtml(vibe.label)}</h2>
                <p class="start-result__lead">${escapeHtml(vibe.tone)} Counselling readiness only — not a visa promise. Embassies decide.</p>
              </div>
            </div>
            <div class="start-lists">
              <div class="start-list">
                <h3>Working for you</h3>
                <ul>${(strengths.length ? strengths : ['You took the first step — that already helps']).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
              </div>
              <div class="start-list start-list--gap">
                <h3>Strengthen next</h3>
                <ul>${(gaps.length ? gaps : ['Keep documents organised and stay honest on every form']).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
              </div>
            </div>
            <div class="start-prep" aria-label="How we prepare together">
              <p class="start-prep__title">How top desks move next</p>
              <div class="start-steps">
                ${hints
                  .map(
                    (s, i) => `
                  <div class="start-step">
                    <span class="start-step__n">${i + 1}</span>
                    <div><strong>${escapeHtml(s.t)}</strong><p>${escapeHtml(s.d)}</p></div>
                  </div>`,
                  )
                  .join('')}
                <div class="start-step">
                  <span class="start-step__n">3</span>
                  <div><strong>Human review</strong><p>Submit your inquiry — we contact you within 2 working days with a clear scope.</p></div>
                </div>
              </div>
            </div>

            <section class="start-inquiry" id="startInquiry" aria-labelledby="start-inquiry-heading">
              ${
                inquiryDone
                  ? `
                <div class="start-inquiry__done">
                  <p class="start-inquiry__badge">${inquiryFallback ? 'Almost there' : 'Inquiry received'}</p>
                  <h3 id="start-inquiry-heading">Thank you${inquiryName ? `, ${escapeHtml(inquiryName.split(' ')[0])}` : ''}</h3>
                  <p class="start-inquiry__lead">${
                    inquiryFallback
                      ? `We opened WhatsApp with your ${escapeHtml(meta.title.toLowerCase())} details so the desk can pick this up fast. Send the message — we aim to reply within <strong>2 working days</strong> and start with a written scope.`
                      : `Your ${escapeHtml(meta.title.toLowerCase())} check is with our desk. We will contact you within <strong>2 working days</strong> to review your profile and start the process — with written fees before any payment.`
                  }</p>
                  <ol class="start-inquiry__timeline">
                    <li><strong>Today</strong> — your readiness score and inquiry details are captured</li>
                    <li><strong>Within 2 working days</strong> — counsellor contacts you (WhatsApp / phone / email)</li>
                    <li><strong>Then</strong> — clear scope, checklist and next documents — no surprises</li>
                  </ol>
                  <div class="start-actions start-actions--tight">
                    <a class="start-btn start-btn--wa" target="_blank" rel="noopener" href="${waHref}">${inquiryFallback ? 'Send WhatsApp inquiry' : 'Message us on WhatsApp'}</a>
                    <a class="start-btn start-btn--ghost" href="${links.checklist}">Open checklist while you wait</a>
                  </div>
                </div>`
                  : `
                <div class="start-inquiry__head">
                  <p class="start-inquiry__badge">Start your process</p>
                  <h3 id="start-inquiry-heading">Submit your inquiry</h3>
                  <p class="start-inquiry__lead">Want SK to take this forward? Send your details. We contact you within <strong>2 working days</strong>, review this check, and begin with a written service scope — before you pay.</p>
                </div>
                <ul class="start-inquiry__promises">
                  <li>Reply within 2 working days</li>
                  <li>Human counsellor — not a bot dump</li>
                  <li>Written fees before payment</li>
                  <li>No visa guarantees — honest guidance</li>
                </ul>
                <form class="start-lead start-lead--inquiry" id="startLead">
                  <div class="start-lead__row">
                    <div>
                      <label for="startName">Full name *</label>
                      <input id="startName" name="name" required autocomplete="name" placeholder="As on your passport" />
                    </div>
                    <div>
                      <label for="startPhone">WhatsApp / phone *</label>
                      <input id="startPhone" name="phone" required autocomplete="tel" placeholder="+92 …" />
                    </div>
                  </div>
                  <div class="start-lead__row">
                    <div>
                      <label for="startEmail">Email</label>
                      <input id="startEmail" name="email" type="email" autocomplete="email" placeholder="Optional but helpful" />
                    </div>
                    <div>
                      <label for="startCity">City</label>
                      <input id="startCity" name="city" autocomplete="address-level2" placeholder="Where you are based" />
                    </div>
                  </div>
                  <div class="start-lead__full">
                    <label for="startMessage">Anything we should know?</label>
                    <textarea id="startMessage" name="message" rows="3" placeholder="Destination, deadline, documents ready, previous refusal…"></textarea>
                  </div>
                  <button class="start-btn start-btn--gold start-btn--xl" type="submit">Submit inquiry — start my process</button>
                  <p class="start-inquiry__sla">We aim to contact you within <strong>2 working days</strong>. Prefer chat now? Use WhatsApp below.</p>
                  <div class="start-msg" id="startMsg" role="status"></div>
                </form>`
              }
            </section>

            <div class="start-actions start-actions--secondary">
              <a class="start-btn start-btn--wa" target="_blank" rel="noopener" href="${waHref}">WhatsApp now</a>
              <a class="start-btn start-btn--ghost" href="${links.checklist}">Open checklist</a>
              <a class="start-btn start-btn--ghost" href="${links.hub}">Pathway guide</a>
              <button type="button" class="start-btn start-btn--ghost" id="startRedo">Retake check</button>
            </div>
            <p class="start-foot">Guidance only. SK Immigration prepares files and explains requirements — we do not guarantee visas, admissions or attestation outcomes.</p>
          </div>
          <p class="start-switch">Wrong pathway? <a href="/start/">Choose another check</a></p>`;

        bindResultChrome(score);
        return;
      }

      const q = questions[step];
      const pct = Math.round((step / questions.length) * 100);
      root.innerHTML = `
        <div class="start-card" style="--start-accent:${meta.accent}">
          <p class="start-card__eyebrow">${escapeHtml(meta.eyebrow)} · step ${step + 1} of ${questions.length}</p>
          <div class="start-progress" aria-hidden="true"><div class="start-progress__fill" style="width:${pct}%"></div></div>
          <h2>${escapeHtml(q.title)}</h2>
          <p class="start-card__hint">${escapeHtml(q.hint)}</p>
          <div class="start-opts" id="startOpts">
            ${q.options
              .map(
                (o, i) => `
              <button type="button" class="start-opt ${answers[q.key] === o.v ? 'is-selected' : ''}" data-v="${escapeHtml(o.v)}">
                <span class="start-opt__mark">${LETTERS[i] || i + 1}</span>
                <span>${escapeHtml(o.t)}</span>
              </button>`,
              )
              .join('')}
          </div>
          <div class="start-nav">
            <button type="button" class="start-btn start-btn--ghost" id="startBack" ${step === 0 ? 'disabled' : ''}>← Back</button>
          </div>
          <p class="start-foot">You are checking your own readiness — no payment required. Honest answers get better guidance.</p>
        </div>
        <p class="start-switch"><a href="/start/">← All pathways</a></p>`;

      root.querySelectorAll('#startOpts [data-v]').forEach((btn) => {
        btn.addEventListener('click', () => {
          answers[q.key] = btn.getAttribute('data-v');
          step += 1;
          render();
        });
      });
      document.getElementById('startBack')?.addEventListener('click', () => {
        if (step > 0) {
          step -= 1;
          render();
        }
      });
    }

    render();
  }

  window.SKPathwayStart = { mount, META, QUESTIONS, linksFor };
})();
