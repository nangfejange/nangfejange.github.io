(()=>{const send=(event,channel)=>{(window.dataLayer=window.dataLayer||[]).push({event,channel})};
window.addEventListener('check_complete',()=>send('check_complete','self_check'));
document.addEventListener('click',e=>{let a=e.target.closest('a[href]');if(!a)return;let channel=a.protocol==='tel:'?'phone':a.protocol==='sms:'?'sms':a.hostname==='pf.kakao.com'&&a.pathname.endsWith('/chat')?'kakao':'';if(channel)send('consult_click',channel)},true);
send('site_view',location.pathname==='/'?'home':'guide')})();