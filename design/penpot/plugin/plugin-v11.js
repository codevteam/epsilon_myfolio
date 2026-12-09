console.log('MYFOLIO V10 START');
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
 ellipse(parent,px+photo*.10,py+photo*.56,photo*.80,photo*.65,deep?'#344249':'#53636B','Portrait placeholder / Torso');
 rect(parent,px+photo*.40,py+photo*.40,photo*.20,photo*.25,deep?'#9BAEAD':'#90A4A4',photo*.07,null,'Portrait placeholder / Neck');
 ellipse(parent,px+photo*.28,py+photo*.16,photo*.44,photo*.48,deep?'#B7C3BE':'#C5CDCA','Portrait placeholder / Face');
 ellipse(parent,px+photo*.25,py+photo*.10,photo*.50,photo*.32,deep?'#263037':'#374149','Portrait placeholder / Hair');
 rect(parent,px+photo*.26,py+photo*.27,photo*.17,photo*.12,deep?'#263037':'#374149',photo*.05,null,'Portrait placeholder / Hairline');
 ellipse(parent,px+photo*.69,py+photo*.34,photo*.075,photo*.11,deep?'#A6B4B0':'#AAB9B5','Portrait placeholder / Ear');
 line(parent,px+photo*.42,py+photo*.39,photo*.035,deep?'#657777':'#819292');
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
function showcase(c,fa,mobile){
 const w=mobile?390:1440,h=mobile?2200:1240;
 const b=frame('Showcase / Homepage / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c,fa);
 if(mobile){
  txt(b,'MYFOLIO',20,28,150,15,c.text,{weight:700}); pill(b,fa?'منو':'MENU',w-82,23,62,c.text,c.elev,fa);
  identity(b,16,76,w-32,680,c,fa);
  line(b,20,786,w-40,c.border);
  txt(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',20,812,w-40,11,c.accent,{weight:700,fa});
  txt(b,fa?'روایتی از تجربه‌ها و پروژه‌ها':'A visual record of work and milestones',20,838,w-40,18,c.text,{weight:700,fa});
  pill(b,fa?'همه':'ALL',20,880,58,c.bg,c.accent,fa); pill(b,fa?'پروژه‌ها':'PROJECTS',88,880,94,c.muted,c.elev,fa); pill(b,fa?'تجربه‌ها':'EXPERIENCE',194,880,116,c.muted,c.elev,fa);
  timeline(b,20,932,w-40,c,fa,true);
  pageTitle(b,fa?'کارهای منتخب':'SELECTED WORK',fa?'پروژه‌ها':'Featured projects',fa?'نمونه‌های نمایشی · با محتوای خود جایگزین کنید':'Demo previews · replace with your own work',20,1750,w-40,c,fa);
  projectCard(b,16,1850,w-32,330,c,fa,0);
 }else{
  // Deliberately open composition: the portrait frame is a contained media object,
  // never a large floating UI card layered over the content.
  txt(b,'MYFOLIO',52,30,190,17,c.text,{weight:700});
  const nav=fa?['خانه','مسیر','پروژه‌ها','درباره','ارتباط']:['Home','Journey','Projects','About','Contact'];
  let nx=420; nav.forEach((v,i)=>{txt(b,v,nx,34,90,12,i===0?c.accent:c.muted,{weight:i===0?600:400,fa});nx+=92;});
  pill(b,fa?'دریافت رزومه':'Download résumé',1050,24,150,c.text,c.elev,fa);pill(b,'◐',1214,24,44,c.text,c.elev);
  // Ambient spatial elements behind the portrait and typography.
  identity(b,50,82,1340,640,c,fa);
  line(b,48,760,1344,c.border);
  txt(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',60,788,410,11,c.accent,{weight:700,fa});
  txt(b,fa?'تجربه‌ها و نقاط عطف':'Selected milestones',60,816,410,20,c.text,{weight:700,fa});
  const milestones=fa?[['۲۰۲۵','DEMO · پروژه منتخب'],['۲۰۲۳','DEMO · تجربه حرفه‌ای']]:[['2025','DEMO · Featured project'],['2023','DEMO · Professional experience']];
  milestones.forEach((v,i)=>{const yy=870+i*112;ellipse(b,64,yy+6,12,12,i===0?c.accent:c.elev,'Milestone / node');line(b,80,yy+11,4,c.border);txt(b,v[0],92,yy+4,52,11,c.muted,{weight:600,fa});txt(b,v[1],154,yy+2,400,13,c.text,{weight:600,fa});txt(b,fa?'توضیح نمونه · قابل ویرایش':'Demo summary · editable',154,yy+30,390,11,c.muted,{fa});});
  const px=650;txt(b,fa?'کارهای منتخب':'FEATURED PROJECTS',px,788,480,11,c.accent,{weight:700,fa});txt(b,fa?'پروژه‌ها و مطالعه‌های موردی':'Image-led case studies',px,816,480,20,c.text,{weight:700,fa});
  projectCard(b,px,868,470,270,c,fa,1);
 }
}
function progress(message){console.log(message);}
function yieldToPenpot(){return new Promise(resolve=>setTimeout(resolve,20));}
async function makePage(name,fn){
 progress('Opening '+name+'…'); await yieldToPenpot();
 page=penpot.createPage(); page.name=name; await penpot.openPage(page);
 xCursor=0; yCursor=0; pageMaxH=0; await fn();
}
async function run(){
 console.log('MYFOLIO SHOWCASE START');
 await makePage('05 · Visual direction / Showcase',async()=>{
  for(const t of [C.dark,C.light])for(const fa of [false,true])for(const m of [false,true]){
   showcase(t,fa,m); await yieldToPenpot();
  }
 });
 console.log('MYFOLIO SHOWCASE COMPLETE'); return 'Complete';
}
run().then(()=>console.log('Myfolio visual direction ready')).catch(e=>console.error('Stopped at '+activeStep,e));
