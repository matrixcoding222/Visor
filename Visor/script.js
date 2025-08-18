const q = (sel, root=document) => root.querySelector(sel);
const qq = (sel, root=document) => Array.from(root.querySelectorAll(sel));

async function loadJSON(path){
  const res = await fetch(path);
  if(!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json();
}

// Fallback data so dashboard renders without a server (e.g., file://)
const FALLBACK_BASE_STACKS = {
  hosting_stacks: {
    vercel: {
      id: 'vercel-stack', name: 'Vercel Hosting', icon: '▲', links: {
        dashboard: 'https://vercel.com/dashboard',
        usage: 'https://vercel.com/dashboard/usage',
        domains: 'https://vercel.com/dashboard/domains',
        project: 'https://vercel.com/dashboard/projects/{{project_name}}',
        project_analytics: 'https://vercel.com/analytics/{{project_name}}'
      }, auth_needed: true, cost_tracking: true
    }
  },
  api_stacks: {
    openai: {
      id: 'openai-stack', name: 'OpenAI API', icon: '🤖', links: {
        usage: 'https://platform.openai.com/usage',
        api_keys: 'https://platform.openai.com/api-keys',
        playground: 'https://platform.openai.com/playground',
        billing: 'https://platform.openai.com/account/billing'
      }, cost_tracking: true
    }
  },
  analytics_stacks: {
    google: {
      id: 'google-analytics', name: 'Google Analytics', icon: '📊', links: {
        analytics: 'https://analytics.google.com',
        search_console: 'https://search.google.com/search-console',
        adsense: 'https://www.google.com/adsense'
      }
    }
  },
  social_stacks: {
    creator_pack: {
      id: 'creator-social', name: 'Creator Social Pack', icon: '📱', links: {
        twitter: 'https://twitter.com/', instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/@', youtube: 'https://youtube.com/channel/'
      }, requires_handles: true
    }
  },
  dev_stacks: {
    github: {
      id: 'github-repo', name: 'GitHub Repository', icon: '', links: {
        repo: 'https://github.com/{{org}}/{{repo}}',
        issues: 'https://github.com/{{org}}/{{repo}}/issues',
        actions: 'https://github.com/{{org}}/{{repo}}/actions'
      }
    }
  }
};

const FALLBACK_APPS = [
  {
    app_id: 'todo-premium', name: 'Todo Premium', url: 'https://todopremium.app',
    description: 'AI-assisted productivity for power users', status: 'live',
    base_stacks: ['vercel-stack','openai-stack','google-analytics','github-repo'],
    stack_customization: { 'github-repo': { org: 'example', repo: 'todo-premium' }, 'vercel-stack': { project_name: 'todo-premium', custom_domain: 'todopremium.app' } },
    custom_links: { api_docs: { name:'API Docs', url:'https://docs.todopremium.app', icon:'📚' } },
    financial: { revenue: '$3,200', costs: '$520', profit: '$2,680', trend: { dir:'up', label:'↑ 23% this month' }},
    metrics: { users_today: 1024, uptime: 99.96, api_calls: 68431, load_time: 1.2 },
    social: { twitter: 12300, instagram: 8900, youtube: 2100 }
  },
  {
    app_id: 'weather-pro', name: 'Weather Pro', url: 'https://weatherpro.app',
    description: 'AI predictions for hyperlocal weather', status: 'issues',
    base_stacks: ['vercel-stack','openai-stack','google-analytics'],
    stack_customization: { 'vercel-stack': { project_name: 'weather-pro' } },
    custom_links: { status: { name:'Status Page', url:'https://status.weatherpro.app', icon:'📄' } },
    financial: { revenue: '$980', costs: '$410', profit: '$570', trend: { dir:'down', label:'↓ 7% this month' }},
    metrics: { users_today: 312, uptime: 99.2, api_calls: 12884, load_time: 1.6 },
    social: { twitter: 3200, instagram: 2000, youtube: 420 }
  }
];

function interpolate(template, vars){
  if(!template) return '';
  return template.replace(/\{\{\s*([\w.-]+)\s*\}\}/g,(m,k)=>{
    const parts = k.split('.');
    let cur = vars;
    for(const p of parts){
      if(cur && p in cur){ cur = cur[p]; } else { return m; }
    }
    return String(cur);
  });
}

function createChip({label, href, kind}){
  const a = document.createElement(href ? 'a' : 'button');
  a.className = `chip ${kind || ''}`.trim();
  if(href){ a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  a.textContent = label;
  return a;
}

function buildCard(app, stacksById){
  const card = document.createElement('article');
  card.className = 'app-card';

  const header = document.createElement('header');
  header.className = 'app-header';
  header.innerHTML = `
    <div class="app-id">
      <div class="app-logo" aria-hidden="true">${(app.name||'').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>
      <div class="app-titles">
        <h2 class="app-name">${app.name||''}</h2>
        <p class="app-tag">${app.description||''}</p>
      </div>
    </div>
    <div class="status">
      <span class="status-dot ${app.status==='issues'?'warn':(app.status==='down'?'down':'live')}" title="${app.status||'Live'}"></span>
      <span class="status-label">${(app.status||'live')[0].toUpperCase()+ (app.status||'live').slice(1)}</span>
    </div>`;

  const linksSection = document.createElement('div');
  linksSection.className = 'links-section';
  const baseGroup = document.createElement('div');
  baseGroup.className = 'links-group';
  baseGroup.innerHTML = `<div class="group-label">Base</div>`;

  const customGroup = document.createElement('div');
  customGroup.className = 'links-group';
  customGroup.innerHTML = `<div class="group-label">Custom</div>`;

  // Build inherited stack links
  for(const stackId of app.base_stacks || []){
    const stack = stacksById.get(stackId);
    if(!stack) continue;
    const config = (app.stack_customization && app.stack_customization[stackId]) || {};
    for(const link of stack.links){
      const url = interpolate(link.url_template || link.url, config);
      const label = link.short_label || link.name || stack.name;
      const kind = stack.category === 'hosting' ? 'hosting' : stack.category === 'api' ? 'api' : stack.category === 'analytics' ? 'analytics' : stack.category === 'dev' ? 'repo' : '';
      baseGroup.appendChild(createChip({label, href:url, kind}));
    }
  }

  // Custom links
  if(app.custom_links){
    for(const key of Object.keys(app.custom_links)){
      const l = app.custom_links[key];
      customGroup.appendChild(createChip({label: `${l.icon?l.icon+' ':''}${l.name}`, href:l.url, kind:'custom'}));
    }
  }
  const addBtn = createChip({label:'+ Add Link', kind:'add'});
  customGroup.appendChild(addBtn);

  linksSection.appendChild(baseGroup);
  linksSection.appendChild(customGroup);

  const financials = document.createElement('section');
  financials.className = 'financials';
  const revenue = (app.financial && app.financial.revenue) || '$0';
  const costs = (app.financial && app.financial.costs) || '$0';
  const profit = (app.financial && app.financial.profit) || '$0';
  const trend = (app.financial && app.financial.trend) || { dir:'up', label:'↑ 0%'};
  financials.innerHTML = `
    <div class="financial stat">
      <div class="label">Revenue</div>
      <div class="value good">${revenue}</div>
      <div class="mini-bars"><div class="mini-bar"><div class="fill" style="width:${calcBar(revenue, costs)}%"></div></div></div>
    </div>
    <div class="financial stat">
      <div class="label">Costs</div>
      <div class="value bad">${costs}</div>
    </div>
    <div class="financial stat">
      <div class="label">Profit</div>
      <div class="value">${profit}</div>
      <div class="trend ${trend.dir==='down'?'down':'up'}">${trend.label || (trend.dir==='down'?'↓':'↑')} 0% this month</div>
    </div>`;

  const metrics = document.createElement('section');
  metrics.className = 'metrics-grid';
  const m = app.metrics || {};
  metrics.innerHTML = `
    <div class="metric"><div class="metric-label">Users Today</div><div class="metric-value">${m.users_today ?? '-'}</div></div>
    <div class="metric"><div class="metric-label">Uptime</div><div class="metric-value">${m.uptime ?? '-'}%</div></div>
    <div class="metric"><div class="metric-label">API Calls</div><div class="metric-value">${m.api_calls ?? '-'}</div></div>
    <div class="metric"><div class="metric-label">Load Time</div><div class="metric-value">${m.load_time ?? '-'}s</div></div>`;

  const social = document.createElement('section');
  social.className = 'social-bar';
  const s = app.social || {};
  const reach = (s.twitter||0) + (s.instagram||0) + (s.youtube||0) + (s.tiktok||0);
  const fmt = (n)=> typeof n==='number' ? new Intl.NumberFormat('en-US', {notation:'compact'}).format(n) : '-';
  social.innerHTML = `
    <div class="social stat"><span>𝕏</span><strong>${fmt(s.twitter)}</strong></div>
    <div class="social stat"><span>IG</span><strong>${fmt(s.instagram)}</strong></div>
    <div class="social stat"><span>YT</span><strong>${fmt(s.youtube)}</strong></div>
    <div class="social stat total"><span>Reach</span><strong>${fmt(reach)}</strong></div>`;

  const actions = document.createElement('footer');
  actions.className = 'actions';
  actions.innerHTML = `
    <button class="btn primary" data-action="view" data-app-id="${app.app_id}">View Details</button>
    <button class="btn" data-action="backup" data-app-id="${app.app_id}">Download Backup</button>
    <button class="btn" data-action="clone" data-app-id="${app.app_id}">Clone Template</button>
    <button class="btn" data-action="edit-links" data-app-id="${app.app_id}">Edit Links</button>`;

  card.appendChild(header);
  card.appendChild(linksSection);
  card.appendChild(financials);
  card.appendChild(metrics);
  card.appendChild(social);
  card.appendChild(actions);
  return card;
}

function calcBar(rev, cost){
  const num = (s)=>{ const m = typeof s==='string' ? s.replace(/[^0-9.\-]/g,'') : '0'; return parseFloat(m||'0'); };
  const r = Math.max(0, num(rev));
  const c = Math.max(0, num(cost));
  if(r<=0) return 0;
  const pct = Math.max(0, Math.min(100, 100 - (c/r*100)));
  return Math.round(pct);
}

function flattenStacks(baseStacks){
  const list = [];
  const categoryMap = {
    hosting_stacks:'hosting',
    api_stacks:'api',
    analytics_stacks:'analytics',
    social_stacks:'social',
    dev_stacks:'dev'
  };
  for(const key of Object.keys(baseStacks)){
    const cat = categoryMap[key];
    const group = baseStacks[key];
    for(const k of Object.keys(group)){
      const st = group[k];
      const links = [];
      const rawLinks = st.links || {};
      for(const lk of Object.keys(rawLinks)){
        const url = rawLinks[lk];
        links.push({link_key:lk, name: lk[0].toUpperCase()+lk.slice(1), url_template:url});
      }
      list.push({ id: st.id, key:k, name: st.name, category: cat, icon: st.icon, links});
    }
  }
  return list;
}

function getStoredApps(){
  try{ return JSON.parse(localStorage.getItem('visor_apps')||'null') || null; }catch{ return null; }
}

function setStoredApps(apps){
  localStorage.setItem('visor_apps', JSON.stringify(apps));
}

function updateOverviewCounts(apps){
  const total = apps.length;
  const online = apps.filter(a=> (a.status||'live')==='live').length;
  const appsCountEl = document.getElementById('apps-count');
  const onlineEl = document.getElementById('online-count');
  if(appsCountEl) appsCountEl.textContent = String(total);
  if(onlineEl) onlineEl.textContent = String(online);

  // Net profit and top performer (naive parse of $ amounts)
  const toCents = (s)=>{ if(typeof s !== 'string') return 0; const m = s.replace(/[^0-9.\-]/g,''); return Math.round(parseFloat(m||'0')*100); };
  let best = null; let bestProfit = -Infinity; let net = 0; let totalCosts = 0;
  for(const a of apps){
    const profit = toCents(a.financial?.profit||'$0');
    const costs = toCents(a.financial?.costs||'$0');
    net += profit;
    totalCosts += costs;
    if(profit > bestProfit){ bestProfit = profit; best = a; }
  }
  const fmtMoney = (c)=> new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format((c||0)/100);
  const np = document.getElementById('net-profit');
  const tp = document.getElementById('top-performer');
  const tc = document.getElementById('total-costs');
  if(np) np.textContent = fmtMoney(net);
  if(tp) tp.textContent = best ? `${best.name}` : '—';
  if(tc) tc.textContent = fmtMoney(totalCosts);
}

function renderStacksCheckboxes(stacks){
  const container = document.getElementById('stack-checkboxes');
  if(!container) return;
  container.innerHTML='';
  const byCategory = stacks.reduce((acc,s)=>{ (acc[s.category] ||= []).push(s); return acc; },{});
  const order = ['hosting','api','analytics','dev','social'];
  for(const cat of order){
    const group = byCategory[cat];
    if(!group) continue;
    for(const st of group){
      const id = `stack-${st.id}`;
      const label = document.createElement('label');
      label.className = 'stack-pill';
      label.innerHTML = `<input type="checkbox" value="${st.id}" data-stack-id="${st.id}" /> <span>${st.icon||''} ${st.name}</span>`;
      container.appendChild(label);
    }
  }
}

function renderConfigFields(stacks){
  const cfg = document.getElementById('stack-config-fields');
  if(!cfg) return;
  cfg.innerHTML='';
  const selected = qq('#stack-checkboxes input[type="checkbox"]:checked').map(i=> i.value);
  for(const sid of selected){
    if(sid === 'github-repo'){
      const row1 = document.createElement('div'); row1.className = 'config-row';
      row1.innerHTML = `<label>GitHub Org</label><input name="cfg.github-repo.org" placeholder="e.g., my-org" />`;
      const row2 = document.createElement('div'); row2.className = 'config-row';
      row2.innerHTML = `<label>GitHub Repo</label><input name="cfg.github-repo.repo" placeholder="e.g., my-repo" />`;
      cfg.appendChild(row1); cfg.appendChild(row2);
    }
    if(sid === 'vercel-stack'){
      const p = document.createElement('div'); p.className = 'config-row';
      p.innerHTML = `<label>Vercel Project</label><input name="cfg.vercel-stack.project_name" placeholder="e.g., todo-premium" />`;
      const d = document.createElement('div'); d.className = 'config-row';
      d.innerHTML = `<label>Custom Domain</label><input name="cfg.vercel-stack.custom_domain" placeholder="e.g., todopremium.app" />`;
      cfg.appendChild(p); cfg.appendChild(d);
    }
    if(sid === 'creator-social'){
      const t = document.createElement('div'); t.className = 'config-row';
      t.innerHTML = `<label>Twitter Handle</label><input name="cfg.creator-social.twitter" placeholder="e.g., myhandle" />`;
      const ig = document.createElement('div'); ig.className = 'config-row';
      ig.innerHTML = `<label>Instagram</label><input name="cfg.creator-social.instagram" placeholder="e.g., myinsta" />`;
      cfg.appendChild(t); cfg.appendChild(ig);
    }
  }
}

function wireAddAppModal(stacks, getApps, setApps, render){
  const openBtn = document.getElementById('add-app-btn');
  const modal = document.getElementById('add-app-modal');
  const closeBtns = [document.getElementById('close-add-app'), document.getElementById('cancel-add-app')];
  const form = document.getElementById('add-app-form');
  if(!openBtn || !modal || !form) return;

  openBtn.addEventListener('click', ()=>{
    renderStacksCheckboxes(stacks);
    renderConfigFields(stacks);
    modal.hidden = false;
  });
  closeBtns.forEach(btn=> btn && btn.addEventListener('click', ()=>{ modal.hidden = true; }));
  modal.addEventListener('click', (e)=>{ if(e.target === modal){ modal.hidden = true; }});
  document.getElementById('stack-checkboxes')?.addEventListener('change', ()=> renderConfigFields(stacks));
  document.addEventListener('keydown', (e)=>{ if(!modal.hidden && e.key === 'Escape'){ modal.hidden = true; }});

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name')?.toString().trim();
    if(!name) return;
    const app = {
      app_id: name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''),
      name,
      url: fd.get('url')?.toString().trim() || '',
      description: fd.get('description')?.toString().trim() || '',
      status: fd.get('status')?.toString() || 'live',
      base_stacks: qq('#stack-checkboxes input[type="checkbox"]:checked').map(i=>i.value),
      stack_customization: collectConfigFromForm(fd),
      custom_links: {},
      financial: { revenue: '$0', costs: '$0', profit: '$0', trend: { dir: 'up', label: '↑ 0% this month'}},
      metrics: { users_today: 0, uptime: 100, api_calls: 0, load_time: 1.0 },
      social: { twitter: 0, instagram: 0, youtube: 0 }
    };
    const current = (typeof getApps === 'function') ? getApps() : [];
    const next = [...current, app];
    if(typeof setApps === 'function') setApps(next); else setStoredApps(next);
    modal.hidden = true;
    form.reset();
    render(next);
  });
}

function collectConfigFromForm(fd){
  const obj = {};
  for (const [k,v] of fd.entries()){
    if(!k.startsWith('cfg.')) continue;
    const parts = k.slice(4).split('.');
    if(parts.length < 2) continue;
    const stackId = parts[0];
    const key = parts.slice(1).join('.');
    obj[stackId] ||= {};
    obj[stackId][key] = v.toString();
  }
  return obj;
}

function wireExportImport(getApps, setApps, render){
  const exportBtn = document.getElementById('export-apps-btn');
  const importBtn = document.getElementById('import-apps-btn');
  if(exportBtn){
    exportBtn.addEventListener('click', ()=>{
      const data = JSON.stringify(getApps(), null, 2);
      const blob = new Blob([data], {type:'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'visor-apps.json'; a.click();
      URL.revokeObjectURL(url);
    });
  }
  if(importBtn){
    importBtn.addEventListener('click', ()=>{
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json';
      input.onchange = async ()=>{
        const file = input.files && input.files[0];
        if(!file) return;
        const text = await file.text();
        try{
          const parsed = JSON.parse(text);
          if(!Array.isArray(parsed)) throw new Error('Invalid format: expected an array');
          setApps(parsed);
          render(parsed);
        }catch(err){
          alert('Failed to import JSON: ' + err.message);
        }
      };
      input.click();
    });
  }
}

function wireCardActions(getApps, setApps, render){
  document.body.addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-action]');
    if(!btn) return;
    const action = btn.getAttribute('data-action');
    const appId = btn.getAttribute('data-app-id');
    const apps = getApps();
    const app = apps.find(a=> a.app_id===appId);
    if(!app) return;
    if(action === 'view') return openDetails(app, getApps, setApps, render);
    if(action === 'backup') return downloadBackup(app);
    if(action === 'clone') return cloneTemplate(app, getApps, setApps, render);
    if(action === 'edit-links') return openEditLinks(app, getApps, setApps, render);
  });
}

function openDetails(app, getApps, setApps, render){
  const modal = document.getElementById('details-modal');
  const title = document.getElementById('details-title');
  const body = document.getElementById('details-body');
  if(!modal||!title||!body) return;
  title.textContent = app.name;
  body.innerHTML = `
    <div class="field"><label>App ID</label><div>${app.app_id}</div></div>
    <div class="field"><label>URL</label><div><a href="${app.url||'#'}" target="_blank" rel="noopener">${app.url||'—'}</a></div></div>
    <div class="field"><label>Status</label><div>${app.status}</div></div>
    <div class="field"><label>Stacks</label><div>${(app.base_stacks||[]).join(', ')||'—'}</div></div>
  `;
  modal.hidden = false;
  const close = ()=>{ modal.hidden = true; };
  document.getElementById('close-details')?.addEventListener('click', close, {once:true});
  document.getElementById('close-details-bottom')?.addEventListener('click', close, {once:true});
  document.getElementById('delete-app')?.addEventListener('click', ()=>{
    if(!confirm('Delete this app?')) return;
    const next = getApps().filter(a=> a.app_id !== app.app_id);
    setApps(next); render(next); close();
  }, {once:true});
  modal.addEventListener('click', (e)=>{ if(e.target===modal) close(); }, {once:true});
}

function downloadBackup(app){
  const data = JSON.stringify(app, null, 2);
  const blob = new Blob([data], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `${app.app_id}.json`; a.click();
  URL.revokeObjectURL(url);
}

function cloneTemplate(app, getApps, setApps, render){
  const clone = JSON.parse(JSON.stringify(app));
  clone.app_id = `${app.app_id}-copy`;
  clone.name = `${app.name} (Copy)`;
  const next = [...getApps(), clone];
  setApps(next); render(next);
}

function openEditLinks(app, getApps, setApps, render){
  const modal = document.getElementById('edit-links-modal');
  const list = document.getElementById('links-list');
  if(!modal||!list) return;
  list.innerHTML = '';
  const entries = Object.entries(app.custom_links||{});
  const addRow = (key='', name='', url='')=>{
    const row = document.createElement('div');
    row.className = 'link-row';
    row.innerHTML = `
      <input placeholder="key" value="${key}" />
      <input placeholder="Name" value="${name}" />
      <input placeholder="https://..." value="${url}" />
    `;
    list.appendChild(row);
  };
  for(const [k,v] of entries){ addRow(k, v.name||'', v.url||''); }
  if(entries.length===0) addRow();
  const close = ()=>{ modal.hidden = true; };
  document.getElementById('add-link-row')?.addEventListener('click', ()=> addRow());
  document.getElementById('cancel-edit-links')?.addEventListener('click', close, {once:true});
  document.getElementById('close-edit-links')?.addEventListener('click', close, {once:true});
  document.getElementById('edit-links-form')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const rows = qq('#links-list .link-row');
    const obj = {};
    for(const r of rows){
      const [kEl, nameEl, urlEl] = qq('input', r);
      const key = (kEl.value||'').trim();
      const name = (nameEl.value||'').trim();
      const url = (urlEl.value||'').trim();
      if(!key || !url) continue;
      obj[key] = { name: name || key, url };
    }
    const next = getApps().map(a=> a.app_id===app.app_id ? {...a, custom_links: obj} : a);
    setApps(next); render(next); close();
  }, {once:true});
  modal.hidden = false;
  modal.addEventListener('click', (e)=>{ if(e.target===modal) close(); }, {once:true});
}

function showWelcomeMessage(){
  const alerts = document.getElementById('alerts');
  if(!alerts) return;
  
  const welcome = document.createElement('span');
  welcome.className = 'alert good';
  welcome.innerHTML = '🎉 Welcome to Visor! Your app portfolio dashboard is ready. Click "+ Add New App" to get started.';
  alerts.appendChild(welcome);
  
  // Auto-remove after 10 seconds
  setTimeout(() => {
    if(welcome.parentNode) welcome.remove();
  }, 10000);
}

async function main(){
  try{
    const isFile = location.protocol === 'file:';
    let baseStacks, apps;
    if(isFile){
      baseStacks = FALLBACK_BASE_STACKS;
      apps = FALLBACK_APPS;
    } else {
      [baseStacks, apps] = await Promise.all([
        loadJSON('./data/base-stacks.json'),
        loadJSON('./data/apps.json')
      ]);
    }
    const stacks = flattenStacks(baseStacks);
    const stacksById = new Map(stacks.map(s=>[s.id,s]));

    const initial = getStoredApps() || apps;
    let state = initial;
    const render = (arr)=>{
      const grid = q('#app-grid');
      grid.innerHTML = '';
      if(!arr || arr.length === 0){
        const empty = document.createElement('article');
        empty.className = 'app-card';
        empty.innerHTML = `
          <header class="app-header">
            <div class="app-id">
              <div class="app-logo">+</div>
              <div class="app-titles">
                <h2 class="app-name">Welcome to Visor!</h2>
                <p class="app-tag">Your app portfolio command center is ready</p>
              </div>
            </div>
          </header>
          <div style="text-align:center; padding:20px;">
            <p style="color:var(--muted); margin-bottom:16px;">No apps yet. Start building your portfolio:</p>
            <button class="btn primary" onclick="document.getElementById('add-app-btn').click()">+ Add Your First App</button>
          </div>
        `;
        grid.appendChild(empty);
      } else {
        for(const app of arr){ grid.appendChild(buildCard(app, stacksById)); }
      }
      updateOverviewCounts(arr);
      state = arr;
    };

    render(initial);
    wireAddAppModal(stacks, ()=>state, (arr)=>{ setStoredApps(arr); }, (arr)=>{ render(arr); });
    wireExportImport(()=>state, (arr)=>{ setStoredApps(arr); }, (arr)=>{ render(arr); });
    wireCardActions(()=>state, (arr)=>{ setStoredApps(arr); }, (arr)=>{ render(arr); });
    
    // Show welcome message for new users
    if(!getStoredApps() && initial.length === 0) {
      showWelcomeMessage();
    }
  }catch(e){
    console.error(e);
    // As a last resort, try fallbacks
    try{
      const stacks = flattenStacks(FALLBACK_BASE_STACKS);
      const stacksById = new Map(stacks.map(s=>[s.id,s]));
      const grid = q('#app-grid');
      grid.innerHTML = '';
      for(const app of FALLBACK_APPS){ grid.appendChild(buildCard(app, stacksById)); }
      updateOverviewCounts(FALLBACK_APPS);
    }catch(err){
      const grid = q('#app-grid');
      if(grid){ grid.innerHTML = `<div class="app-card"><p>Failed to load data. See console.</p></div>`; }
    }
  }
}

window.addEventListener('DOMContentLoaded', ()=>{
  try{ main(); }catch(e){ console.error(e); }
});


