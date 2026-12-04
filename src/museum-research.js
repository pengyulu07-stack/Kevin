/* Exact Cleveland collection identity and attributed catalog context; never a criticism generator. */
(() => {
  'use strict';
  const ENDPOINT = 'https://openaccess-api.clevelandart.org/api/artworks/';
  const POLICY = 'https://www.clevelandart.org/open-access';
  const MAX_BYTES = 512 * 1024, TTL = 5 * 60 * 1000, MAX_CACHE = 48;
  const inflight = new Map(), cache = new Map(), mounts = new WeakMap();
  const messages = {
    loading: ['正在读取原始馆藏记录…', 'Loading the original museum record…'],
    busy: ['同时读取的馆藏过多，请稍后重试。', 'Too many museum lookups are active. Please retry shortly.'],
    invalid_accession: ['馆藏号格式无效。请使用作品原始馆藏号。', 'Enter an original collection accession number.'],
    not_found: ['该馆藏号没有返回对象。', 'No object was returned for this accession.'],
    identity_mismatch: ['返回对象的馆藏号不符，未采用该资料。', 'The returned accession does not match; no record was adopted.'],
    ambiguous: ['该馆藏号返回多个对象，需确认具体对象。', 'Several objects share this accession; a specific object needs confirmation.'],
    timeout: ['馆藏请求超时，可重试。', 'The museum request timed out. You can retry.'],
    aborted: ['已取消本次馆藏请求。', 'This museum request was cancelled.'],
    network_error: ['暂时无法连接馆藏服务，请重试或打开原始记录。', 'The museum service could not be reached. Retry or open the original record.'],
    rate_limited: ['馆藏服务请求过多，请稍后重试。', 'The museum service is rate limiting requests. Please retry later.'],
    provider_error: ['馆藏服务返回错误，未采用资料。', 'The museum service returned an error; no record was adopted.'],
    invalid_response: ['馆藏响应格式不完整，未采用资料。', 'The museum response was incomplete; no record was adopted.'],
    response_too_large: ['馆藏响应超过读取限制，未采用资料。', 'The museum response exceeded the reading limit; no record was adopted.']
  };
  const accessionKey = value => typeof value === 'string' && /^\d{4}\.\d{1,7}(?:[a-z0-9.-]{0,20})?$/i.test(value.trim()) ? value.trim().toLowerCase() : null;
  const text = (value, max = 12000) => {
    if (typeof value !== 'string') return '';
    return value.slice(0, 64000).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, '').replace(/&(?:amp|lt|gt|quot|apos|nbsp);/gi, s => ({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&nbsp;':' '})[s.toLowerCase()])
      .replace(/&#(x[\da-f]+|\d+);/gi, (_, n) => { const c = n[0].toLowerCase() === 'x' ? parseInt(n.slice(1),16) : Number(n); return c > 31 && c <= 0x10ffff && !(c >= 0xd800 && c <= 0xdfff) ? String.fromCodePoint(c) : ''; })
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').trim().slice(0,max);
  };
  const list = value => Array.isArray(value) ? value : [];
  const sourceFor = accession => ({ id: 'SRC-cleveland', name: 'Cleveland Museum of Art', kind: 'museum_catalog', url: 'https://www.clevelandart.org/art/' + encodeURIComponent(accession), policy_url: POLICY, metadata_rights: 'CC0 collection dataset', professional_criticism: false });
  const failure = (status, accession, detail = {}) => ({ status, accession, source: accession ? sourceFor(accession) : null, missing: [], error: { code: status, ...detail } });
  const fault = (status, detail = {}) => Object.assign(new Error(status), { status, detail });
  const clone = value => JSON.parse(JSON.stringify(value));

  function normalize(data, accession, checkedAt = new Date().toISOString()) {
    const key = accessionKey(accession);
    if (!key) return failure('invalid_accession', null);
    if (!data || !Array.isArray(data.data)) return failure('invalid_response', key);
    const matches = data.data.filter(row => row && accessionKey(row.accession_number) === key);
    if (!matches.length) return failure(data.data.length ? 'identity_mismatch' : 'not_found', key);
    if (matches.length !== 1) return failure('ambiguous', key);
    const row = matches[0];
    if (!Number.isSafeInteger(row.id) || row.id <= 0 || !text(row.title, 700)) return failure('invalid_response', key);
    const creator = list(row.creators).slice(0, 20).map(c => ({ name: text(c?.description, 700), role: text(c?.role, 100), provider_id: Number.isSafeInteger(c?.id) ? c.id : null })).filter(c => c.name);
    const descriptionField = ['description', 'wall_description', 'artlens_description'].find(k => text(row[k]));
    const citations = list(row.citations).slice(0, 20).map(c => ({ text: text(c?.citation, 3000), pages: text(c?.page_number, 300), url: null })).filter(c => c.text);
    // The catalog bibliography is a citation, not proof that its books or articles were read.
    const cc0 = row.share_license_status === 'CC0';
    const images = [];
    if (cc0 && row.images && typeof row.images === 'object') for (const variant of ['web', 'print']) {
      const image = row.images[variant];
      if (!image || typeof image.url !== 'string') continue;
      try {
        const u = new URL(image.url);
        if (u.origin !== 'https://openaccess-cdn.clevelandart.org' || u.username || u.password || !u.pathname.startsWith('/' + key + '/') || u.search || u.hash) continue;
        images.push({ variant, url: u.href, width: Number(image.width) > 0 ? Number(image.width) : null, height: Number(image.height) > 0 ? Number(image.height) : null, rights: 'CC0', source_url: sourceFor(key).url });
      } catch { /* Unchecked external image hosts never become cleared assets. */ }
    }
    const work = { id: 'cleveland:' + row.id, provider: 'cleveland', provider_id: row.id, accession: key, title: text(row.title, 700), creators: creator,
      creation_date: text(row.creation_date, 300), medium: text(row.technique, 1500), culture: list(row.culture).map(v=>text(v,300)).filter(Boolean).slice(0,10),
      credit: text(row.creditline,1500), description: descriptionField ? text(row[descriptionField]) : '', description_field: descriptionField || null,
      citations, images, image_rights: cc0 ? 'CC0_designated_object' : 'not_cleared', provider_image_license: text(row.share_license_status,100) || 'not_supplied',
      source_url: sourceFor(key).url, checked_at: checkedAt, research_reading_status: 'catalog_received_bibliography_not_read', publication_status: 'not_persisted' };
    const missing = [!creator.length && 'creator', !work.creation_date && 'creation_date', !work.medium && 'medium', !work.description && 'catalog_description', !citations.length && 'bibliography', !images.length && 'cleared_image'].filter(Boolean);
    return { status: 'ready', accession: key, source: sourceFor(key), work, missing, content_limits: ['museum_catalog_not_professional_criticism', 'cited_documents_not_read', 'no_title_only_work_merge', 'no_database_write'] };
  }

  async function readBounded(response, signal) {
    const declared = Number(response.headers.get('content-length') || 0);
    if (declared > MAX_BYTES) throw fault('response_too_large');
    const type = response.headers.get('content-type') || '';
    if (!/application\/(?:[\w.+-]*\+)?json\b/i.test(type)) throw fault('invalid_response');
    let body;
    if (response.body?.getReader) {
      const reader = response.body.getReader(), parts = []; let size = 0;
      try {
        while (true) {
          if (signal.aborted) throw fault('aborted');
          const { value, done } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > MAX_BYTES) { await reader.cancel(); throw fault('response_too_large'); }
          parts.push(value);
        }
      } finally { reader.releaseLock(); }
      const bytes = new Uint8Array(size); let offset = 0;
      for (const part of parts) { bytes.set(part, offset); offset += part.byteLength; }
      body = new TextDecoder().decode(bytes);
    } else { body = await response.text(); if (new TextEncoder().encode(body).byteLength > MAX_BYTES) throw fault('response_too_large'); }
    try { return JSON.parse(body); } catch { throw fault('invalid_response'); }
  }
  function createRequest(key) {
    const controller = new AbortController();
    const entry = { controller, users: 0, settled: false, timedOut: false, promise: null };
    const endpoint = new URL(ENDPOINT); endpoint.search = new URLSearchParams({ accession_number: key, limit: '10' }).toString();
    const hardTimer = setTimeout(() => { entry.timedOut = true; controller.abort(); }, 15000);
    entry.promise = (async () => {
      try {
        const response = await fetch(endpoint.href, { mode: 'cors', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' }, signal: controller.signal });
        if (!response.ok) throw fault(response.status === 429 ? 'rate_limited' : 'provider_error', { http_status: response.status });
        const result = normalize(await readBounded(response, controller.signal), key);
        result.retrieval = { mode: 'api_response', cache_ttl_ms: TTL };
        if (result.status === 'ready') {
          cache.set(key, { expires: Date.now() + TTL, result });
          while (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value);
        }
        return result;
      } catch (error) { return failure(entry.timedOut ? 'timeout' : controller.signal.aborted ? 'aborted' : error.status || 'network_error', key, error.detail || {}); }
      finally { clearTimeout(hardTimer); entry.settled = true; if (inflight.get(key) === entry) inflight.delete(key); }
    })();
    inflight.set(key, entry); return entry;
  }
  function lookup(accession, options = {}) {
    const key = accessionKey(accession);
    if (!key) return Promise.resolve(failure('invalid_accession', null));
    const signal = options.signal;
    if (signal?.aborted) return Promise.resolve(failure('aborted', key));
    const cached = cache.get(key);
    if (cached?.expires > Date.now()) { const result=clone(cached.result); result.retrieval={mode:'memory_cache',cache_ttl_ms:TTL}; return Promise.resolve(result); }
    if (cached) cache.delete(key);
    const timeout = Number.isFinite(options.timeoutMs) ? Math.max(250,Math.min(15000,options.timeoutMs)) : 6500;
    const current = inflight.get(key);
    if ((!current || current.controller.signal.aborted) && inflight.size >= 6) return Promise.resolve(failure('busy',key));
    const entry = current && !current.controller.signal.aborted ? current : createRequest(key);
    ++entry.users;
    return new Promise(resolve => {
      let finished = false, timer;
      const finish = result => {
        if (finished) return;
        finished = true; clearTimeout(timer); signal?.removeEventListener('abort', abort); --entry.users;
        if (!entry.users && !entry.settled) { entry.controller.abort(); if (inflight.get(key) === entry) inflight.delete(key); }
        resolve(clone(result));
      };
      const abort = () => finish(failure('aborted',key));
      signal?.addEventListener('abort',abort,{once:true});
      // Close the gap if cancellation occurred while this subscriber was attached.
      if (signal?.aborted) return abort();
      timer = setTimeout(() => finish(failure('timeout',key)),timeout);
      entry.promise.then(finish);
    });
  }
  function render(host, result, options = {}) {
    if (!host) return;
    const zh = options.language ? options.language === 'zh' : window.DaytoneLanguage?.get?.() === 'zh';
    const say = (cn,en) => zh ? cn : en;
    const el = (tag, value) => { const node = document.createElement(tag); node.textContent = value; return node; };
    const link = (label,url) => { const a=el('a',label); try { const u=new URL(url); if (['https://www.clevelandart.org','https://clevelandart.org'].includes(u.origin) && !u.username && !u.password) a.href=u.href; } catch { /* No unvalidated external links. */ } a.target='_blank'; a.rel='noopener noreferrer'; return a; };
    host.replaceChildren(); host.hidden = false; host.dataset.museumStatus=result.status;
    host.append(el('h3',say('馆藏资料','Museum record')));
    if (result.status !== 'ready') {
      const message=messages[result.status] || messages.provider_error;
      const p=el('p',message[zh?0:1]); p.setAttribute('role',result.status==='loading'?'status':'alert'); host.append(p);
      if (result.source) host.append(link(say('打开馆藏原始记录 ↗','Open original museum record ↗'),result.source.url));
      if (['timeout','network_error','rate_limited','provider_error','invalid_response','response_too_large','busy'].includes(result.status) && typeof options.onRetry==='function') { const retry=el('button',say('重新读取','Retry museum lookup')); retry.type='button'; retry.addEventListener('click',options.onRetry); host.append(retry); }
      return;
    }
    const work=result.work;
    host.append(el('h4',work.title),el('p',[...work.creators.map(c=>c.name),work.creation_date,work.medium,...work.culture].filter(Boolean).join(' · ')));
    host.append(el('p',work.description || say('馆藏记录没有提供作品说明。','The catalog provides no description.')));
    host.append(el('p',say('以上为博物馆目录说明，属于机构资料；不是专业评论或用户观点。','This is institutional museum catalog information, rather than professional criticism or a member opinion.')));
    if (work.citations.length) {
      const details=el('details',''); details.append(el('summary',say('馆方列出的文献（尚未读取）','Museum bibliography (not yet read)')));
      const ul=el('ul','');
      for (const item of work.citations) ul.append(el('li',[item.text,item.pages].filter(Boolean).join(' · ')));
      details.append(ul);host.append(details);
    }
    const missingNames={creator:['作者','creator'],creation_date:['年代','date'],medium:['媒介','medium'],catalog_description:['目录说明','catalog description'],bibliography:['参考文献','bibliography'],cleared_image:['已核许可的图片','cleared image']};
    if(result.missing.length)host.append(el('p',say('记录缺少：','Record missing: ')+result.missing.map(k=>missingNames[k]?.[zh?0:1]||k).join(' · ')));
    host.append(el('small',say('馆藏号 ','Accession ')+work.accession+' · '+say('集合数据 CC0；图片许可：','Collection data CC0; image status: ')+work.provider_image_license));
    if(work.credit)host.append(el('p',work.credit));
    const credit=el('p','');credit.append(link('Cleveland Museum of Art ↗',result.source.url),' · ',link(say('开放使用政策 ↗','Open access policy ↗'),POLICY));host.append(credit);
    const acquired=el('small',say('资料取得时间：','Record retrieved: ')); const time=el('time',work.checked_at); time.dateTime=work.checked_at; acquired.append(time);
    if(result.retrieval?.mode==='memory_cache') acquired.append(say(' · 五分钟内的临时缓存',' · temporary cache, at most five minutes'));
    host.append(acquired);
    // No image element is mounted here. The caller may opt into a returned CC0-qualified URL.
  }
  async function mount(host, accession, options = {}) {
    if (!host) return failure('invalid_response',accessionKey(accession));
    const token={}; mounts.set(host,token);
    render(host,{status:'loading',source:accessionKey(accession)?sourceFor(accessionKey(accession)):null},options);
    const result=await lookup(accession,options);
    const onRetry=()=>{ if(mounts.get(host)===token && host.isConnected!==false && !options.signal?.aborted) return mount(host,accession,options); };
    if(mounts.get(host)===token && host.isConnected!==false)render(host,result,{...options,onRetry});
    return result;
  }
  window.AilleursMuseumResearch = Object.freeze({ lookup, normalize, render, mount });
})();
