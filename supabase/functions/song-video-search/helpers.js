export function normal(value) {
  return String(value || '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}
export function plainText(value){return String(value||'').replace(/&(?:amp|quot|apos|lt|gt|#39|#34);/g,token=>({'&amp;':'&','&quot;':'"','&apos;':"'",'&#39;':"'",'&#34;':'"','&lt;':'<','&gt;':'>'}[token]));}
const artistAliases = {
  fayewong: ['王菲'], 王菲: ['Faye Wong'], beyond: ['Beyond'],
  mfdoom: ['DOOM'],
};
export function rankVideos(rows, title, artist, kind = 'song') {
  const wanted = normal(title), performer = normal(artist.replace(/\s+(?:feat\.?|ft\.?|featuring)\s+.*/i, ''));
  const aliases = [performer, ...(artistAliases[performer] || []).map(normal)].filter(Boolean);
  const variants = /remix|cover|karaoke|伴奏|翻唱|reaction|tutorial/i;
  const seen = new Set();
  return rows.filter(row => {
    if (!/^[\w-]{11}$/.test(row.id) || seen.has(row.id)) return false;
    seen.add(row.id);
    const text = normal(row.title), source = normal(row.channel);
    if (!wanted || !text.includes(wanted)) return false;
    if (aliases.length && !aliases.some(name => text.includes(name) || source.includes(name))) return false;
    if (variants.test(row.title) && !variants.test(title)) return false;
    return true;
  }).map(row => {
    const official = /official|vevo|官方/i.test(row.title + ' ' + row.channel);
    const audio = /audio|音源/i.test(row.title), live = /\blive\b|现场|現場/i.test(row.title);
    const album = /full album|完整专辑|完整專輯/i.test(row.title);
    return { ...row, kind: live ? 'Live performance' : album ? 'Album video' : audio ? 'Audio' : /music video|official video|\bmv\b/i.test(row.title) ? 'Music video' : 'Video',
      score: (official ? 8 : 0) + (audio ? 2 : 0) - (live ? 3 : 0) + (kind === 'album' && album ? 8 : 0) };
  }).sort((a, b) => b.score - a.score).slice(0, 3).map(({score, ...row}) => row);
}

// Return only an allowlisted diagnosis, never a provider message or request URL.
export function providerFailure(body) {
  const reasons=(body?.error?.errors||[]).map(item=>item.reason);
  const details=(body?.error?.details||[]).map(item=>item.reason);
  if(reasons.some(value=>['quotaExceeded','dailyLimitExceeded'].includes(value)))return 'quota_exceeded';
  if([...reasons,...details].some(value=>['keyInvalid','accessNotConfigured','ipRefererBlocked','API_KEY_INVALID','API_KEY_SERVICE_BLOCKED','API_KEY_HTTP_REFERRER_BLOCKED','SERVICE_DISABLED'].includes(value)))return 'invalid_configuration';
  return 'provider_unavailable';
}
