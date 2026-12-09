console.log('MYFOLIO V7 START');
// Penpot's legacy child ordering can place later content underneath card backgrounds.
// Keep appends in natural z-order so labels, media badges and form values stay visible.
penpot.flags.naturalChildOrdering = true;
const C = {
  dark:{bg:'#111318',surface:'#191D24',elev:'#202630',text:'#F5F6F8',muted:'#A6ACB7',border:'#303641',accent:'#4EAA91',soft:'#213A35',warn:'#E6B86A',danger:'#D87575'},
  light:{bg:'#F5F6F8',surface:'#FFFFFF',elev:'#ECEFF3',text:'#20242C',muted:'#626975',border:'#E0E4E9',accent:'#398F78',soft:'#E4F1ED',warn:'#9A6B18',danger:'#BD5454'}
};
const TYPE = ['Project','Experience','Certificate','Education','Achievement','Open Source','Article'];
const TYPEFA = ['پروژه','تجربه','گواهی','تحصیل','دستاورد','متن‌باز','مقاله'];
let page, xCursor=0, yCursor=0, pageMaxH=0, activeStep='plugin startup';
function rect(parent,x,y,w,h,fill,r=12,stroke=null,name='Surface'){
  // Penpot stores child geometry in canvas coordinates, even when appended to a board.
  const ox=parent.x||0,oy=parent.y||0;
  activeStep='rectangle name · '+name; const s=penpot.createRectangle(); s.name=name; s.x=ox+x; s.y=oy+y; s.resize(w,h); activeStep='rectangle fill · '+name; s.fills=[{fillColor:fill}];
  if(r) s.borderRadius=r; if(stroke) s.strokes=[{strokeColor:stroke,strokeWidth:1}]; activeStep='append rectangle · '+name; parent.appendChild(s); return s;
}
function ellipse(parent,x,y,w,h,fill,name='Node'){
  const s=penpot.createEllipse(); s.name=name; s.x=(parent.x||0)+x; s.y=(parent.y||0)+y; s.resize(w,h); s.fills=[{fillColor:fill}]; parent.appendChild(s); return s;
}
function orbit(parent,x,y,w,h,color,width=2,name='Orbit'){
 const s=penpot.createEllipse();s.name=name;s.x=(parent.x||0)+x;s.y=(parent.y||0)+y;s.resize(w,h);s.fills=[];s.strokes=[{strokeColor:color,strokeWidth:width}];parent.appendChild(s);return s;
}
function txt(parent,label,x,y,w,size,color,opts={}){
  const s=penpot.createText(String(label)); activeStep='text name · '+(opts.name||String(label).slice(0,48)); s.name=opts.name||String(label).slice(0,48); s.x=(parent.x||0)+x; s.y=(parent.y||0)+y; s.resize(w,opts.h||Math.ceil(size*1.65));
  s.fontFamily=opts.fa?'Vazirmatn':'Inter'; s.fontSize=String(size); s.fontWeight=String(opts.weight||400); s.fills=[{fillColor:color}];
  s.align=opts.align||(opts.fa?'right':'left'); s.direction=opts.fa?'rtl':'ltr'; s.growType='auto-height'; parent.appendChild(s); return s;
}
function line(parent,x,y,w,color){ return rect(parent,x,y,w,1,color,0,null,'Divider'); }
function pill(parent,label,x,y,w,color,bg,t){rect(parent,x,y,w,28,bg,14,null,'Badge');txt(parent,label,x+9,y+5,w-18,11,color,{weight:600,fa:t});}
function button(parent,label,x,y,w,c,kind='primary',fa=false){
 const bg=kind==='primary'?c.accent:c.surface, fg=kind==='primary'?(c===C.dark?'#111318':'#FFFFFF'):c.text;
 rect(parent,x,y,w,42,bg,10,kind==='primary'?null:c.border,'Button / '+kind); txt(parent,label,x+10,y+11,w-20,13,fg,{weight:600,align:'center',fa});
}
function card(parent,x,y,w,h,c,name='Card'){rect(parent,x,y,w,h,c.surface,14,c.border,name);}
function frame(title,w,h,c,rtl=false){
 activeStep='create board · '+title; const b=penpot.createBoard(); activeStep='board name · '+title; b.name=title; b.resize(w,h); b.x=xCursor; b.y=yCursor; activeStep='board fill · '+title; b.fills=[{fillColor:c.bg}]; activeStep='append board · '+title; page.root.appendChild(b);
 xCursor += w+80; pageMaxH=Math.max(pageMaxH,h);
 if(xCursor>5000){xCursor=0;yCursor+=pageMaxH+120;pageMaxH=0;}
 return b;
}
function header(b,w,c,fa=false,admin=false){
 txt(b,admin?'MYFOLIO / CMS':'MYFOLIO',32,68,170,15,c.text,{weight:700});
 const links=admin?(fa?['نمای کلی','پروفایل','پست‌ها','رسانه','تنظیمات']:['Overview','Profile','Posts','Media','Settings']):(fa?['درباره','مسیر حرفه‌ای','پروژه‌ها','ارتباط']:['About','Journey','Projects','Contact']);
 let xx=w-(admin?650:820); links.forEach((v,i)=>{txt(b,v,xx,70,78,12,i===0?c.accent:c.muted,{weight:i===0?600:400,fa});xx+=82;});
 pill(b,fa?'FA':'EN',w-176,65,52,c.text,c.elev,false);pill(b,'◐',w-116,65,42,c.text,c.elev,false);
 if(!admin){button(b,fa?'رزومه':'Résumé',w-350,58,136,c,'secondary',fa);}
}
function adminSidebar(b,h,c,fa,active='Dashboard'){
 const x=fa?1188:0, nav=fa?navFa:navEn;
 rect(b,x,0,252,h,c.surface,0,c.border,'CMS sidebar / '+(fa?'RTL':'LTR'));
 txt(b,'MYFOLIO / CMS',x+20,28,212,15,c.text,{weight:700,fa});
 nav.forEach((n,i)=>{const yy=86+i*54,isActive=(n===active)||(active==='Posts'&&i===2);if(isActive)rect(b,x+12,yy,228,42,c.soft,9,null,'Navigation / active');txt(b,n,x+26,yy+13,200,13,isActive?c.accent:c.muted,{weight:isActive?600:400,fa});});
 txt(b,fa?'مدیر · دمو':'ADMIN · DEMO',x+20,h-42,212,11,c.muted,{fa});
}
function pageTitle(b,kicker,title,sub,x,y,w,c,fa=false){
 txt(b,kicker,x,y,w,11,c.accent,{weight:700,fa}); txt(b,title,x,y+22,w,32,c.text,{weight:700,fa}); if(sub)txt(b,sub,x,y+70,w,14,c.muted,{fa,h:40});
}
function timeline(parent,x,y,w,c,fa=false,compact=false){
 const labels=fa?['۲۰۲۵','۲۰۲۴','۲۰۲۳','۲۰۲۲','۲۰۲۱','۲۰۲۰','۲۰۱۹']:['2025','2024','2023','2022','2021','2020','2019'];
 const data=fa?[
  ['پروژه','DEMO · سامانه مدیریت مطالعه موردی','طراحی تجربه جست‌وجو، ساختار محتوا و نمایش نتایج پروژه.'],
  ['تجربه','DEMO · طراح محصول، استودیو نمونه','همکاری با تیم محصول برای تحقیق، نمونه‌سازی و تحویل رابط.'],
  ['گواهی','DEMO · گواهی طراحی محصول','عنوان صادرکننده، تاریخ دریافت و پیوند اعتبارسنجی قابل ثبت است.'],
  ['تحصیل','DEMO · دوره طراحی تعامل','نمونه دوره آموزشی؛ نام موسسه و توضیحات قابل ویرایش هستند.'],
  ['دستاورد','DEMO · انتخاب در رویداد نمونه','دستاورد نمایشی با شرح کوتاه و مرجع قابل پیوند.'],
  ['متن‌باز','DEMO · مشارکت در پروژه نمونه','بهبود مستندات و رفع یک مسئله در مخزن متن‌باز.'],
  ['مقاله','DEMO · یادداشت طراحی فراگیر','مقاله نمونه با خلاصه کوتاه و پیوند مطالعه.']]:[
  ['Project','DEMO · Case study: Atlas workspace','Designed discovery, content structure and a clear project outcome.'],
  ['Experience','DEMO · Product designer, Sample Studio','Partnered with product teams across research, prototyping and delivery.'],
  ['Certificate','DEMO · Product design certificate','Issuer, completion date and a verification link can be added here.'],
  ['Education','DEMO · Interaction design course','Sample course with editable institution and learning summary.'],
  ['Achievement','DEMO · Selected for a sample showcase','A demo milestone with a short explanation and source link.'],
  ['Open Source','DEMO · Contribution to a sample project','Improved documentation and resolved an issue in an open-source repo.'],
  ['Article','DEMO · Notes on inclusive design','Sample article with a short summary and a readable link.']];
 const step=compact?112:132,cardH=compact?102:130;let yy=y; rect(parent,x+58,yy+22,2,step*6+54,c.border,1,null,'Timeline connector');
 data.forEach((d,i)=>{const cy=yy+i*step;txt(parent,labels[i],x,cy+3,46,12,c.muted,{weight:600,fa});ellipse(parent,x+50,cy+5,18,18,i===0?c.accent:c.elev,'Timeline node / '+(i===0?'Featured':'Default'));ellipse(parent,x+56,cy+11,6,6,i===0?c.bg:c.muted,'Node center');
  const cx=x+88; card(parent,cx,cy,w-(cx-x),cardH,c,'Timeline Post / '+d[0]); pill(parent,d[0],cx+14,cy+10,88,c.accent,c.soft,fa); if(i===0)pill(parent,fa?'برجسته':'Featured',cx+112,cy+10,80,c.warn,c.elev,fa);
  txt(parent,d[1],cx+14,cy+40,w-(cx-x)-28,compact?13:15,c.text,{weight:600,fa});txt(parent,d[2],cx+14,cy+(compact?66:76),w-(cx-x)-28,compact?10:12,c.muted,{fa,h:compact?30:34});
 });
}
function projectCard(parent,x,y,w,h,c,fa=false,variant=0){
 card(parent,x,y,w,h,c,'Project Card / '+['Feature','Landscape','Compact'][variant]);
 const imageH=variant===0?Math.round(h*.49):Math.round(h*.38); rect(parent,x+1,y+1,w-2,imageH,c.elev,13,null,'Project media / Demo placeholder');
 pill(parent,fa?'تصویر نمایشی':'DEMO MEDIA',x+14,y+14,108,c.muted,c.surface,fa);
 const sy=y+imageH+18; pill(parent,fa?'پروژه':'PROJECT',x+16,sy,w>360?82:76,c.accent,c.soft,fa);
 txt(parent,fa?'DEMO · عنوان پروژه':'DEMO · Project title',x+16,sy+38,w-32,18,c.text,{weight:700,fa});
 txt(parent,fa?'توضیح کوتاه و قابل ویرایش درباره مسئله، نقش و نتیجه پروژه.':'An editable summary of the problem, role and outcome.',x+16,sy+68,w-32,12,c.muted,{fa,h:40});
 txt(parent,fa?'نقش · فناوری · نتیجه نمایشی':'Role · Technology · Demo outcome',x+16,y+h-36,w-32,10,c.muted,{fa});
}
function identity(parent,x,y,w,h,c,fa=false){
 const mobile=w<500, bg=c.bg, deep=c===C.dark;
 const ink=deep?'#172124':'#E5ECEF', haze=deep?'#1B2D2D':'#E2EFEC', glow=deep?'#345A55':'#C4E4DC';
 const cardX=x+(mobile?4:18), cardY=y+(mobile?8:12), cardW=w-(mobile?8:36), cardH=h-(mobile?72:62);
 const photo=mobile?Math.min(214,cardW-46):Math.min(320,cardH-76), px=mobile?cardX+(cardW-photo)/2:(fa?cardX+cardW-photo-30:cardX+30), py=cardY+(mobile?22:30);
 const halo=ellipse(parent,px-18,py-18,photo+36,photo+36,deep?'#203B38':'#D9ECE7','Identity / Portrait light field');
 const ring=orbit(parent,px-54,py+photo*.18,photo+108,photo*.55,deep?'#5DBDA8':'#6EAA9D',3,'Identity / Tilted orbital frame'); ring.rotation=-12;
 rect(parent,px+12,py+14,photo,photo,deep?'#25343A':'#C9D7D8',mobile?20:26,null,'Portrait / Rear depth plate');
 rect(parent,px+6,py+7,photo,photo,deep?'#304047':'#D9E3E5',mobile?20:26,c.border,'Portrait / Mid depth plate');
 rect(parent,px,py,photo,photo,deep?'#26333C':'#E5EAEE',mobile?20:26,deep?'#53616B':'#CBD5DA','Portrait image / Replace with your photo');
 ellipse(parent,px+photo*.38,py+photo*.18,photo*.24,photo*.24,deep?'#A5B6B6':'#9BAFB0','Portrait placeholder / Head');
 rect(parent,px+photo*.20,py+photo*.47,photo*.60,photo*.40,deep?'#778B8C':'#829A9C',photo*.22,null,'Portrait placeholder / Shoulders');
 rect(parent,px+14,py+photo-42,photo-28,28,deep?'#182321':'#F5F8F7',14,null,'Portrait label / Placeholder');
 txt(parent,fa?'تصویر شما · جایگزین شود':'YOUR PORTRAIT · REPLACE',px+20,py+photo-35,photo-40,9,deep?'#79D0BC':'#398F78',{weight:700,align:'center',fa});
 if(!mobile){
  const planetX=cardX+cardW-270, planetY=cardY+64;
  ellipse(parent,planetX,planetY,218,218,deep?'#263E3C':'#D5E9E5','Atmosphere / Planet base');
  ellipse(parent,planetX+20,planetY+18,178,178,deep?'#355652':'#C5DFD9','Atmosphere / Planet light');
  const orbitA=orbit(parent,cardX+cardW-500,cardY+142,520,160,deep?'#4EAA91':'#398F78',3,'Atmosphere / Main orbit');orbitA.rotation=-15;
  const orbitB=orbit(parent,cardX+cardW-450,cardY+172,470,106,deep?'#344A4A':'#C3D7D5',1,'Atmosphere / Fine orbit');orbitB.rotation=-15;
  ellipse(parent,cardX+cardW-650,cardY+cardH-110,620,190,deep?'#172021':'#D6E1E3','Landscape / Distant plane');
  ellipse(parent,cardX+cardW-480,cardY+cardH-86,490,150,deep?'#11191D':'#C8D4D8','Landscape / Foreground plane');
 }
 const tx=mobile?cardX+18:(fa?cardX+cardW*.54:cardX+cardW*.44), tw=mobile?cardW-36:cardW*.46;
 const top=mobile?py+photo+38:cardY+cardH*.30;
 pill(parent,fa?'پیش‌نمایش · اطلاعات را جایگزین کنید':'PREVIEW · REPLACE WITH YOUR DETAILS',tx,top,Math.min(290,tw),deep?'#E6B86A':'#9A6B18',deep?'#2D3030':'#F4EDDF',fa);
 txt(parent,fa?'سلام، من':'Hello, I’m',tx,top+42,tw,16,deep?'#69C7AF':'#398F78',{weight:500,fa});
 txt(parent,fa?'[نام شما]':'[Your Name]',tx,top+70,tw,mobile?32:48,c.text,{weight:700,fa,h:mobile?52:70});
 txt(parent,fa?'[عنوان حرفه‌ای شما]':'[Your professional title]',tx,top+(mobile?126:142),tw,mobile?17:20,c.text,{weight:600,fa,h:mobile?32:38});
 txt(parent,fa?'[معرفی کوتاه خود را اینجا بنویسید؛ متن نمونه‌ای به‌جای سوابق واقعی درج نشده است.]':'[Write your own short introduction here. No fictional career details are included.]',tx,top+(mobile?170:190),tw,mobile?13:14,c.muted,{fa,h:mobile?58:52});
 const socialY=top+(mobile?242:264), social=['in','GH','X','@'];social.forEach((s,i)=>{ellipse(parent,tx+i*(mobile?46:50),socialY,mobile?34:38,mobile?34:38,deep?'#252C34':'#E7EBF0','Social link / Placeholder');txt(parent,s,tx+i*(mobile?46:50),socialY+9,mobile?34:38,11,c.text,{weight:700,align:'center'});});
 button(parent,fa?'شروع گفتگو':'Let’s Collaborate',tx,top+(mobile?294:318),mobile?tw:180,c,'primary',fa);
 pill(parent,fa?'وضعیت همکاری · قابل تنظیم':'AVAILABILITY · OPTIONAL',mobile?tx:tx+194,top+(mobile?350:326),mobile?tw:196,c.accent,c.soft,fa);
 if(!mobile){
  const navX=fa?cardX+cardW-36:cardX+2;rect(parent,navX,cardY+148,2,270,deep?'#35424B':'#CAD4D7',1,null,'Journey progress / track');
  for(let i=0;i<6;i++){const yy=cardY+146+i*54;ellipse(parent,navX-4,yy,10,10,i===0?c.accent:(deep?'#44515B':'#B7C6C9'),'Journey progress / '+(i+1));txt(parent,'0'+(i+1),fa?navX-48:navX+18,yy-2,28,9,i===0?c.text:c.muted,{weight:600});}
  pill(parent,fa?'به کمکت نیاز دارم':'Need My Help?',cardX+cardW-196,cardY+cardH-48,176,c.text,c.accent,fa);
 }
}
function homepage(c,fa,mobile){
 const w=mobile?390:1440,h=mobile?3700:3200,b=frame('Public / Homepage / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c,fa);
 if(mobile){
  txt(b,'MYFOLIO',20,68,150,15,c.text,{weight:700});pill(b,fa?'منو':'MENU',w-82,63,62,c.text,c.elev,fa);
  identity(b,16,112,w-32,620,c,fa);
  pageTitle(b,fa?'معرفی حرفه‌ای':'ABOUT & EXPERTISE',fa?'درباره من':'About',fa?'متن و توانمندی‌های واقعی را در این بخش وارد کنید.':'Add your own introduction and areas of work here.',20,770,w-40,c,fa);
  txt(b,fa?'[معرفی حرفه‌ای شما · متن قابل ویرایش]':'[Your editable professional introduction]',20,872,w-40,14,c.text,{fa,h:74});
  txt(b,fa?'[حوزه‌های تخصصی خود را از CMS اضافه کنید]':'[Add your own areas of expertise in the CMS]',20,954,w-40,12,c.accent,{weight:600,fa});
  pageTitle(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',fa?'روایت مسیر حرفه‌ای':'Career timeline',fa?'هر رویداد یک پست مستقل و قابل پیوند است':'Each event is a post with its own URL',20,1050,w-40,c,fa);
  let filters=fa?['همه',...TYPEFA]:['All',...TYPE];let fx=20;filters.forEach((v,i)=>{let ww=i?72:54;if(fx+ww>w-10){return;}pill(b,v,fx,1232,ww,i===0?c.bg:c.muted,i===0?c.accent:c.elev,fa);fx+=ww+6;});
  timeline(b,20,1280,w-40,c,fa,true);
  pageTitle(b,fa?'پروژه‌های منتخب':'SELECTED WORK',fa?'پروژه‌های منتخب':'Featured projects',fa?'پروژه‌های واقعی خود را با نقش و جزئیاتشان اضافه کنید.':'Add your own projects, roles and case studies.',20,2120,w-40,c,fa);
  projectCard(b,16,2220,w-32,350,c,fa,0);projectCard(b,16,2590,w-32,310,c,fa,1);
  pageTitle(b,fa?'اکنون':'NOW',fa?'در حال حاضر':'Currently',fa?'این بخش در نبود محتوا پنهان می‌شود':'Hidden when no current updates exist',20,2940,w-40,c,fa);
  card(b,16,3030,w-32,150,c);pill(b,'DEMO',32,3046,64,c.warn,c.elev,fa);txt(b,fa?'نمونه · روی پروژه‌ای در حال کار هستم':'Demo · Working on a project',32,3090,w-64,15,c.text,{weight:600,fa});txt(b,fa?'این محتوای نمونه است؛ در محصول خالی باشد، این بخش پنهان می‌شود.':'Demo content; this section is hidden when empty.',32,3122,w-64,12,c.muted,{fa});
  rect(b,0,3240,w,430,c.elev,0,null,'Footer / Mobile');txt(b,fa?'برای همکاری گفتگو کنیم':'Let’s talk about working together',20,3270,w-40,22,c.text,{weight:700,fa});button(b,fa?'شروع گفتگو':'Start a conversation',20,3330,w-40,c,'primary',fa);txt(b,'© Myfolio',20,3590,w-40,11,c.muted);
 }else{
  header(b,w,c,fa);identity(b,70,126,w-140,740,c,fa);
  pageTitle(b,fa?'درباره':'ABOUT & EXPERTISE',fa?'معرفی حرفه‌ای':'About',fa?'متن و حوزه‌های واقعی شما در چیدمان تایپوگرافیک و قابل ویرایش':'Your real introduction and focus areas in an editable editorial layout',170,930,980,c,fa);
  txt(b,fa?'[معرفی حرفه‌ای خود را اینجا بنویسید.]':'[Write your own professional introduction here.]',170,1030,900,18,c.text,{fa,h:72});
  line(b,170,1128,1100,c.border);txt(b,fa?'حوزه‌های تخصصی · از CMS قابل تعریف':'AREAS OF EXPERTISE · DEFINE IN CMS',170,1150,480,12,c.accent,{weight:700,fa});
  txt(b,fa?'[حوزه ۱]     [حوزه ۲]     [حوزه ۳]':'[Area 01]     [Area 02]     [Area 03]',170,1190,980,18,c.text,{weight:500,fa});
  pageTitle(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',fa?'روایت مسیر حرفه‌ای':'Professional journey',fa?'تجربه‌ها و دستاوردها به شکل پست‌های قابل اشتراک':'Experience and milestones as shareable posts',170,1320,980,c,fa);
  const filters=fa?['همه',...TYPEFA]:['All',...TYPE];let fx=170;filters.forEach((v,i)=>{let ww=i?112:70;pill(b,v,fx,862,ww,i===0?c.bg:c.muted,i===0?c.accent:c.elev,fa);fx+=ww+8;});
  timeline(b,260,918,850,c,fa,false);
  pageTitle(b,fa?'پروژه‌های منتخب':'SELECTED WORK',fa?'پروژه‌های منتخب':'Featured projects',fa?'نمونه‌های واقعی را با تصویر و روایت موردی نمایش دهید.':'Show real work through image-led case studies.',170,1900,780,c,fa);
  projectCard(b,170,2010,590,440,c,fa,0);projectCard(b,790,2010,480,400,c,fa,1);
  pageTitle(b,fa?'اکنون':'NOW',fa?'در حال حاضر':'Currently',fa?'بخش اختیاری؛ در حالت خالی پنهان می‌شود':'Optional section, hidden when no current updates exist',170,2500,800,c,fa);
  card(b,170,2600,1100,118,c);pill(b,'PLACEHOLDER',190,2620,108,c.warn,c.elev,fa);txt(b,fa?'[فعالیت جاری شما · این بخش اختیاری است]':'[Your current focus · optional section]',320,2625,850,15,c.text,{weight:600,fa});txt(b,fa?'در صورت خالی بودن، این بخش نمایش داده نمی‌شود.':'This section stays hidden when empty.',320,2660,850,12,c.muted,{fa});
  rect(b,0,2780,w,300,c.elev,0,null,'Footer');txt(b,fa?'همکاری را شروع کنیم':'Let’s build something meaningful',170,2820,700,25,c.text,{weight:700,fa});txt(b,fa?'برای فرصت شغلی یا همکاری پروژه‌ای پیام بدهید.':'Reach out about employment or project collaboration.',170,2865,700,14,c.muted,{fa});button(b,fa?'شروع گفتگو':'Start a conversation',1020,2835,220,c,'primary',fa);txt(b,'© Myfolio · DEMO',170,3010,500,11,c.muted);
 }
}
function projectDetail(c,fa,mobile){
 const w=mobile?390:1440,h=mobile?2950:3400,b=frame('Case Study / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c);
 const detailCopy=fa?[
  'DEMO · خلاصه: بازطراحی مسیر یافتن پروژه‌ها برای یک محصول فرضی.',
  'DEMO · مسئله: کاربران برای مقایسه گزینه‌ها و فهم تفاوت‌ها زمان زیادی صرف می‌کردند.',
  'DEMO · نقش: تحقیق، معماری اطلاعات، وایرفریم، نمونه‌سازی و تحویل طراحی.',
  'DEMO · راهکار: فیلترهای روشن، کارت‌های قابل مقایسه و حالت‌های دسترس‌پذیر.',
  'DEMO · تصاویر و جزئیات این بخش نمونه‌اند و باید جایگزین شوند.',
  'DEMO · نتیجه فرضی: زمان یافتن گزینه ۳۲٪ کمتر؛ رضایت نمونه ۴٫۸ از ۵.'
 ]:[
  'DEMO · Overview: A sample redesign of project discovery for a fictional product.',
  'DEMO · Challenge: People needed too long to compare options and understand differences.',
  'DEMO · Role: Research, information architecture, wireframes, prototyping and handoff.',
  'DEMO · Approach: Clear filters, comparable cards and accessible interaction states.',
  'DEMO · Gallery assets and annotations are samples; replace them before publishing.',
  'DEMO · Illustrative outcome: discovery time −32%; sample satisfaction 4.8 / 5.'
 ];
 if(mobile){txt(b,'MYFOLIO',20,68,150,15,c.text,{weight:700});pill(b,fa?'بازگشت':'BACK',w-90,63,70,c.text,c.elev,fa);
  pill(b,'DEMO · PROJECT',20,124,138,c.warn,c.elev,fa);txt(b,fa?'عنوان مطالعه موردی نمونه':'Demo case study title',20,174,w-40,27,c.text,{weight:700,fa});txt(b,fa?'نقش نمونه · فناوری‌های نمونه · ۲۰۲۵':'Demo role · Demo technologies · 2025',20,222,w-40,12,c.muted,{fa});txt(b,fa?'/fa/projects/demo-case-study':'/en/projects/demo-case-study',20,244,w-40,10,c.accent,{weight:600});
  rect(b,16,270,w-32,220,c.elev,14,null,'Case study cover / Demo');txt(b,fa?'تصویر پروژه · نمونه نمایشی':'PROJECT COVER · DEMO',30,366,w-60,12,c.muted,{align:'center',fa});
  button(b,fa?'اشتراک‌گذاری':'Share',20,510,110,c,'secondary',fa);pill(b,fa?'۴ دقیقه مطالعه':'4 MIN READ',w-128,516,108,c.muted,c.elev,fa);
  const sections=fa?['خلاصه پروژه','زمینه و مسئله','نقش و رویکرد','راهکار و ساختار','گالری پروژه','نتایج','مطالب مرتبط']:['Project overview','Context & challenge','Role & approach','Solution & architecture','Project gallery','Outcomes','Related posts'];let yy=590;
  sections.forEach((s,i)=>{pageTitle(b,('0'+(i+1)).slice(-2),s,detailCopy[i],20,yy,w-40,c,fa); yy+=154;if(i===2){card(b,16,yy-14,w-32,130,c);pill(b,'DEMO',30,yy,68,c.warn,c.elev,fa);txt(b,fa?'نقش · تحقیق · معماری اطلاعات · نمونه‌سازی':'Role · Research · IA · Prototyping',30,yy+40,w-60,14,c.text,{fa});yy+=160;} if(i===4){rect(b,16,yy-8,w-32,170,c.elev,14,null,'Gallery image placeholder / Demo');txt(b,'DEMO · MEDIA',26,yy+64,w-52,11,c.muted,{align:'center'});yy+=190;}if(i===5){card(b,16,yy-8,w-32,92,c);txt(b,fa?'۳۲٪ · کاهش زمان یافتن':'−32% · discovery time',28,yy+12,w-56,13,c.accent,{weight:700,fa});txt(b,fa?'۴٫۸ از ۵ · رضایت نمونه':'4.8 / 5 · sample satisfaction',28,yy+48,w-56,12,c.text,{fa});yy+=108;}});
  button(b,fa?'پروژه قبلی':'Previous project',20,h-140,160,c,'secondary',fa);button(b,fa?'پروژه بعدی':'Next project',196,h-140,174,c,'primary',fa);
 } else {
  header(b,w,c,fa);txt(b,fa?'پروژه‌ها / مطالعه موردی':'PROJECTS / CASE STUDY',170,140,800,11,c.accent,{weight:700,fa});pill(b,'DEMO · PROJECT',170,178,140,c.warn,c.elev,fa);txt(b,fa?'/fa/projects/demo-case-study':'/en/projects/demo-case-study',330,186,420,10,c.accent,{weight:600});
  txt(b,fa?'عنوان مطالعه موردی نمونه':'A sample case study title',170,228,1040,38,c.text,{weight:700,fa});txt(b,fa?'نقش نمونه · فناوری‌های نمونه · ۲۰۲۵':'Demo role · Demo technologies · 2025',170,288,900,15,c.muted,{fa});
  rect(b,170,350,1100,370,c.elev,16,null,'Case study hero / Demo media');txt(b,fa?'تصویر شاخص پروژه · محتوای نمایشی':'PROJECT HERO · DEMO MEDIA',170,515,1100,14,c.muted,{align:'center',fa});
  button(b,fa?'اشتراک‌گذاری':'Share',170,744,130,c,'secondary',fa);pill(b,fa?'۴ دقیقه مطالعه':'4 MIN READ',1120,750,142,c.muted,c.elev,fa);
  card(b,170,810,270,920,c);txt(b,fa?'در این صفحه':'ON THIS PAGE',190,830,230,12,c.accent,{weight:700,fa});
  const sections=fa?['خلاصه پروژه','زمینه و مسئله','نقش و رویکرد','راهکار و ساختار','گالری پروژه','نتایج','مطالب مرتبط']:['Project overview','Context & challenge','Role & approach','Solution & architecture','Project gallery','Outcomes','Related posts'];sections.forEach((s,i)=>txt(b,s,190,876+i*44,220,12,i===0?c.text:c.muted,{fa}));
  let yy=810;sections.slice(0,6).forEach((s,i)=>{pageTitle(b,('0'+(i+1)).slice(-2),s,detailCopy[i],490,yy,720,c,fa);yy+=128;if(i===2){card(b,490,yy-10,720,128,c);pill(b,'DEMO',510,yy+8,68,c.warn,c.elev,fa);txt(b,fa?'نقش · تحقیق · معماری اطلاعات · نمونه‌سازی':'Role · Research · IA · Prototyping',510,yy+48,670,14,c.text,{fa});yy+=150;}if(i===4){rect(b,490,yy-8,720,180,c.elev,14,null,'Gallery image placeholder / Demo');txt(b,'DEMO · MEDIA',490,yy+74,720,12,c.muted,{align:'center'});yy+=196;}if(i===5){card(b,490,yy-4,720,90,c);txt(b,fa?'۳۲٪ · کاهش زمان یافتن':'−32% · discovery time',514,yy+16,330,13,c.accent,{weight:700,fa});txt(b,fa?'۴٫۸ از ۵ · رضایت نمونه':'4.8 / 5 · sample satisfaction',870,yy+16,320,13,c.text,{weight:600,fa});yy+=108;}});
  txt(b,fa?'مطالب مرتبط':'RELATED POSTS',490,yy+4,700,11,c.accent,{weight:700,fa});projectCard(b,490,yy+36,340,270,c,fa,2);projectCard(b,850,yy+36,340,270,c,fa,2);
 }
}
function interactionState(c,fa,mobile,kind){
 const w=mobile?390:1440,h=mobile?844:920,b=frame('Public / Interaction / '+kind+' / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c);
 if(mobile){txt(b,'MYFOLIO',20,28,150,15,c.text,{weight:700});pill(b,fa?'بستن':'CLOSE',w-82,23,62,c.text,c.elev,fa);card(b,16,92,w-32,250,c);txt(b,fa?'[هویت حرفه‌ای شما]':'[Your professional identity]',32,118,w-64,21,c.text,{weight:700,fa});txt(b,'DEMO · REPLACE WITH YOUR CONTENT',32,164,w-64,11,c.warn,{weight:700,fa});
  if(kind==='Contact bottom sheet'){
   rect(b,0,410,w,434,c.surface,20,c.border,'Contact bottom sheet / '+(fa?'RTL':'LTR'));txt(b,fa?'برای همکاری گفتگو کنیم':'Let’s talk about working together',20,436,w-40,20,c.text,{weight:700,fa});txt(b,fa?'فرصت شغلی یا پروژه‌ای؟ پیام بگذارید.':'Employment or project collaboration?',20,474,w-40,12,c.muted,{fa});
   ['Name / نام','Email / ایمیل','Message / پیام'].forEach((v,i)=>{txt(b,v,20,520+i*72,w-40,10,c.muted,{fa});rect(b,20,540+i*72,w-40,i===2?54:38,c.bg,8,c.border,'Contact form / '+v);});button(b,fa?'ارسال پیام':'Send message',20,770,w-40,c,'primary',fa);
  }else{
   rect(b,0,0,w,h,c.bg,0,null,'Responsive navigation sheet');txt(b,'MYFOLIO',20,28,150,15,c.text,{weight:700});pill(b,fa?'بستن':'CLOSE',w-82,23,62,c.text,c.elev,fa);line(b,20,72,w-40,c.border);
   (fa?['درباره و تخصص','مسیر حرفه‌ای','پروژه‌های منتخب','اکنون','ارتباط']:['About & expertise','Professional journey','Featured projects','Currently','Contact']).forEach((v,i)=>{txt(b,v,20,112+i*68,w-40,18,c.text,{weight:600,fa});line(b,20,154+i*68,w-40,c.border);});
   txt(b,fa?'زبان':'LANGUAGE',20,490,w-40,10,c.muted,{weight:700,fa});pill(b,'FA · فارسی',20,516,126,c.accent,c.soft,true);pill(b,'EN · English',160,516,136,c.muted,c.elev,false);
   txt(b,fa?'ظاهر':'APPEARANCE',20,570,w-40,10,c.muted,{weight:700,fa});pill(b,fa?'روشن':'Light',20,596,90,c.muted,c.elev,fa);pill(b,fa?'تیره':'Dark',120,596,90,c.muted,c.elev,fa);pill(b,fa?'سیستم':'System',220,596,100,c.accent,c.soft,fa);
  }
 }else{
  header(b,w,c,fa);card(b,150,130,w-300,420,c);txt(b,fa?'[هویت حرفه‌ای شما]':'[Your professional identity]',190,170,700,34,c.text,{weight:700,fa});txt(b,'DEMO · REPLACE WITH YOUR CONTENT',190,224,620,12,c.warn,{weight:700,fa});rect(b,190,290,740,190,c.elev,14,null,'Background page content');
  const dx=fa?40:w-470;rect(b,dx,90,430,810,c.surface,18,c.border,'Contact drawer / '+(fa?'RTL':'LTR'));pill(b,fa?'فرم ارتباط':'CONTACT FORM',dx+24,116,132,c.accent,c.soft,fa);txt(b,fa?'برای همکاری گفتگو کنیم':'Let’s talk about working together',dx+24,164,382,22,c.text,{weight:700,fa});txt(b,fa?'اطلاعات تماس در پروفایل مدیریت می‌شود.':'Your contact details are managed in Profile.',dx+24,204,382,12,c.muted,{fa});
  ['Name / نام','Email / ایمیل','Collaboration type / نوع همکاری','Message / پیام'].forEach((v,i)=>{txt(b,v,dx+24,250+i*108,382,10,c.muted,{fa});rect(b,dx+24,270+i*108,382,i===3?84:48,c.bg,8,c.border,'Contact field / '+v);});button(b,fa?'ارسال پیام':'Send message',dx+24,730,382,c,'primary',fa);
 }
}
const navEn=['Dashboard','Profile','Posts & timeline','Categories & tags','Skills & technologies','Media library','Messages','SEO & settings','Content preview'];
const navFa=['داشبورد','پروفایل','پست‌ها و تایم‌لاین','دسته‌بندی و برچسب','مهارت‌ها و فناوری‌ها','کتابخانه رسانه','پیام‌ها','سئو و تنظیمات','پیش‌نمایش محتوا'];
function cms(c,fa,view,mobile=false){
 const w=mobile?820:1440,h=mobile?1180:1000,b=frame('CMS / '+view+' / '+(mobile?'Tablet':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c);
 const nav=fa?navFa:navEn;
 if(mobile){rect(b,0,0,w,72,c.surface,0,c.border,'Responsive top bar');txt(b,'MYFOLIO CMS',22,25,200,14,c.text,{weight:700});pill(b,fa?'منو':'MENU',w-100,18,78,c.text,c.elev,fa);}
 else adminSidebar(b,h,c,fa,view);
 const ox=mobile?24:(fa?28:284),ow=mobile?w-48:1128; txt(b,fa?({Dashboard:'داشبورد',Profile:'پروفایل',Posts:'پست‌ها و تایم‌لاین',Categories:'دسته‌بندی و برچسب‌ها',Skills:'مهارت‌ها و فناوری‌ها',Media:'کتابخانه رسانه',Messages:'پیام‌ها',SEO:'سئو و تنظیمات',Preview:'پیش‌نمایش محتوا'}[view]||view):view,ox,mobile?98:34,ow*.7,24,c.text,{weight:700,fa});pill(b,fa?'FA / EN':'EN / FA',ox+ow-100,mobile?96:32,96,c.muted,c.elev,fa);
 const titles={Dashboard:fa?'نمای کلی وضعیت سایت':'A concise view of site activity and content health',Profile:fa?'مدیریت هویت حرفه‌ای و اطلاعات تماس':'Manage identity, contact and availability',Posts:fa?'تایم‌لاین از پست‌ها ساخته می‌شود؛ بدون ماژول مستقل':'Timeline is driven by posts, without a separate module',Categories:fa?'ساختاردهی به دسته‌بندی و برچسب‌ها':'Organize categories and tags',Skills:fa?'گروه‌بندی توانمندی‌ها و فناوری‌ها':'Group expertise and technologies',Media:fa?'مدیریت فایل‌ها و تصاویر':'Manage files and images',Messages:fa?'پیگیری درخواست‌های همکاری':'Review collaboration messages',SEO:fa?'تنظیمات انتشار، زبان و نمایه‌سازی':'Publishing, language and indexing settings',Preview:fa?'بررسی صفحه قبل از انتشار':'Review a page before publishing'};
 txt(b,titles[view]||titles.Dashboard,ox,mobile?132:74,ow,13,c.muted,{fa});
 const top=mobile?200:148;
 if(view==='Dashboard'){
  const stats=fa?['پست منتشرشده','پیش‌نویس','پیام جدید']:['Published posts','Drafts','New messages']; stats.forEach((s,i)=>{const xx=ox+i*(ow/3);card(b,xx,top,ow/3-14,126,c);txt(b,s,xx+16,top+18,ow/3-42,12,c.muted,{fa});txt(b,['12','04','03'][i],xx+16,top+52,ow/3-42,28,c.text,{weight:700});pill(b,'DEMO DATA',xx+16,top+88,102,c.warn,c.elev,fa);});
  card(b,ox,top+150,ow*.64,360,c);txt(b,fa?'فعالیت محتوا':'Content activity',ox+18,top+170,ow*.6,15,c.text,{weight:600,fa});
  for(let i=0;i<5;i++){line(b,ox+20,top+220+i*48,ow*.58,c.border);txt(b,fa?['پروژه نمونه','تجربه نمونه','مقاله نمونه','تحصیل نمونه','دستاورد نمونه'][i]:['Demo project','Demo experience','Demo article','Demo education','Demo achievement'][i],ox+24,top+234+i*48,ow*.44,12,c.text,{fa});pill(b,'DEMO',ox+ow*.49,top+228+i*48,70,c.warn,c.elev,fa);}
  card(b,ox+ow*.67,top+150,ow*.33,360,c);txt(b,fa?'چک‌لیست پروفایل':'Profile completeness',ox+ow*.67+18,top+170,ow*.3,14,c.text,{weight:600,fa});txt(b,'68%',ox+ow*.67+18,top+226,180,34,c.accent,{weight:700});txt(b,fa?'تصویر، معرفی و رزومه را تکمیل کنید':'Complete photo, intro and résumé',ox+ow*.67+18,top+282,ow*.28,12,c.muted,{fa,h:42});button(b,fa?'ویرایش پروفایل':'Edit profile',ox+ow*.67+18,top+438,170,c,'secondary',fa);
 } else if(view==='Posts'){
  button(b,fa?'افزودن پست':'New post',ox+ow-170,top-4,164,c,'primary',fa);
  card(b,ox,top+54,ow,62,c);txt(b,fa?'جستجو در عنوان‌ها…':'Search posts…',ox+16,top+76,ow*.4,12,c.muted,{fa});pill(b,fa?'همه انواع':'All types',ox+ow*.48,top+70,120,c.muted,c.elev,fa);pill(b,fa?'وضعیت':'Status',ox+ow*.64,top+70,102,c.muted,c.elev,fa);
  card(b,ox,top+136,ow,492,c); const cols=fa?['پست / عنوان','نوع','زبان','تایم‌لاین','ترتیب','وضعیت']:['Post / title','Type','Locale','In timeline','Sort order','Status'];let widths=[.34,.16,.12,.15,.1,.13],cx=ox+14;cols.forEach((v,i)=>{txt(b,v,cx,top+154,ow*widths[i],11,c.muted,{weight:600,fa});cx+=ow*widths[i];});
  for(let r=0;r<7;r++){let yy=top+192+r*62;line(b,ox+12,yy-10,ow-24,c.border);txt(b,fa?['DEMO · مطالعه موردی','DEMO · تجربه حرفه‌ای','DEMO · گواهی','DEMO · تحصیل','DEMO · دستاورد','DEMO · مشارکت متن‌باز','DEMO · مقاله'][r]:['DEMO · Case study','DEMO · Experience','DEMO · Certificate','DEMO · Education','DEMO · Achievement','DEMO · Open Source','DEMO · Article'][r],ox+14,yy,ow*.32,11,c.text,{fa});pill(b,(fa?TYPEFA:TYPE)[r],ox+ow*.35,yy-6,ow*.13,c.accent,c.soft,fa);txt(b,r%2?'FA + EN':'EN',ox+ow*.53,yy,ow*.1,11,c.muted);pill(b,'●',ox+ow*.66,yy-6,34,r===2?c.muted:c.accent,r===2?c.elev:c.soft);txt(b,String((r+1)*10),ox+ow*.83,yy,60,11,c.muted);pill(b,fa?'پیش‌نویس':'Draft',ox+ow*.89,yy-6,70,c.warn,c.elev,fa);}
  txt(b,fa?'نمایش فیلدهای Post: show_in_timeline و sort_order · مرتب‌سازی دستی یا زمانی':'Post fields: show_in_timeline and sort_order · manual or chronological order',ox,top+654,ow,12,c.accent,{weight:600,fa});
 } else if(view==='Profile'){
  card(b,ox,top,ow*.7,620,c);txt(b,fa?'اطلاعات پایه':'Identity',ox+20,top+20,ow*.65,15,c.text,{weight:600,fa});
  const fields=fa?['نام نمایشی','عنوان حرفه‌ای','مکان','وضعیت همکاری','معرفی کوتاه','پیوند رزومه']:['Display name','Professional title','Location','Availability','Short introduction','Résumé URL'];fields.forEach((f,i)=>{let yy=top+66+i*78;txt(b,f,ox+20,yy,ow*.28,11,c.muted,{fa});rect(b,ox+20,yy+22,ow*.64,40,c.bg,8,c.border,'Form field / '+f);txt(b,i<2?'[PLACEHOLDER · EDIT ME]':'[Optional · editable]',ox+34,yy+34,ow*.6,11,c.text,{fa});});
  card(b,ox+ow*.73,top,ow*.27,240,c);txt(b,fa?'تصویر پروفایل':'Profile photo',ox+ow*.73+18,top+18,ow*.24,14,c.text,{weight:600,fa});rect(b,ox+ow*.73+18,top+60,ow*.24,128,c.elev,12,null,'Portrait placeholder');txt(b,'DEMO',ox+ow*.73+18,top+112,ow*.24,11,c.muted,{align:'center'});button(b,fa?'ذخیره تغییرات':'Save changes',ox+20,top+544,170,c,'primary',fa);
 } else if(view==='Categories'||view==='Skills'){
  button(b,fa?'افزودن مورد':'Add item',ox+ow-160,top-4,154,c,'primary',fa);card(b,ox,top+54,ow,520,c);
  let arr=view==='Categories'?(fa?['DEMO · دسته‌بندی نمونه','DEMO · برچسب نمونه','DEMO · مقاله']:['DEMO · Sample category','DEMO · Sample tag','DEMO · Article']):(fa?['[حوزه تخصصی · جایگزین شود]','[فناوری · جایگزین شود]','[ابزار · جایگزین شود]','[مهارت · جایگزین شود]']:['[Expertise · replace]','[Technology · replace]','[Tool · replace]','[Skill · replace]']);
  arr.forEach((v,i)=>{let yy=top+94+i*88;line(b,ox+16,yy+52,ow-32,c.border);txt(b,'DEMO',ox+18,yy,70,10,c.warn,{weight:700});txt(b,v,ox+100,yy-2,ow*.46,14,c.text,{weight:600,fa});pill(b,view==='Skills'?(fa?'مهارت':'Skill'):(fa?'دسته':'Category'),ox+ow*.68,yy-6,100,c.accent,c.soft,fa);txt(b,'⋯',ox+ow-56,yy-2,32,20,c.muted,{align:'center'});});
 } else if(view==='Media'){
  button(b,fa?'بارگذاری فایل':'Upload media',ox+ow-180,top-4,174,c,'primary',fa);for(let i=0;i<8;i++){let xx=ox+(i%4)*(ow/4),yy=top+56+Math.floor(i/4)*220;card(b,xx,yy,ow/4-14,198,c);rect(b,xx+10,yy+10,ow/4-34,126,c.elev,10,null,'Media thumbnail / Demo');txt(b,'DEMO IMAGE',xx+10,yy+62,ow/4-34,11,c.muted,{align:'center'});txt(b,`demo-image-${i+1}.webp`,xx+12,yy+148,ow/4-38,10,c.text);txt(b,fa?'نمونه · قابل جایگزینی':'Demo · replaceable',xx+12,yy+170,ow/4-38,9,c.muted,{fa});}
 } else if(view==='Messages'){
  card(b,ox,top,ow*.36,600,c);for(let i=0;i<5;i++){let yy=top+24+i*108;if(i===0)rect(b,ox+8,yy-6,ow*.36-16,92,c.soft,9,null,'Message / selected');txt(b,'DEMO · [نام فرستنده]',ox+22,yy,ow*.31,12,c.text,{weight:600,fa});txt(b,'demo@example.invalid',ox+22,yy+24,ow*.31,10,c.muted);txt(b,fa?'موضوع نمونه · درخواست همکاری':'Demo subject · Collaboration',ox+22,yy+50,ow*.31,10,c.muted,{fa});line(b,ox+18,yy+82,ow*.3,c.border);}
  card(b,ox+ow*.39,top,ow*.61,600,c);pill(b,'DEMO MESSAGE',ox+ow*.39+20,top+20,130,c.warn,c.elev);txt(b,fa?'درخواست همکاری نمونه':'Demo collaboration inquiry',ox+ow*.39+20,top+68,ow*.55,20,c.text,{weight:700,fa});txt(b,fa?'فرستنده: [نمونه] · [ایمیل نمونه]':'Sender: [Demo] · [Demo email]',ox+ow*.39+20,top+108,ow*.55,12,c.muted,{fa});line(b,ox+ow*.39+20,top+150,ow*.55,c.border);txt(b,fa?'متن پیام نمایشی. اطلاعات ارسال‌کننده واقعی نیست و فقط برای نمایش ساختار صندوق پیام درج شده است.':'This is demo copy. Sender details are not real and only illustrate the inbox layout.',ox+ow*.39+20,top+180,ow*.55,14,c.text,{fa,h:90});button(b,fa?'علامت‌گذاری خوانده‌شده':'Mark as read',ox+ow*.39+20,top+500,170,c,'secondary',fa);
 } else if(view==='SEO'){
  card(b,ox,top,ow,590,c);const fields=fa?['عنوان سایت','توضیحات متا','زبان پیش‌فرض','قالب پیوند پست','تم پیش‌فرض','حریم خصوصی و تحلیل']:['Site title','Meta description','Default language','Post URL pattern','Default theme','Privacy & analytics'];fields.forEach((f,i)=>{let yy=top+28+i*86;txt(b,f,ox+20,yy,ow*.28,11,c.muted,{fa});rect(b,ox+20,yy+22,ow*.9,42,c.bg,8,c.border,'Settings field / '+f);txt(b,i===2?'fa / en · RTL / LTR':i===4?'System · Light · Dark':'[Editable setting]',ox+34,yy+35,ow*.84,12,c.text,{fa});});button(b,fa?'ذخیره تنظیمات':'Save settings',ox+20,top+536,180,c,'primary',fa);
 } else if(view==='Preview'){
  card(b,ox,top,ow,620,c);pill(b,'DEMO PREVIEW',ox+20,top+20,134,c.warn,c.elev);identity(b,ox+20,top+70,ow-40,250,c,fa);txt(b,fa?'پیش‌نمایش از محتوای Post انتخاب‌شده ساخته می‌شود.':'Preview is rendered from the selected Post content.',ox+24,top+352,ow-48,14,c.muted,{fa});button(b,fa?'بازگشت به ویرایشگر':'Back to editor',ox+20,top+550,180,c,'secondary',fa);
 }
 if(mobile){rect(b,0,h-72,w,72,c.surface,0,c.border,'Responsive bottom navigation');['⌂','▣','＋','☰'].forEach((v,i)=>txt(b,v,86+i*195,h-48,40,18,c.muted,{align:'center'}));}
}
function cmsMobile(c,fa,view){
 const w=390,h=980,b=frame('CMS / '+view+' / Mobile / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),x=16,ow=358;
 rect(b,0,0,w,70,c.surface,0,c.border,'CMS mobile top bar');txt(b,'MYFOLIO CMS',18,24,190,14,c.text,{weight:700});pill(b,fa?'منو':'MENU',w-82,18,64,c.text,c.elev,fa);
 const title=fa?(view==='Dashboard'?'داشبورد':'پست‌ها و تایم‌لاین'):(view==='Dashboard'?'Dashboard':'Posts & timeline');txt(b,title,x,98,ow,23,c.text,{weight:700,fa});
 if(view==='Dashboard'){
  const stats=fa?['پست منتشرشده','پیش‌نویس','پیام جدید']:['Published posts','Drafts','New messages'];stats.forEach((v,i)=>{let yy=150+i*94;card(b,x,yy,ow,80,c);txt(b,v,x+14,yy+14,ow-28,11,c.muted,{fa});txt(b,['12','04','03'][i],x+14,yy+39,ow-28,23,c.text,{weight:700});pill(b,'DEMO DATA',x+ow-106,yy+12,92,c.warn,c.elev);});
  card(b,x,topMobile(454),ow,354,c);txt(b,fa?'فعالیت محتوا':'Content activity',x+14,472,ow-28,14,c.text,{weight:600,fa});
  ['DEMO · Project','DEMO · Experience','DEMO · Certificate','DEMO · Article'].forEach((v,i)=>{let yy=512+i*66;txt(b,v,x+14,yy,ow-28,12,c.text,{fa});pill(b,'DEMO',x+ow-76,yy-5,62,c.warn,c.elev);line(b,x+14,yy+28,ow-28,c.border);});
 }else{
  button(b,fa?'افزودن پست':'New post',x,148,ow,c,'primary',fa);
  const rows=fa?['DEMO · مطالعه موردی','DEMO · تجربه حرفه‌ای','DEMO · گواهی','DEMO · تحصیل']:['DEMO · Case study','DEMO · Experience','DEMO · Certificate','DEMO · Education'];
  rows.forEach((v,i)=>{let yy=208+i*162;card(b,x,yy,ow,148,c);pill(b,(fa?TYPEFA:TYPE)[i],x+12,yy+12,110,c.accent,c.soft,fa);txt(b,v,x+12,yy+50,ow-24,13,c.text,{weight:600,fa});txt(b,'show_in_timeline',x+12,yy+84,150,10,c.accent,{weight:600});pill(b,i===2?'OFF':'ON',x+164,yy+78,44,i===2?c.muted:c.accent,i===2?c.elev:c.soft);txt(b,'sort_order · '+String((i+1)*10),x+220,yy+86,122,10,c.muted);});
 }
 rect(b,0,h-70,w,70,c.surface,0,c.border,'CMS mobile navigation');['⌂','▣','＋','☰'].forEach((v,i)=>txt(b,v,28+i*104,h-46,40,18,c.muted,{align:'center'}));
}
function topMobile(v){return v;}
function editorTablet(c,fa){
 const w=820,h=1180,b=frame('CMS / Post editor / Tablet / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),x=16,mainW=496,sideW=276,gap=16,mainX=fa?sideW+gap:x,sideX=fa?x:mainW+gap+x;
 rect(b,0,0,w,70,c.surface,0,c.border,'CMS tablet top bar');txt(b,'MYFOLIO CMS',18,24,190,14,c.text,{weight:700});pill(b,fa?'پیش‌نویس':'DRAFT',w-226,18,92,c.warn,c.elev,fa);button(b,fa?'انتشار':'Publish',w-122,14,104,c,'primary',fa);
 txt(b,fa?'ویرایش پست':'Post editor',x,92,w-32,23,c.text,{weight:700,fa});
 card(b,mainX,138,mainW,900,c);pill(b,'DEMO · DRAFT',mainX+16,154,124,c.warn,c.elev,fa);pill(b,'FA · فارسی',mainX+148,154,92,c.accent,c.soft,true);pill(b,'EN · English',mainX+248,154,104,c.muted,c.elev);
 const fields=fa?['عنوان پست','خلاصه','متن / بلوک‌های محتوا','پیوند یکتا']:['Post title','Excerpt','Content / blocks','Slug'];let yy=202;fields.forEach((f,i)=>{txt(b,f,mainX+16,yy,mainW-32,11,c.muted,{fa});rect(b,mainX+16,yy+22,mainW-32,i===2?286:48,c.bg,8,c.border,'Tablet editable field / '+f);txt(b,i===0?'DEMO · [PLACEHOLDER]':i===1?'[Editable demo excerpt]':i===2?'[Native editable text and block content]':'demo-case-study',mainX+28,yy+36,mainW-56,11,c.text,{fa});yy+=i===2?318:76;});
 card(b,sideX,138,sideW,360,c);txt(b,fa?'انتشار و دسته‌بندی':'Publishing & taxonomy',sideX+14,156,sideW-28,14,c.text,{weight:600,fa});
 ['Type / نوع','Category / دسته','Tags / برچسب','Status / وضعیت'].forEach((f,i)=>{let fy=194+i*68;txt(b,f,sideX+14,fy,sideW-28,10,c.muted,{fa});rect(b,sideX+14,fy+18,sideW-28,36,c.bg,7,c.border,'Tablet selector / '+f);txt(b,i===0?'Project · Experience · Article…':'[DEMO · editable]',sideX+24,fy+29,sideW-48,9,c.text);});
 card(b,sideX,516,sideW,420,c);txt(b,fa?'تنظیمات پست و تایم‌لاین':'Post & timeline',sideX+14,534,sideW-28,14,c.text,{weight:600,fa});txt(b,'show_in_timeline',sideX+14,576,sideW-28,10,c.accent,{weight:600});pill(b,fa?'فعال':'ON',sideX+14,596,58,c.accent,c.soft,fa);txt(b,'sort_order',sideX+14,642,sideW-28,10,c.accent,{weight:600});rect(b,sideX+14,662,sideW-28,38,c.bg,7,c.border,'Tablet sort order');txt(b,'10 · Manual or chronological',sideX+24,674,sideW-48,10,c.muted);txt(b,fa?'ترتیب تایم‌لاین روی همین Post ذخیره می‌شود.':'Timeline settings belong to this Post.',sideX+14,714,sideW-28,10,c.muted,{fa,h:40});line(b,sideX+14,770,sideW-28,c.border);txt(b,'SEO TITLE / DESCRIPTION',sideX+14,792,sideW-28,10,c.accent,{weight:600});rect(b,sideX+14,814,sideW-28,86,c.bg,7,c.border,'Tablet SEO field');txt(b,'[Editable · Demo]',sideX+24,832,sideW-48,10,c.muted);
 txt(b,fa?'تمام نوشته‌ها قابل ویرایش و ترجمه هستند؛ متن نمونه با برچسب DEMO مشخص است.':'All text stays editable and translatable; sample content is labeled DEMO.',mainX+4,1052,mainW-8,11,c.muted,{fa,h:40});
}
function editorMobile(c,fa){
 const w=390,h=1120,b=frame('CMS / Post editor / Mobile / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),x=16,ow=358;
 rect(b,0,0,w,70,c.surface,0,c.border,'CMS mobile top bar');txt(b,fa?'ویرایش پست':'Post editor',x,24,220,15,c.text,{weight:700,fa});pill(b,'SAVE',w-78,18,62,c.accent,c.soft);
 pill(b,'DEMO · DRAFT',x,92,124,c.warn,c.elev);pill(b,'FA · فارسی',x+136,92,92,c.accent,c.soft,true);pill(b,'EN · English',x+236,92,106,c.muted,c.elev);
 const fields=fa?['عنوان پست','خلاصه','متن / بلوک‌های محتوا']:['Post title','Excerpt','Content / blocks'];fields.forEach((v,i)=>{let yy=150+i*154;txt(b,v,x,yy,ow,11,c.muted,{fa});rect(b,x,yy+24,ow,i===2?114:52,c.bg,8,c.border,'Mobile editor field / '+v);txt(b,i===0?'DEMO · [PLACEHOLDER]':'[Editable demo content]',x+12,yy+40,ow-24,12,c.text,{fa});});
 card(b,x,632,ow,260,c);txt(b,fa?'تنظیمات پست و تایم‌لاین':'Post & timeline settings',x+14,600,ow-28,14,c.text,{weight:600,fa});txt(b,'show_in_timeline',x+14,696,160,11,c.accent,{weight:600});pill(b,fa?'فعال':'ON',x+180,688,64,c.accent,c.soft,fa);txt(b,'sort_order',x+14,750,160,11,c.accent,{weight:600});rect(b,x+14,774,ow-28,44,c.bg,8,c.border,'Mobile sort order');txt(b,'10 · Manual or chronological',x+28,788,ow-56,11,c.muted);
 button(b,fa?'انتشار':'Publish',x,930,ow,c,'primary',fa);button(b,fa?'پیش‌نمایش':'Preview',x,982,ow,c,'secondary',fa);
}
function editor(c,fa){
 const w=1440,h=1050,b=frame('CMS / Post editor & translations / Desktop / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),fx=fa?28:284,sx=fa?880:1128;adminSidebar(b,h,c,fa,'Posts');txt(b,fa?'ویرایش پست':'Post editor',fx,34,700,24,c.text,{weight:700,fa});button(b,fa?'ذخیره پیش‌نویس':'Save draft',fa?528:1050,28,150,c,'secondary',fa);button(b,fa?'انتشار':'Publish',fa?688:1210,28,150,c,'primary',fa);
 card(b,fx,100,820,860,c);pill(b,'DEMO · DRAFT',fx+22,120,130,c.warn,c.elev,fa);pill(b,fa?'FA فارسی':'FA · فارسی',fx+176,120,108,c.accent,c.soft,fa);pill(b,fa?'EN انگلیسی':'EN · English',fx+298,120,126,c.muted,c.elev,fa);
 const fields=fa?['عنوان پست','خلاصه','متن / بلوک‌های محتوا','پیوند یکتا']:['Post title','Excerpt','Content / blocks','Slug'];let yy=178;fields.forEach((f,i)=>{txt(b,f,fx+22,yy,720,11,c.muted,{fa});rect(b,fx+22,yy+24,776,i===2?260:52,c.bg,8,c.border,'Editable text field / '+f);txt(b,i===0?'DEMO · [عنوان قابل ویرایش]':i===1?'[خلاصه نمایشی؛ جایگزین شود]':i===2?'[محتوای متنی بومی و قابل ویرایش]':'demo-case-study',fx+38,yy+40,738,12,c.text,{fa});yy+=i===2?300:86;});
 card(b,sx,100,232,392,c);txt(b,fa?'تنظیمات انتشار':'Publishing',sx+18,120,196,14,c.text,{weight:600,fa});['Type / نوع','Category / دسته','Tags / برچسب','Status / وضعیت'].forEach((f,i)=>{txt(b,f,sx+18,164+i*74,196,10,c.muted,{fa});rect(b,sx+18,184+i*74,196,38,c.bg,7,c.border,'Select field');txt(b,i===0?'Project · Experience · Certificate…':'[DEMO · editable]',sx+30,196+i*74,172,10,c.text);});
 card(b,sx,510,232,450,c);txt(b,fa?'نمایش در مسیر حرفه‌ای':'Journey timeline',sx+18,532,196,14,c.text,{weight:600,fa});txt(b,'show_in_timeline',sx+18,578,196,10,c.accent,{weight:600});pill(b,fa?'فعال':'ON',sx+18,600,72,c.accent,c.soft,fa);txt(b,'sort_order',sx+18,652,196,10,c.accent,{weight:600});rect(b,sx+18,674,196,40,c.bg,7,c.border,'Sort order input');txt(b,'10',sx+32,685,160,11,c.text);txt(b,fa?'ترتیب دستی یا زمانی':'Manual or chronological',sx+18,730,196,10,c.muted,{fa});line(b,sx+18,764,196,c.border);txt(b,'SEO TITLE / DESCRIPTION',sx+18,786,196,10,c.accent,{weight:600});rect(b,sx+18,812,196,90,c.bg,7,c.border,'SEO editor');txt(b,'[Editable · Demo]',sx+30,830,172,11,c.muted); 
}
function progress(message){penpot.ui.sendMessage({type:'myfolio-status',text:message});}
function yieldToPenpot(){return new Promise(resolve=>setTimeout(resolve,20));}
async function makePage(name,fn){progress('Opening '+name+'…');await yieldToPenpot();page=penpot.createPage();page.name=name;await penpot.openPage(page);xCursor=0;yCursor=0;pageMaxH=0;await fn();}
async function run(){ console.log('RUN START');progress('Preparing the design system…');await yieldToPenpot();
 await makePage('00 · Design System',async()=>{
  for(const [theme,c] of [['Light',C.light],['Dark',C.dark]]){
   let b=frame('Foundations / '+theme+' / Color · type · elevation',1320,940,c);pageTitle(b,'MYFOLIO / TOKENS',theme+' theme',theme==='Light'?'Readable surfaces for the public identity and CMS':'Deep neutral surfaces with quiet green accent',48,86,900,c);
   const colors=[['Background',c.bg],['Surface',c.surface],['Elevated',c.elev],['Primary text',c.text],['Secondary text',c.muted],['Border',c.border],['Accent',c.accent]];
   colors.forEach((v,i)=>{let xx=48+(i%4)*300,yy=190+Math.floor(i/4)*130;rect(b,xx,yy,260,78,v[1],12,c.border,'Token / '+v[0]);txt(b,v[0],xx,yy+88,140,12,c.text,{weight:600});txt(b,v[1],xx+150,yy+88,110,11,c.muted);});
   txt(b,'Inter · English',48,480,360,22,c.text,{weight:700});txt(b,'Vazirmatn · فارسی',450,480,400,22,c.text,{weight:700,fa:true});
   txt(b,'Type scale 12 / 14 / 16 / 24 / 32 / 48 · Line height 1.5 · Spacing 4 / 8 / 12 / 16 / 24 / 32 / 48',48,530,1140,13,c.muted);
   button(b,'Primary action',48,590,180,c,'primary');button(b,'Secondary action',250,590,180,c,'secondary');pill(b,'Featured',470,597,100,c.accent,c.soft);pill(b,'Demo content',590,597,125,c.warn,c.elev);
   txt(b,'Theme preference',48,635,140,11,c.muted,{weight:600});pill(b,'Light',200,630,74,c.muted,c.elev);pill(b,'Dark',284,630,74,c.muted,c.elev);pill(b,'System',368,630,86,c.accent,c.soft);
   rect(b,48,670,420,210,c.surface,14,c.border,'Component / Project card');rect(b,64,686,388,78,c.elev,10,null,'Media / Demo');txt(b,'DEMO · Project title',64,780,360,16,c.text,{weight:600});txt(b,'Reusable card · media, title, summary, meta',64,814,360,12,c.muted);
   rect(b,500,670,370,210,c.surface,14,c.border,'Component / Form field');txt(b,'Label',520,690,300,11,c.muted);rect(b,520,718,330,44,c.bg,8,c.border,'Input / default');txt(b,'Editable value',534,732,280,12,c.text);rect(b,520,778,330,44,c.bg,8,c.accent,'Input / focus');txt(b,'Keyboard focus · visible accent',534,792,290,11,c.accent);
   rect(b,900,670,360,210,c.surface,14,c.border,'Component / Timeline node');rect(b,930,700,2,132,c.border,1,null,'Timeline connector');ellipse(b,921,714,20,20,c.accent,'Timeline node / featured');card(b,965,700,270,150,c);pill(b,'Experience',980,716,100,c.accent,c.soft);txt(b,'DEMO · Professional milestone',980,760,240,13,c.text,{weight:600});txt(b,'Year · summary · direct URL',980,798,240,11,c.muted);
   progress('Design system foundations · '+theme+' ready');await yieldToPenpot();
  }
  let b=frame('Component library / States & patterns',1320,820,C.light);pageTitle(b,'COMPONENTS','Shared patterns','Variants use the same names, spacing and interaction states across public and CMS.',48,82,900,C.light);
  const names=['Navigation / desktop','Navigation / mobile sheet','Contact drawer / bottom sheet','Filter / selected + idle','Button / hover + focus + disabled','Modal / confirmation','Post row / timeline controls','Project gallery / thumbnails'];names.forEach((n,i)=>{let xx=48+(i%4)*310,yy=190+Math.floor(i/4)*250;card(b,xx,yy,280,205,C.light,'Component / '+n);pill(b,'COMPONENT',xx+14,yy+14,108,C.light.accent,C.light.soft);txt(b,n,xx+14,yy+56,250,14,C.light.text,{weight:600});txt(b,['Selected · hover · focus · disabled','RTL / LTR · keyboard accessible','Reduced motion · history-aware URL','Visible focus ring and contrast','Dialog backdrop + close action','Focus order documented'][i%6],xx+14,yy+100,250,12,C.light.muted,{h:40});button(b,i%2?'Open state':'Preview state',xx+14,yy+154,150,C.light,i%2?'secondary':'primary');});
  txt(b,'PENPOT LIBRARY COMPONENTS · BUTTON · BADGE · POST CARD · TIMELINE NODE',48,710,1200,12,C.light.accent,{weight:700});
  const lib=penpot.library&&penpot.library.local;
  if(lib){
   const entries=[['Action / Primary',48,748,180,42,C.light.accent,'Primary action'],['Badge / Featured',260,755,132,28,C.light.soft,'Featured'],['Card / Post',430,748,260,70,C.light.surface,'DEMO · Post summary'],['Timeline / Featured node',730,748,220,70,C.light.surface,'2025 · DEMO milestone']];
   entries.forEach(([name,xx,yy,ww,hh,fill,label],i)=>{const shape=penpot.createRectangle();shape.name=name+' / Surface';shape.x=b.x+xx;shape.y=b.y+yy;shape.resize(ww,hh);shape.fills=[{fillColor:fill}];shape.borderRadius=i===1?14:10;if(i===2||i===3)shape.strokes=[{strokeColor:C.light.border,strokeWidth:1}];b.appendChild(shape);const labelShape=penpot.createText(label);labelShape.name=name+' / Label';labelShape.x=b.x+xx+12;labelShape.y=b.y+yy+Math.max(6,Math.floor((hh-20)/2));labelShape.resize(ww-24,24);labelShape.fontFamily='Inter';labelShape.fontSize='12';labelShape.fontWeight='600';labelShape.fills=[{fillColor:i===0?'#FFFFFF':C.light.text}];labelShape.align=i===0?'center':'left';labelShape.direction='ltr';b.appendChild(labelShape);const component=lib.createComponent([shape,labelShape]);component.name=name;});
  }
  progress('Shared Light components ready');await yieldToPenpot();
  let darkComponents=frame('Component library / Dark theme variants',1320,820,C.dark);pageTitle(darkComponents,'COMPONENTS','Dark theme variants','The same shared patterns remain readable and consistent in dark mode.',48,82,900,C.dark);
  names.forEach((n,i)=>{let xx=48+(i%4)*310,yy=190+Math.floor(i/4)*250;card(darkComponents,xx,yy,280,205,C.dark,'Component / '+n+' / Dark');pill(darkComponents,'COMPONENT',xx+14,yy+14,108,C.dark.accent,C.dark.soft);txt(darkComponents,n,xx+14,yy+56,250,14,C.dark.text,{weight:600});txt(darkComponents,['Selected · hover · focus · disabled','RTL / LTR · keyboard accessible','Reduced motion · history-aware URL','Visible focus ring and contrast','Dialog backdrop + close action','Focus order documented'][i%6],xx+14,yy+100,250,12,C.dark.muted,{h:40});button(darkComponents,i%2?'Open state':'Preview state',xx+14,yy+154,150,C.dark,i%2?'secondary':'primary');});
  const darkLib=penpot.library&&penpot.library.local;
  if(darkLib){
   const entries=[['Action / Primary / Dark',48,748,180,42,C.dark.accent,'Primary action'],['Badge / Featured / Dark',260,755,132,28,C.dark.soft,'Featured'],['Card / Post / Dark',430,748,260,70,C.dark.surface,'DEMO · Post summary'],['Timeline / Featured node / Dark',730,748,220,70,C.dark.surface,'2025 · DEMO milestone']];
   entries.forEach(([name,xx,yy,ww,hh,fill,label],i)=>{const shape=penpot.createRectangle();shape.name=name+' / Surface';shape.x=darkComponents.x+xx;shape.y=darkComponents.y+yy;shape.resize(ww,hh);shape.fills=[{fillColor:fill}];shape.borderRadius=i===1?14:10;if(i===2||i===3)shape.strokes=[{strokeColor:C.dark.border,strokeWidth:1}];darkComponents.appendChild(shape);const labelShape=penpot.createText(label);labelShape.name=name+' / Label';labelShape.x=darkComponents.x+xx+12;labelShape.y=darkComponents.y+yy+Math.max(6,Math.floor((hh-20)/2));labelShape.resize(ww-24,24);labelShape.fontFamily='Inter';labelShape.fontSize='12';labelShape.fontWeight='600';labelShape.fills=[{fillColor:i===0?'#111318':C.dark.text}];labelShape.align=i===0?'center':'left';labelShape.direction='ltr';darkComponents.appendChild(labelShape);const component=darkLib.createComponent([shape,labelShape]);component.name=name;});
  }
  progress('Shared Dark components ready');await yieldToPenpot();
  let spatial=frame('Spatial identity / 3D principles',1320,900,C.light);pageTitle(spatial,'ART DIRECTION','Spatial identity system','An editable layered identity object defines the Myfolio signature across desktop and mobile.',48,82,1100,C.light);
  identity(spatial,80,170,1120,480,C.light,false);
  const principles=[['DEPTH','Three independent plates, offset edges and soft contact shadows'],['ORBIT','Two elliptical paths frame the portrait aperture'],['MOTION','Pointer tilt ±4° · settle 420 ms · reduced-motion fallback'],['PERSPECTIVE','1200 px camera distance · restrained depth · no location field']];
  principles.forEach((v,i)=>{const xx=48+(i%2)*620,yy=690+Math.floor(i/2)*82;txt(spatial,v[0],xx,yy,130,10,C.light.accent,{weight:700});txt(spatial,v[1],xx+140,yy,450,13,C.light.text,{weight:500});});
  let behavior=frame('Behavior / RTL · LTR · responsive · motion',1320,900,C.dark);pageTitle(behavior,'INTERACTION LANGUAGE','Behavior and accessibility','Shared rules apply to public pages, overlays and every CMS module.',48,82,1100,C.dark);
  const rules=[['RTL / فارسی','Right aligned copy · mirrored navigation · unchanged number and URL direction'],['LTR / English','Left aligned copy · natural reading order · language-aware links'],['Responsive','390 px mobile compositions · 820 px tablet CMS · 1440 px desktop'],['Theme','Light, Dark and System preference · persisted selection · contrast checked'],['Motion','180 ms controls · 320 ms overlays · 420 ms spatial settle'],['Accessibility','Visible focus · keyboard close · reduced motion · editable text layers']];
  rules.forEach((v,i)=>{let yy=190+i*100;card(behavior,48,yy,1224,82,C.dark,'Rule / '+v[0]);txt(behavior,v[0],68,yy+18,200,13,C.dark.accent,{weight:700,fa:i===0});txt(behavior,v[1],290,yy+18,950,13,C.dark.text,{fa:i===0});});
  progress('Spatial and interaction principles ready');await yieldToPenpot();
 });
  console.log('SYSTEM DONE'); await makePage('01 · Public website',async()=>{let done=0;for(const t of [C.light,C.dark])for(const fa of [false,true])for(const m of [false,true]){homepage(t,fa,m);progress('Homepage '+(++done)+' / 8');await yieldToPenpot();}});
  console.log('PUBLIC DONE'); await makePage('02 · Case studies',async()=>{let done=0;for(const t of [C.light,C.dark])for(const fa of [false,true])for(const m of [false,true]){projectDetail(t,fa,m);progress('Case studies '+(++done)+' / 8');await yieldToPenpot();}});
  console.log('CASE STUDY DONE'); await makePage('03 · Public interactions',async()=>{let done=0;for(const t of [C.light,C.dark])for(const fa of [false,true])for(const [mobile,kind] of [[false,'Contact drawer'],[true,'Contact bottom sheet'],[true,'Responsive navigation']]){interactionState(t,fa,mobile,kind);progress('Public interactions '+(++done)+' / 12');await yieldToPenpot();}});
  console.log('INTERACTIONS DONE'); await makePage('04 · CMS screens',async()=>{
  const views=[['Dashboard','داشبورد'],['Profile','پروفایل'],['Posts','پست‌ها و تایم‌لاین'],['Categories','دسته‌بندی و برچسب‌ها'],['Skills','مهارت‌ها و فناوری‌ها'],['Media','کتابخانه رسانه'],['Messages','پیام‌ها'],['SEO','سئو و تنظیمات'],['Preview','پیش‌نمایش محتوا']];
  let done=0;for(const t of [C.light,C.dark])for(const [en,fa] of views)for(const rtl of [false,true]){cms(t,rtl,en==='Categories'?'Categories':en==='Skills'?'Skills':en==='Media'?'Media':en==='Messages'?'Messages':en==='SEO'?'SEO':en==='Preview'?'Preview':en==='Posts'?'Posts':en, false);progress('CMS modules '+(++done)+' / 36');await yieldToPenpot();}
  for(const t of [C.light,C.dark])for(const rtl of [false,true]){for(const [label,build] of [['Posts · tablet',()=>cms(t,rtl,'Posts',true)],['Dashboard · tablet',()=>cms(t,rtl,'Dashboard',true)],['Post editor · desktop',()=>editor(t,rtl)],['Post editor · tablet',()=>editorTablet(t,rtl)],['Dashboard · mobile',()=>cmsMobile(t,rtl,'Dashboard')],['Posts · mobile',()=>cmsMobile(t,rtl,'Posts')],['Post editor · mobile',()=>editorMobile(t,rtl)]]){build();progress('CMS responsive '+(++done)+' / 64 · '+label);await yieldToPenpot();}}
 });
  console.log('CMS DONE');progress('Complete · frames created'); return 'Complete';
}
penpot.ui.open('Myfolio · Building editable screens', 'ui.html', {width:320,height:140});
run().then(()=>{console.log('Myfolio screens generated');penpot.ui.sendMessage({type:'myfolio-status',text:'Complete · frames created'});}).catch(e=>{console.error(e);penpot.ui.sendMessage({type:'myfolio-status',text:'Stopped at '+activeStep+' · '+String(e&&e.message||e)});});

