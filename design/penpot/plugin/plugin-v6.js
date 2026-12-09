console.log('Myfolio plugin v6 started');
try {
  const p = penpot.createPage();
  p.name = '00 · Myfolio · Design System';
  penpot.openPage(p).then(() => {
    const b = penpot.createBoard();
    b.name = 'Foundations · Light + Dark'; b.resize(1440, 1000); b.x = 0; b.y = 0;
    b.fills = [{fillColor:'#F5F6F8'}]; p.root.appendChild(b);
    const r = penpot.createRectangle(); r.name='Token / Light / Surface'; r.x=48; r.y=90; r.resize(560,300); r.fills=[{fillColor:'#FFFFFF'}]; r.borderRadius=18; b.appendChild(r);
    const t = penpot.createText('MYFOLIO · DESIGN SYSTEM'); t.name='Heading / editable text'; t.x=76; t.y=120; t.resize(620,50); t.fontFamily='Inter'; t.fontSize='28'; t.fontWeight='700'; t.fills=[{fillColor:'#20242C'}]; b.appendChild(t);
    const d = penpot.createRectangle(); d.name='Token / Dark / Surface'; d.x=680; d.y=90; d.resize(560,300); d.fills=[{fillColor:'#191D24'}]; d.borderRadius=18; b.appendChild(d);
    const dt = penpot.createText('DARK · #111318 / #191D24 / #4EAA91'); dt.name='Heading / Dark tokens'; dt.x=710; dt.y=120; dt.resize(500,50); dt.fontFamily='Inter'; dt.fontSize='20'; dt.fills=[{fillColor:'#F5F6F8'}]; b.appendChild(dt);
    const fa = penpot.createText('هویت حرفه‌ای · مسیر شغلی · پروژه‌ها'); fa.name='Persian / editable RTL'; fa.x=710; fa.y=190; fa.resize(500,60); fa.fontFamily='Vazirmatn'; fa.fontSize='18'; fa.direction='rtl'; fa.align='right'; fa.fills=[{fillColor:'#4EAA91'}]; b.appendChild(fa);
    console.log('Myfolio v6 first board created');
  }).catch(e => console.error('openPage failed',e));
} catch(e) { console.error('Myfolio v6 error', e); }
