/* Load the shared header template from index.html on every page. */
(async function(){const target=document.getElementById('site-header');if(!target)return;try{
const r=await fetch('/index.html',{cache:'no-cache'});if(!r.ok)throw new Error('Header source unavailable');
const source=await r.text();const doc=new DOMParser().parseFromString(source,'text/html');
const template=doc.getElementById('shared-site-header');if(!template)throw new Error('Shared header template missing');
target.replaceChildren(template.content.cloneNode(true));
}catch(e){console.error(e);target.innerHTML='<header class="site-header"><div class="header-inner"><a class="brand" href="/">RAM150 GPS Help</a><nav><a class="nav-button" href="#">Update Now</a><a class="nav-button" href="#">Login Now</a><a class="nav-button" href="#">Get Support</a></nav></div></header>';}})();