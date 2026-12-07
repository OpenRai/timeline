#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { createHash } = require('node:crypto');

const RESEARCH_DIR = path.join(__dirname, 'research');
const OUTPUT_DIR = __dirname;

function readMarkdownFiles() {
  return fs.readdirSync(RESEARCH_DIR)
    .filter(f => f.endsWith('.md') && f !== '_archetypes.md')
    .map(f => ({ file: f, text: fs.readFileSync(path.join(RESEARCH_DIR, f), 'utf-8') }));
}

function parseAll() {
  const files = readMarkdownFiles();
  const allEras = [];
  const allEntities = [];
  const allCrossRefs = [];
  const allEvents = [];

  for (const { file, text } of files) {
    const result = parseDocument(text);
    allEras.push(...result.eras);
    allEntities.push(...result.entities);
    allCrossRefs.push(...result.crossRefs);
    allEvents.push(...result.events);
  }

  function parseDate(str) {
  if (!str) return 0;
  str = str.trim();
  const yearOnly = /^(\d{4})$/.exec(str);
  if (yearOnly) return +yearOnly[1] * 10000;
  const yearRange = /^(\d{4})[–-](\d{4})/.exec(str);
  if (yearRange) return +yearRange[1] * 10000 + 1;
  const dateRange = /^(\w+)\s+\d{1,2}[–-]\d{1,2},\s*(\d{4})/.exec(str);
  if (dateRange) {
    const months = {Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
    return (+dateRange[2]) * 10000 + (months[dateRange[1].substring(0,3)] || 0) * 100;
  }
  const mdy = /^(\w+)\s+(\d{1,2}),\s*(\d{4})/.exec(str);
  if (mdy) {
    const months = {Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
    return (+mdy[3]) * 10000 + (months[mdy[1].substring(0,3)] || 0) * 100 + +mdy[2];
  }
  const my = /^(\w+)\s+(\d{4})/.exec(str);
  if (my) {
    const months = {Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
    return (+my[2]) * 10000 + (months[my[1].substring(0,3)] || 0) * 100;
  }
  return 0;
}

allEvents.sort((a, b) => parseDate(a.date) - parseDate(b.date));

  const eventIds = new Map();
  for (const event of allEvents) {
    const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const digest = createHash('sha256').update(event.date + '\n' + event.title).digest('hex').slice(0, 12);
    const base = 'event-' + slug.slice(0, 60).replace(/-$/, '') + '-' + digest;
    const occurrence = (eventIds.get(base) || 0) + 1;
    eventIds.set(base, occurrence);
    event.id = occurrence === 1 ? base : base + '-' + occurrence;
  }


  return { eras: allEras, entities: allEntities, crossRefs: allCrossRefs, events: allEvents };
}

// Keep commas inside link labels and URLs intact.
const markdownLink = /\[([^\]\n]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/gi;

function parseSources(value) {
  const sources = [];
  let end = 0;
  function addPlain(text) {
    for (const part of text.split(/[,\n]/)) {
      const label = part.trim();
      if (label) sources.push({ label, url: /^https?:\/\/\S+$/i.test(label) ? label : null });
    }
  }
  for (const match of value.matchAll(markdownLink)) {
    addPlain(value.slice(end, match.index));
    sources.push({ label: match[1], url: match[2] });
    end = match.index + match[0].length;
  }
  addPlain(value.slice(end));
  return sources;
}

function parseDocument(text) {
  const eras = [];
  const entities = [];
  const crossRefs = [];
  const lines = text.split('\n');

  let curEra = null;
  let curEntity = null;
  let curEntityFields = [];

  function finishEvent() {
    if (curEra?._curEvt) curEra._curEvt.fields = curEra._curFields;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Era header
    const eraMatch = line.match(/^## Era:\s+(.+?)\s+\((\d{4})–(\d{4})\)/);
    if (eraMatch) {
      finishEvent();
      if (curEra) curEra.events = curEra._pendingEvents || [];
      curEra = {
        name: eraMatch[1].trim(),
        yearStart: +eraMatch[2],
        yearEnd: +eraMatch[3],
        events: [],
        _pendingEvents: []
      };
      eras.push(curEra);
      curEntity = null;
      curEntityFields = [];
      continue;
    }

// Entity profile: ### [Entity Name] — check if bracket content is NOT a date
    const entityMatch = line.match(/^### \[(.+)\]$/);
    if (entityMatch) {
      const bracketContent = entityMatch[1].trim();
      const looksLikeDate = /^\d{4}[-,–]/.test(bracketContent) || /^\d{4}-\d{2}-\d{2}/.test(bracketContent) || /^\w+\s+\d{4},\s+\d{4}/.test(bracketContent) || /^\d{4}\s*$/.test(bracketContent);
      if (!looksLikeDate) {
        if (curEntity) { curEntity.details = curEntityFields.join('\n'); entities.push(curEntity); }
        curEntity = { name: bracketContent, type: '', status: '', details: '' };
        curEntityFields = [];
        finishEvent();
        curEra = null;
      }
      continue;
    }

    // Cross-reference: ## Related: ...
    const crossRefMatch = line.match(/^## Related:\s+(.+)$/);
    if (crossRefMatch) {
      if (curEntity) { curEntity.details = curEntityFields.join('\n'); entities.push(curEntity); curEntity = null; }
      crossRefs.push({ title: crossRefMatch[1].trim(), desc: '' });
      finishEvent();
      curEra = null;
      continue;
    }

    // Timeline event: ### [Date] Title (only if curEra exists)
    const eventMatch = line.match(/^### \[(.+?)\]\s+(.+)$/);
    if (eventMatch && curEra) {
      finishEvent();
      const evt = { date: eventMatch[1].trim(), title: eventMatch[2].trim(), fields: {} };
      (curEra._pendingEvents || (curEra._pendingEvents = [])).push(evt);
      curEra._curEvt = evt;
      curEra._curFields = {};
      continue;
    }

    // Bullet field: - **Key**: value
    const fieldMatch = line.match(/^- \*\*(.+?)\*\*:\s*(.+)$/);
    if (fieldMatch && curEra && curEra._curEvt) {
      const key = fieldMatch[1].trim();
      const val = fieldMatch[2].trim();
      if (key === 'Source') {
        curEra._curFields[key] = [...(curEra._curFields[key] || []), ...parseSources(val)];
      } else {
        curEra._curFields[key] = val;
      }
      continue;
    }

    // Entity field lines under ## [Entity Name]
    if (curEntity && fieldMatch && !curEra) {
      curEntityFields.push(trimmed);
      const key = fieldMatch[1].trim();
      const val = fieldMatch[2].trim();
      if (key === 'Type') curEntity.type = val;
      if (key === 'Status') curEntity.status = val;
      if (key === 'Founded') curEntity.founded = val;
      if (key === 'Key People') curEntity.keyPeople = val;
      if (key === 'Website') curEntity.website = val;
      if (key === 'GitHub') curEntity.github = val;
      continue;
    }

    // Era description (first non-empty line after era header)
    if (curEra && !curEra.description && trimmed && !trimmed.startsWith('##') && !trimmed.startsWith('---') && !trimmed.startsWith('###') && !trimmed.startsWith('- ')) {
      curEra.description = trimmed;
    }
  }

  // Flush last event/entity
  finishEvent();
  if (curEra) curEra.events = curEra._pendingEvents || [];
  if (curEntity) { curEntity.details = curEntityFields.join('\n'); entities.push(curEntity); }

  // Flatten events with era info
  const events = [];
  for (const era of eras) {
    for (const evt of era.events) {
      events.push({ date: evt.date, title: evt.title, fields: evt.fields, era: era.name });
    }
  }
  events.sort((a, b) => a.date.localeCompare(b.date));

  return { eras, entities, crossRefs, events };
}

function renderInlineMarkdown(text, escape, links) {
  var html = '';
  var end = 0;
  var tokens = new RegExp(MARKDOWN_LINK.source + '|\\x60([^\\x60\\n]+)\\x60|\\*\\*([^*\\n]+)\\*\\*|\\*([^*\\n]+)\\*', 'gi');
  text.replace(tokens, function (match, label, url, code, strong, emphasis, offset) {
    html += escape(text.slice(end, offset));
    if (label) html += links ? links(label, url) : escape(label);
    else if (code) html += '<code>' + escape(code) + '</code>';
    else if (strong) html += '<strong>' + escape(strong) + '</strong>';
    else html += '<em>' + escape(emphasis) + '</em>';
    end = offset + match.length;
    return match;
  });
  return html + escape(text.slice(end));
}

function genJSInline() {
  // Return the JS code as a regular string (not template literal)
  return `/* Nano Timeline — Interactive Visualization Module */
var MARKDOWN_LINK = ${markdownLink};
var renderInlineMarkdown = ${renderInlineMarkdown};
var Timeline={
  el:null,panel:null,toast:null,currentFilter:'all',data:[],hideTimer:null,
  init:function(cfg){
    this.el=document.getElementById(cfg.timelineId||'timeline');
    this.panel=document.getElementById(cfg.panelId||'detail-panel');
    this.toast=document.getElementById(cfg.toastId||'toast');
    this.data=cfg.data||DATA.events;
    this.bindEvents();
    this.render(this.data);
    this.openPermalink();
  },
  cat:function(evt){
    var t=(evt.title+' '+(evt.fields['What']||'')).toLowerCase();
    var w=(evt.fields['Who']||'').toLowerCase();
    if(/wallet|nault|brainblocks|natrium|dagchat|nanovault|nwc|nanowallet/i.test(t+w))return'wallet';
    if(/exchange|delist|listing|binance|kraken|kucoin|bitvavo|bitgrail/i.test(t+w))return'exchange';
    if(/node|protocol|openrai|rsnano|standard/i.test(t+w))return'protocol';
    return'service';
  },
  tagLabel:function(c){return{wallet:'Wallet',exchange:'Exchange',protocol:'Protocol',service:'Service'}[c]||'Service'},
  render:function(events){
    if(!this.el)return;
    this.el.innerHTML='';
    var byYear={};
    var self=this;
    events.forEach(function(evt){
      var year=evt.date.match(/(?:19|20)[0-9]{2}/);
      var key=year?year[0]:'Undated';
      if(!byYear[key])byYear[key]=[];
      byYear[key].push(evt);
    });
    Object.keys(byYear).sort(function(a,b){
      return (Number(b)||0)-(Number(a)||0);
    }).forEach(function(year){
      var yd=document.createElement('h2');yd.className='year-divider';
      yd.innerHTML='<span class="year-pill"><span class="year-num">'+year+'</span><span class="year-evt-count">'+byYear[year].length+' events</span></span>';
      self.el.appendChild(yd);
      var ym=document.createElement('div');ym.className='year-months';
      byYear[year].forEach(function(evt){
        var row=document.createElement('div');row.className='timeline-row';row.dataset.cat=self.cat(evt);row.dataset.eventId=evt.id;
        var node=document.createElement('div');node.className='timeline-node';
        var c=document.createElement('button');c.type='button';c.className='timeline-content';
        var what=evt.fields['What']||'';var who=evt.fields['Who']||'';
        var tags=self.categoryPill(self.cat(evt));
        if(who)tags+='<span class="event-tag">'+self.esc(who.substring(0,40))+'</span>';
        c.innerHTML='<span class="event-date">'+self.esc(evt.date)+'</span><span class="event-title">'+renderInlineMarkdown(evt.title,self.esc)+'</span><span class="event-what">'+renderInlineMarkdown(what.substring(0,200)+(what.length>200?'...':''),self.esc)+'</span><span class="event-meta">'+tags+'</span>';
        c.addEventListener('click',function(){self.show(evt)});
        node.addEventListener('click',function(){self.show(evt)});
        ym.appendChild(row);row.appendChild(node);row.appendChild(c);
      });
      self.el.appendChild(ym);
    });
  },
  getMonth:function(dateStr){var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];var d=new Date(dateStr);return m[d.getMonth()]||dateStr.substring(0,3)},
  categoryPill:function(category){
    return '<span class="category-pill" data-category="'+category+'">'+this.tagLabel(category)+'</span>';
  },
  esc:function(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')},
  sourceLink:function(label,url){
    var name=this.esc(label);
    return /^https?:\\/\\//i.test(url||'')?'<a href="'+this.esc(url)+'" target="_blank" rel="noopener">'+name+'</a>':name;
  },
  show:function(evt){
    if(!this.panel)return;
    clearTimeout(this.hideTimer);
    this.panel.classList.toggle('permalink-context',window.location.hash.slice(1)===evt.id);
    this.panel.removeAttribute('inert');
    var f='';
    var self=this;
    var fields=evt.fields;
    for(var k in fields){var v=fields[k];
      if(k==='Source'&&Array.isArray(v)){
        var items=v.map(function(source){
          return '<li>'+self.sourceLink(source.label,source.url)+'</li>';
        }).join('');
        f+='<div class="detail-field"><div class="field-label">Sources</div><ul class="field-value">'+items+'</ul></div>';
      }else{
        f+='<div class="detail-field"><div class="field-label">'+self.esc(k)+'</div><div class="field-value">'+renderInlineMarkdown(v,self.esc,function(label,url){return self.sourceLink(label,url)})+'</div></div>';
      }
    }
    this.panel.innerHTML='<button class="close-btn" type="button" aria-label="Close event details">&times;</button><div class="detail-date">'+self.esc(evt.date)+'</div><h2>'+renderInlineMarkdown(evt.title,this.esc)+' <a class="event-permalink" href="#'+this.esc(evt.id)+'">[permalink]</a></h2>'+this.categoryPill(this.cat(evt))+'<div style="margin-bottom:8px;color:var(--text-dim);font-size:.8rem">Era: '+this.esc(evt.era)+'</div>'+f;
    this.panel.classList.remove('hidden');this.panel.classList.add('visible');
  },
  clearLinkedHighlight:function(){
    var linked=this.el&&this.el.querySelector('.timeline-row.is-linked-event');
    if(linked)linked.classList.remove('is-linked-event');
  },
  openPermalink:function(){
    var self=this;
    var id=window.location.hash.slice(1);
    this.clearLinkedHighlight();
    var event=this.data.find(function(entry){return entry.id===id});
    if(!event||!this.el||!this.panel)return;
    if(this.currentFilter!=='all')this.filter('all');
    this.show(event);

    // Use the displayed order across year boundaries and keep native fragment
    // scrolling from replacing the contextual position.
    var rows=Array.from(this.el.querySelectorAll('.timeline-row'));
    var index=rows.findIndex(function(row){return row.dataset.eventId===event.id});
    if(index<0)return;
    rows[index].classList.add('is-linked-event');
    var preceding=window.matchMedia('(max-width: 800px)').matches?1:2;
    var context=rows[Math.max(0,index-preceding)];
    window.requestAnimationFrame(function(){
      if(window.location.hash.slice(1)===id && self.panel.classList.contains('visible')){
        context.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
  },
  close:function(){
    if(!this.panel||!this.panel.classList.contains('visible'))return;
    this.panel.classList.remove('visible');
    this.panel.setAttribute('inert','');
    var panel=this.panel;
    clearTimeout(this.hideTimer);
    this.hideTimer=setTimeout(function(){panel.classList.add('hidden')},350);
  },
  filter:function(cat){
    this.currentFilter=cat;
    var btns=document.querySelectorAll('.filter-btn');
    for(var i=0;i<btns.length;i++){
      var selected=btns[i].dataset.filter===cat;
      btns[i].classList.toggle('active',selected);
      btns[i].setAttribute('aria-pressed',String(selected));
    }
    var rows=document.querySelectorAll('.timeline-row');
    for(var i=0;i<rows.length;i++){rows[i].style.display=(cat==='all'||rows[i].dataset.cat===cat)?'':'none'}
    var dividers=document.querySelectorAll('.year-divider');
    for(var i=0;i<dividers.length;i++){var next=dividers[i].nextElementSibling;var visible=cat==='all'||(next&&next.querySelector('.timeline-row[data-cat="'+cat+'"]'));dividers[i].style.display=visible?'':'none';if(next)next.hidden=!visible}
  },
  bindEvents:function(){
    var self=this;
    var btns=document.querySelectorAll('.filter-btn');
    for(var i=0;i<btns.length;i++){(function(btn){btns[i].addEventListener('click',function(){self.filter(btn.dataset.filter)})})(btns[i])}
    document.addEventListener('click',function(e){
      // The permalink can replace the clicked node before this handler runs.
      var inside=e.composedPath().some(function(node){
        return node===self.panel || (node.matches && node.matches('.timeline-content,.timeline-node'));
      });
      if(!inside)self.close();
    });
    window.addEventListener('hashchange',function(){
      if(window.location.hash)self.openPermalink();
      else {
        self.clearLinkedHighlight();
        self.close();
      }
    });
    if(this.panel)this.panel.addEventListener('click',function(e){
      if(e.target.closest('.close-btn'))self.close();
      var link=e.target.closest('.event-permalink');
      if(link&&link.hash===window.location.hash&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
        e.preventDefault();
        self.openPermalink();
      }
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape')self.close()});
    var toastBtn=document.createElement('button');toastBtn.textContent='Top';toastBtn.style.cssText='position:fixed;bottom:24px;right:24px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);padding:8px 16px;border-radius:var(--radius-sm);cursor:pointer;font-family:var(--font);font-size:.75rem;z-index:150;transition:all .2s';toastBtn.addEventListener('mouseenter',function(){toastBtn.style.borderColor='var(--accent)';toastBtn.style.color='var(--text)'});toastBtn.addEventListener('mouseleave',function(){toastBtn.style.borderColor='var(--border)';toastBtn.style.color='var(--text-dim)'});toastBtn.addEventListener('click',function(){window.scrollTo({top:0})});document.body.appendChild(toastBtn);
  }
};
Timeline.init({data:DATA.events});
`;
}

function genHTML(data, design = '') {
  const isMain = !design;
  if (isMain) design = 'fieldnotes-midnight';
  // Reverse: most recent on top
  const reversed = [...data.events].reverse();
  const json = JSON.stringify({ events: reversed }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Nano’s History, from RaiBlocks to XNO | OpenRai</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="timeline.css?v=7">
${!isMain ? '<link rel="stylesheet" href="timeline-designs.css">' : ''}
</head><body${design ? ' class="preview '+(design.indexOf('fieldnotes-')===0?'fieldnotes ':'')+design+(isMain?' openrai-timeline':'')+'"' : ''}>
${!isMain ? '<nav class="preview-nav" aria-label="Timeline designs"><a href="timeline-designs.html">All designs</a><span>'+designs[design]+'</span></nav>' : ''}
<header>
  <div class="header-left">
    ${isMain ? '<a class="openrai-parent" href="https://openrai.org/">OpenRai</a>' : ''}
    <h1>Nano’s History, from RaiBlocks to XNO</h1>
    <p class="subtitle">Explore Nano’s milestones since 2014, from protocol upgrades and exchange listings to wallets and community projects. Entries draw on release notes, announcements, interviews, and community records, with links to the sources.</p>
  </div>
  <div class="filters">
    <button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>
    <button class="filter-btn" data-filter="wallet" data-category="wallet" aria-pressed="false">Wallets</button>
    <button class="filter-btn" data-filter="exchange" data-category="exchange" aria-pressed="false">Exchanges</button>
    <button class="filter-btn" data-filter="protocol" data-category="protocol" aria-pressed="false">Protocol</button>
    <button class="filter-btn" data-filter="service" data-category="service" aria-pressed="false">Service</button>
  </div>
</header>
<main><div id="timeline"></div></main>
<aside id="detail-panel" class="hidden" aria-label="Event details" inert></aside>
<div id="toast"></div>
<script>const DATA=${json};</script>
<script>${genJSInline()}</script>
</body></html>`;
}

function genCSS() {
  return `:root{
  --bg:#0f1117;--bg2:#161822;--surface:#1c1f2e;--surface-hover:#252839;
  --border:#2d3148;--border-light:#3d4160;
  --text:#e8eaf0;--text-dim:#8b8fa8;--text-muted:#5a5e78;
  --accent:#818cf8;--accent-glow:rgba(129,140,248,.15);
  --accent2:#38bdf8;--accent2-glow:rgba(56,189,248,.12);
  --green:#34d399;--green-glow:rgba(52,211,153,.12);
  --amber:#fbbf24;--amber-glow:rgba(251,191,36,.12);
  --red:#f87171;--red-glow:rgba(248,113,113,.12);
  --radius:14px;--radius-sm:8px;
  --font:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.65;min-height:100vh;-webkit-font-smoothing:antialiased}

header{position:sticky;top:0;z-index:100;background:rgba(15,17,23,.92);backdrop-filter:blur(16px) saturate(1.2);border-bottom:1px solid var(--border);padding:14px 32px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px}
.header-left{display:flex;align-items:baseline;gap:14px}
header h1{font-size:1.25rem;font-weight:700;color:var(--accent);letter-spacing:-.02em}
header .subtitle{color:var(--text-dim);font-size:.8rem;font-weight:400}
.filters{display:flex;gap:6px;flex-wrap:wrap}
.filter-btn{background:var(--surface);border:1px solid var(--border);color:var(--text-dim);padding:6px 14px;border-radius:20px;cursor:pointer;font-size:.75rem;font-weight:500;transition:all .2s;font-family:var(--font)}
.filter-btn:hover{border-color:var(--accent);color:var(--text)}
.filter-btn.active{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 0 12px var(--accent-glow)}

main{position:relative;padding:60px 0 120px}
#timeline{position:relative;max-width:1100px;margin:0 auto;padding:0 40px}
#timeline::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--border) 0%,var(--border-light) 50%,var(--border) 100%);z-index:0;transform:translateX(-50%);border-radius:1px}

.timeline-row{display:flex;align-items:flex-start;margin-bottom:20px;position:relative;z-index:1;opacity:0;transform:translateY(10px);animation:fadeIn .3s ease forwards}
.timeline-row:nth-child(even){flex-direction:row-reverse}
.timeline-node{flex-shrink:0;width:12px;height:12px;border-radius:50%;background:var(--surface);border:2.5px solid var(--border);position:relative;z-index:2;margin-top:5px;cursor:pointer;transition:all .25s}
.timeline-row:hover .timeline-node{border-color:var(--accent);background:var(--accent);box-shadow:0 0 0 4px var(--accent-glow),0 0 14px var(--accent-glow)}
.timeline-content{flex:1;margin:0 20px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:15px 20px;cursor:pointer;transition:all .25s}
.timeline-content:hover{border-color:var(--border-light);background:var(--surface-hover);transform:translateY(-1px);box-shadow:0 4px 18px rgba(0,0,0,.3)}
.timeline-content .event-date{display:block;font-size:.65rem;font-weight:600;color:var(--accent2);letter-spacing:.06em;text-transform:uppercase;margin-bottom:3px}
.timeline-content .event-title{display:block;font-size:.9rem;font-weight:600;color:var(--text);margin:2px 0;line-height:1.35}
.timeline-content .event-what{font-size:.78rem;color:var(--text-dim);line-height:1.5;margin-top:5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.timeline-content .event-meta{display:flex;gap:7px;margin-top:8px;flex-wrap:wrap}
.event-tag{font-size:.65rem;font-weight:500;padding:3px 9px;border-radius:10px;letter-spacing:.02em}
.event-tag.wallet{background:var(--accent-glow);color:var(--accent);border:1px solid rgba(129,140,248,.2)}
.event-tag.exchange{background:var(--amber-glow);color:var(--amber);border:1px solid rgba(251,191,36,.2)}
.event-tag.protocol{background:var(--accent2-glow);color:var(--accent2);border:1px solid rgba(56,189,248,.2)}
.event-tag.service{background:var(--green-glow);color:var(--green);border:1px solid rgba(52,211,153,.2)}
/* Year sections */
.year-section{margin-bottom:44px;position:relative;z-index:1}
.year-header{display:flex;align-items:center;gap:12px;margin-bottom:16px;padding-left:28px}
.year-header::after{content:'';flex:1;height:1px;background:var(--border);margin-left:12px}
.year-num{font-size:1.3rem;font-weight:700;color:var(--text);letter-spacing:-.01em;flex-shrink:0}
.year-count{font-size:.7rem;font-weight:500;color:var(--text-muted);background:var(--surface);border:1px solid var(--border);padding:2px 9px;border-radius:10px;flex-shrink:0}
.year-events{position:relative}
.year-events .timeline-row{margin-bottom:16px}
.year-separator{text-align:center;padding:16px 0;position:relative;z-index:1}
.year-separator span{background:var(--bg);padding:0 22px;font-size:.85rem;font-weight:600;color:var(--text-dim);border:1px solid var(--border);border-radius:20px}
/* Year-month layout */
.year-divider{position:relative;z-index:1;padding:20px 0 8px}
.year-pill{display:inline-flex;align-items:baseline;gap:10px;padding:8px 20px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm)}
.year-num{font-size:1.4rem;font-weight:700;color:var(--accent);letter-spacing:-.02em}
.year-evt-count{font-size:.7rem;color:var(--text-dim);font-weight:400}
.year-months{text-align:center;margin:6px 0 4px;line-height:0;position:relative;z-index:1}
.month-pill{display:inline-block;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:2px 8px;font-size:.6rem;font-weight:600;color:var(--text-dim);letter-spacing:.04em;text-transform:uppercase;transition:all .2s;vertical-align:top}
.month-pill:hover{border-color:var(--accent);color:var(--text)}
.month-pill.month-empty{color:var(--border);visibility:hidden}
.month-pill:has(+ .timeline-row){border-color:rgba(129,140,248,.3)}

#detail-panel{position:fixed;right:0;top:0;bottom:0;width:440px;max-width:92vw;background:var(--bg2);border-left:1px solid var(--border);padding:36px;overflow-y:auto;z-index:200;transform:translateX(100%);transition:transform .35s cubic-bezier(.4,0,.2,1);box-shadow:-8px 0 32px rgba(0,0,0,.4)}
#detail-panel.hidden{transform:translateX(100%)}
#detail-panel.visible{transform:translateX(0)}
#detail-panel .close-btn{position:absolute;top:20px;right:20px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);cursor:pointer;font-size:1rem;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:all .2s;font-family:var(--font)}
#detail-panel .close-btn:hover{background:var(--surface-hover);color:var(--text)}
#detail-panel h2{font-size:1.15rem;font-weight:600;color:var(--text);margin-bottom:16px;padding-right:40px;line-height:1.3}
#detail-panel .detail-field{margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid var(--border)}
#detail-panel .detail-field:last-child{border-bottom:none}
#detail-panel .field-label{font-size:.65rem;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
#detail-panel ul.field-value{margin:.25rem 0 0;padding-inline-start:1.25rem}
#detail-panel .field-value{font-size:.85rem;color:var(--text-dim);line-height:1.55}
#detail-panel .detail-date{font-size:.75rem;font-weight:600;color:var(--accent2);margin-bottom:8px}
#detail-panel .category-pill{margin-bottom:12px}
.event-permalink{display:inline-block;color:var(--accent2);font-size:.75rem;font-weight:500;text-underline-offset:.2em}
.timeline-row{scroll-margin-block-start:1rem}
@media(max-width:800px){
  #detail-panel.permalink-context{
    inset: auto 0 0;
    width:auto;
    max-width:none;
    max-height:54vh;
    max-height:54dvh;
    padding:1.25rem;
    border-top:1px solid var(--border);
    border-left:0;
    transform:translateY(100%);
  }
  #detail-panel.permalink-context.visible{transform:translateY(0)}
}

#toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(100px);background:var(--surface);border:1px solid var(--border);color:var(--text);padding:10px 24px;border-radius:var(--radius-sm);font-size:.8rem;font-family:var(--font);z-index:300;opacity:0;transition:all .3s ease;pointer-events:none}
#toast.show{opacity:1;transform:translateX(-50%) translateY(0)}

@keyframes fadeIn{to{opacity:1;transform:translateY(0)}}
.timeline-row:nth-child(1){animation-delay:.05s}.timeline-row:nth-child(2){animation-delay:.1s}
.timeline-row:nth-child(3){animation-delay:.15s}.timeline-row:nth-child(4){animation-delay:.2s}
.timeline-row:nth-child(5){animation-delay:.25s}.timeline-row:nth-child(6){animation-delay:.3s}
.timeline-row:nth-child(7){animation-delay:.35s}.timeline-row:nth-child(8){animation-delay:.4s}
.timeline-row:nth-child(9){animation-delay:.45s}.timeline-row:nth-child(10){animation-delay:.5s}

@media(max-width:768px){
  header{padding:12px 16px}
  .header-left{flex-direction:column;align-items:flex-start;gap:2px}
  #timeline{padding:0 12px}
  #timeline::before{left:20px}
  .timeline-row,.timeline-row:nth-child(even){flex-direction:column;align-items:flex-start}
  .timeline-row:nth-child(even) .timeline-content{margin:0 0 0 20px}
  .timeline-node{left:6px!important}
  .year-header{padding-left:32px}
  #detail-panel{width:100vw;padding:24px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .timeline-row{animation:none;opacity:1;transform:none}
  *{transition-duration:0s!important;animation-duration:0s!important}
}`;
}function genJS() {
  return genJSInline();
}

const designs = {
  gazette: 'The Gazette',
  ledger: 'The Ledger',
  atlas: 'The Atlas',
  'fieldnotes-paper': 'Field Notes · Paper & Ink',
  'fieldnotes-forest': 'Field Notes · Forest & Cream',
  'fieldnotes-slate': 'Field Notes · Slate & Rust',
  'fieldnotes-midnight': 'Field Notes · Midnight & Brass',
  'fieldnotes-plum': 'Field Notes · Plum & Blush',
  signal: 'Signal',
};

// Build
try {
  const data = parseAll();
  console.log('Parsed ' + data.events.length + ' events, ' + data.entities.length + ' entities');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'timeline.html'), genHTML(data));
  fs.writeFileSync(path.join(OUTPUT_DIR, 'timeline.css'), genCSS() + '\n' + fs.readFileSync(path.join(OUTPUT_DIR, 'timeline-designs.css'), 'utf8'));
  fs.writeFileSync(path.join(OUTPUT_DIR, 'timeline.js'), genJS());
  for (const design of Object.keys(designs)) {
    fs.writeFileSync(path.join(OUTPUT_DIR, 'timeline-'+design+'.html'), genHTML(data, design));
  }
  console.log('Built timeline.html, timeline.css, timeline.js and five design previews');
} catch (err) {
  console.error('Build failed:', err);
  process.exit(1);
}
