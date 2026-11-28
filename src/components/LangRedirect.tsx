import { ROUTES } from '@/i18n/site'

/*
 * Language by browser: the site exists in French (/), English (/en) and Spanish (/es),
 * with the original's own texts. On first visit the visitor is sent to the same page in
 * their browser's language (French, English or Spanish; any other language gets English).
 * Picking a flag in the menu stores that choice, which then wins over the browser language.
 * Runs as an inline script in <head>, before the page paints, so there is no flash.
 */
const KEY = 'hl-lang'

export function rememberLang(lang: string) {
  try { localStorage.setItem(KEY, lang) } catch { /* storage unavailable: browser language keeps deciding */ }
}

const script = `(function(){
  var R=${JSON.stringify(ROUTES)};
  var path=location.pathname.replace(/\\/?$/,'/');
  var cur=null,page=null;
  for(var l in R){for(var p in R[l]){if(R[l][p]===path){cur=l;page=p}}}
  if(!cur)return;
  document.documentElement.lang=cur;
  var want=null;
  try{want=localStorage.getItem('${KEY}')}catch(e){}
  if(!R[want]){
    var list=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
    for(var i=0;i<list.length&&!R[want];i++){var c=String(list[i]).slice(0,2).toLowerCase();if(R[c])want=c}
    if(!R[want])want='en';
  }
  if(want!==cur)location.replace(R[want][page]+location.search+location.hash);
})();`

export default function LangRedirect() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
