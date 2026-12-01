/* Standalone study shares the existing authenticated session; contains no server secret. */
const client=window.supabase?.createClient&&window.DAYTONE_CONFIG?window.supabase.createClient(window.DAYTONE_CONFIG.supabaseUrl,window.DAYTONE_CONFIG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true}}):null;
function el(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
window.DaytoneLanguage={get:()=>document.documentElement.lang.startsWith('zh')?'zh':'en'};
