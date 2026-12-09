/* Myfolio native Penpot generator. Every visible label is a native Text shape. */
const C = {
  dark:{bg:'#111318',surface:'#191D24',elev:'#202630',text:'#F5F6F8',muted:'#A6ACB7',border:'#303641',accent:'#4EAA91',soft:'#213A35',warn:'#E6B86A',danger:'#D87575'},
  light:{bg:'#F5F6F8',surface:'#FFFFFF',elev:'#ECEFF3',text:'#20242C',muted:'#626975',border:'#E0E4E9',accent:'#398F78',soft:'#E4F1ED',warn:'#9A6B18',danger:'#BD5454'}
};
const TYPE = ['Project','Experience','Certificate','Education','Achievement','Open Source','Article'];
const TYPEFA = ['پروژه','تجربه','گواهی','تحصیل','دستاورد','متن‌باز','مقاله'];
let page, xCursor=0, yCursor=0, pageMaxH=0;
function rect(parent,x,y,w,h,fill,r=12,stroke=null,name='Surface'){
  const s=penpot.createRectangle(); s.name=name; s.x=x; s.y=y; s.resize(w,h); s.fills=[{fillColor:fill}];
  if(r) s.borderRadius=r; if(stroke) s.strokes=[{strokeColor:stroke,strokeWidth:1}]; parent.appendChild(s); return s;
}
function ellipse(parent,x,y,w,h,fill,name='Node'){
  const s=penpot.createEllipse(); s.name=name; s.x=x; s.y=y; s.resize(w,h); s.fills=[{fillColor:fill}]; parent.appendChild(s); return s;
}
function txt(parent,label,x,y,w,size,color,opts={}){
  const s=penpot.createText(String(label)); s.name=opts.name||String(label).slice(0,48); s.x=x; s.y=y; s.resize(w,opts.h||Math.ceil(size*1.65));
  s.fontFamily=opts.fa?'Vazirmatn':'Inter'; s.fontSize=String(size); s.fontWeight=String(opts.weight||400); s.fills=[{fillColor:color}];
  s.align=opts.align||(opts.fa?'right':'left'); s.direction=opts.fa?'rtl':'ltr'; s.growType='auto-height'; parent.appendChild(s); return s;
}
function line(parent,x,y,w,color){ return rect(parent,x,y,w,1,color,0,null,'Divider'); }
function pill(parent,label,x,y,w,color,bg,t){rect(parent,x,y,w,28,bg,14,null,null,'Badge');txt(parent,label,x+9,y+5,w-18,11,color,{weight:600,fa:t});}
function button(parent,label,x,y,w,c,kind='primary',fa=false){
 const bg=kind==='primary'?c.accent:c.surface, fg=kind==='primary'?(c===C.dark?'#111318':'#FFFFFF'):c.text;
 rect(parent,x,y,w,42,bg,10,kind==='primary'?null:c.border,'Button / '+kind); txt(parent,label,x+10,y+11,w-20,13,fg,{weight:600,align:'center',fa});
}
function card(parent,x,y,w,h,c,name='Card'){rect(parent,x,y,w,h,c.surface,14,c.border,name);}
function frame(title,w,h,c,rtl=false){
 const b=penpot.createBoard(); b.name=title; b.resize(w,h); b.x=xCursor; b.y=yCursor; b.fills=[{fillColor:c.bg}]; page.root.appendChild(b);
 txt(b,title,32,20,w-64,11,c.muted,{weight:600,fa:false,name:'Frame label'}); line(b,32,48,w-64,c.border);
 xCursor += w+80; pageMaxH=Math.max(pageMaxH,h);
 if(xCursor>5000){xCursor=0;yCursor+=pageMaxH+120;pageMaxH=0;}
 return b;
}
function header(b,w,c,fa=false,admin=false){
 txt(b,admin?'MYFOLIO / CMS':'MYFOLIO',32,68,170,15,c.text,{weight:700});
 const links=admin?(fa?['نمای کلی','پروفایل','پست‌ها','رسانه','تنظیمات']:['Overview','Profile','Posts','Media','Settings']):(fa?['درباره','مسیر حرفه‌ای','پروژه‌ها','ارتباط']:['About','Journey','Projects','Contact']);
 let xx=w-430; links.forEach((v,i)=>{txt(b,v,xx,70,78,12,i===0?c.accent:c.muted,{weight:i===0?600:400,fa});xx+=82;});
 pill(b,fa?'FA':'EN',w-106,65,56,c.text,c.elev,false);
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
 const types=fa?TYPEFA:TYPE; const labels=fa?['۲۰۲۵','۲۰۲۳','۲۰۲۱','۲۰۲۰']:['2025','2023','2021','2020'];
 const data=fa?[
  ['پروژه','DEMO · مطالعه موردی نمونه','شرح کوتاه یک پروژه نمایشی؛ جایگزین با محتوای واقعی'],
  ['تجربه','DEMO · عنوان موقعیت حرفه‌ای','نام سازمان و مسئولیت‌ها در این بخش ثبت می‌شود'],
  ['تحصیل','DEMO · دوره آموزشی نمونه','عنوان مدرک یا دوره، موسسه و توضیح کوتاه'],
  ['متن‌باز','DEMO · مشارکت نمونه','شرح مشارکت در یک پروژه متن‌باز']]:[
  ['Project','DEMO · Sample case study','A short sample project story, replace with real content'],
  ['Experience','DEMO · Role title','Organization and responsibilities belong here'],
  ['Education','DEMO · Sample course','Degree or course, institution and short summary'],
  ['Open Source','DEMO · Contribution','A sample contribution to an open-source project']];
 let yy=y; rect(parent,x+58,yy+22,2,compact?570:610,c.border,1,null,'Timeline connector');
 data.forEach((d,i)=>{const cy=yy+i*(compact?142:152);txt(parent,labels[i],x,cy+3,46,12,c.muted,{weight:600,fa});ellipse(parent,x+50,cy+5,18,18,i===0?c.accent:c.elev,'Timeline node / '+(i===0?'Featured':'Default'));ellipse(parent,x+56,cy+11,6,6,i===0?c.bg:c.muted,'Node center');
  const cx=x+88; card(parent,cx,cy,w-(cx-x),compact?118:130,c,'Timeline Post / '+d[0]); pill(parent,d[0],cx+14,cy+12,88,c.accent,c.soft,fa); if(i===0)pill(parent,fa?'برجسته':'Featured',cx+112,cy+12,80,c.warn,c.elev,fa);
  txt(parent,d[1],cx+14,cy+48,w-(cx-x)-28,15,c.text,{weight:650,fa});txt(parent,d[2],cx+14,cy+76,w-(cx-x)-28,12,c.muted,{fa,h:34});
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
 card(parent,x,y,w,h,c,'Identity Card / '+(fa?'RTL':'LTR'));
 const avatar=fa?x+w-158:x+36; rect(parent,avatar,y+28,120,136,c.elev,22,null,'Portrait placeholder / Demo');
 txt(parent,fa?'تصویر پروفایل':'PROFILE IMAGE',avatar+8,y+82,104,10,c.muted,{align:'center',fa});
 const tx=fa?x+36:x+190, tw=w-226;
 pill(parent,fa?'DEMO · نمونه نمایشی':'DEMO · SAMPLE PROFILE',tx,y+30,185,c.warn,c.elev,fa);
 txt(parent,fa?'[نام شما]':'[Your name]',tx,y+72,tw,34,c.text,{weight:700,fa});
 txt(parent,fa?'[عنوان حرفه‌ای] · حوزه تخصصی شما':'[Professional title] · Your area of expertise',tx,y+116,tw,16,c.accent,{weight:600,fa});
 txt(parent,fa?'معرفی کوتاه حرفه‌ای شما در این قسمت قرار می‌گیرد. اطلاعات این قاب نمونه است و باید ویرایش شود.':'Your concise professional introduction goes here. This content is a clearly marked demo and should be replaced.',tx,y+150,tw,14,c.muted,{fa,h:56});
 let sy=y+h-74; pill(parent,fa?'آماده همکاری · نمونه':'AVAILABLE · DEMO',tx,sy,154,c.accent,c.soft,fa);txt(parent,fa?'مکان: [شهر، کشور]':'Location: [City, Country]',tx+170,sy+6,200,12,c.muted,{fa});
 button(parent,fa?'دریافت رزومه':'Download résumé',tx,sy+38,156,c,'primary',fa);button(parent,fa?'ارتباط':'Contact',tx+168,sy+38,112,c,'secondary',fa);
}
function homepage(c,fa,mobile){
 const w=mobile?390:1440,h=mobile?3300:2800,b=frame('Public / Homepage / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c,fa);
 if(mobile){
  txt(b,'MYFOLIO',20,68,150,15,c.text,{weight:700});pill(b,fa?'منو':'MENU',w-82,63,62,c.text,c.elev,fa);
  identity(b,16,112,w-32,420,c,fa);
  pageTitle(b,fa?'هویت حرفه‌ای':'ABOUT & EXPERTISE',fa?'درباره و تخصص':'About & expertise',fa?'معرفی حرفه‌ای و توانمندی‌ها':'Professional summary and capabilities',20,572,w-40,c,fa);
  txt(b,fa?'[معرفی حرفه‌ای قابل ویرایش]':'[Editable professional introduction]',20,682,w-40,14,c.text,{fa,h:74});
  card(b,16,774,w-32,180,c);txt(b,fa?'حوزه‌های تخصصی':'Expertise',32,792,w-64,16,c.text,{weight:700,fa});
  ['Product design','Frontend','Strategy','Research'].forEach((v,i)=>pill(b,fa?['طراحی محصول','فرانت‌اند','راهبرد','پژوهش'][i]:v,32+(i%2)*155,830+Math.floor(i/2)*45,142,c.accent,c.soft,fa));
  pageTitle(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',fa?'روایت مسیر حرفه‌ای':'Career timeline',fa?'هر رویداد یک پست مستقل و قابل پیوند است':'Each event is a post with its own URL',20,990,w-40,c,fa);
  let filters=fa?['همه',...TYPEFA]:['All',...TYPE];let fx=20;filters.forEach((v,i)=>{let ww=i?72:54;if(fx+ww>w-10){return;}pill(b,v,fx,1092,ww,i===0?c.bg:c.muted,i===0?c.accent:c.elev,fa);fx+=ww+6;});
  timeline(b,20,1140,w-40,c,fa,true);
  pageTitle(b,fa?'پروژه‌های منتخب':'SELECTED WORK',fa?'پروژه‌های منتخب':'Featured projects',fa?'مطالعات موردی منتخب':'Selected case studies',20,1770,w-40,c,fa);
  projectCard(b,16,1870,w-32,350,c,fa,0);projectCard(b,16,2240,w-32,310,c,fa,1);
  pageTitle(b,fa?'اکنون':'NOW',fa?'در حال حاضر':'Currently',fa?'این بخش در نبود محتوا پنهان می‌شود':'Hidden when no current updates exist',20,2600,w-40,c,fa);
  card(b,16,2690,w-32,150,c);pill(b,'DEMO',32,2706,64,c.warn,c.elev,fa);txt(b,fa?'نمونه · روی پروژه‌ای در حال کار هستم':'Demo · Working on a project',32,2750,w-64,15,c.text,{weight:600,fa});txt(b,fa?'این محتوای نمونه است؛ در محصول خالی باشد، این بخش پنهان می‌شود.':'Demo content; this section is hidden when empty.',32,2782,w-64,12,c.muted,{fa});
  rect(b,0,2890,w,380,c.elev,0,null,'Footer / Mobile');txt(b,fa?'برای همکاری گفتگو کنیم':'Let’s talk about working together',20,2920,w-40,22,c.text,{weight:700,fa});button(b,fa?'شروع گفتگو':'Start a conversation',20,2980,w-40,c,'primary',fa);txt(b,'© Myfolio · DEMO',20,3190,w-40,11,c.muted);
 }else{
  header(b,w,c,fa);identity(b,150,126,w-300,326,c,fa);
  pageTitle(b,fa?'نمایه حرفه‌ای':'PROFILE',fa?'درباره و تخصص':'About & expertise',fa?'تصویر روشنی از تجربه، تمرکز و توانمندی‌ها':'A clear view of experience, focus and capabilities',170,510,900,c,fa);
  txt(b,fa?'[معرفی حرفه‌ای قابل ویرایش] · این متن نمونه برای نمایش ساختار است.':'[Editable professional introduction] · Demo copy illustrates the content structure.',170,612,760,50,14,c.text,{fa});
  card(b,980,520,300,174,c);txt(b,fa?'حوزه‌های تخصصی':'Expertise',1000,540,260,16,c.text,{weight:700,fa});['Product design','Frontend','Strategy','Research'].forEach((v,i)=>pill(b,fa?['طراحی محصول','فرانت‌اند','راهبرد','پژوهش'][i]:v,1000+(i%2)*130,580+Math.floor(i/2)*42,118,c.accent,c.soft,fa));
  pageTitle(b,fa?'مسیر حرفه‌ای':'PROFESSIONAL JOURNEY',fa?'روایت مسیر حرفه‌ای':'Professional journey',fa?'تجربه‌ها و دستاوردها به شکل پست‌های قابل اشتراک':'Experience and milestones as shareable posts',170,760,780,c,fa);
  const filters=fa?['همه',...TYPEFA]:['All',...TYPE];let fx=170;filters.forEach((v,i)=>{let ww=i?112:70;pill(b,v,fx,862,ww,i===0?c.bg:c.muted,i===0?c.accent:c.elev,fa);fx+=ww+8;});
  timeline(b,260,918,850,c,fa,false);
  pageTitle(b,fa?'پروژه‌های منتخب':'SELECTED WORK',fa?'پروژه‌های منتخب':'Featured projects',fa?'هر پروژه با نقش، فناوری‌ها و نتیجه‌اش':'Projects with role, technologies and outcomes',170,1630,780,c,fa);
  projectCard(b,170,1740,590,440,c,fa,0);projectCard(b,790,1740,480,400,c,fa,1);
  pageTitle(b,fa?'اکنون':'NOW',fa?'در حال حاضر':'Currently',fa?'بخش اختیاری؛ در حالت خالی پنهان می‌شود':'Optional section, hidden when empty',170,2220,800,c,fa);
  card(b,170,2320,1100,118,c);pill(b,'DEMO',190,2340,70,c.warn,c.elev,fa);txt(b,fa?'نمونه · فعالیت جاری یا هدف حرفه‌ای شما':'Demo · Current activity or professional goal',280,2345,900,15,c.text,{weight:600,fa});txt(b,fa?'نمونه نمایشی؛ با حذف محتوا این بخش نمایش داده نمی‌شود.':'Demo only; hidden when there is no content.',280,2380,900,12,c.muted,{fa});
  rect(b,0,2500,w,300,c.elev,0,null,'Footer');txt(b,fa?'همکاری را شروع کنیم':'Let’s build something meaningful',170,2540,700,25,c.text,{weight:700,fa});txt(b,fa?'برای فرصت شغلی یا همکاری پروژه‌ای پیام بدهید.':'Reach out about employment or project collaboration.',170,2585,700,14,c.muted,{fa});button(b,fa?'شروع گفتگو':'Start a conversation',1020,2555,220,c,'primary',fa);txt(b,'© Myfolio · DEMO',170,2730,500,11,c.muted);
 }
}
function projectDetail(c,fa,mobile){
 const w=mobile?390:1440,h=mobile?2950:2450,b=frame('Case Study / '+(mobile?'Mobile':'Desktop')+' / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c);
 if(mobile){txt(b,'MYFOLIO',20,68,150,15,c.text,{weight:700});pill(b,fa?'بازگشت':'BACK',w-90,63,70,c.text,c.elev,fa);
  pill(b,'DEMO · PROJECT',20,124,138,c.warn,c.elev,fa);txt(b,fa?'عنوان مطالعه موردی نمونه':'Demo case study title',20,174,w-40,27,c.text,{weight:700,fa});txt(b,fa?'نقش نمونه · فناوری‌های نمونه · ۲۰۲۵':'Demo role · Demo technologies · 2025',20,222,w-40,12,c.muted,{fa});txt(b,fa?'/fa/projects/demo-case-study':'/en/projects/demo-case-study',20,244,w-40,10,c.accent,{weight:600});
  rect(b,16,270,w-32,220,c.elev,14,null,'Case study cover / Demo');txt(b,fa?'تصویر پروژه · نمونه نمایشی':'PROJECT COVER · DEMO',30,366,w-60,12,c.muted,{align:'center',fa});
  button(b,fa?'اشتراک‌گذاری':'Share',20,510,110,c,'secondary',fa);pill(b,fa?'۴ دقیقه مطالعه':'4 MIN READ',w-128,516,108,c.muted,c.elev,fa);
  const sections=fa?['خلاصه پروژه','زمینه و مسئله','نقش و رویکرد','راهکار و ساختار','گالری پروژه','نتایج','مطالب مرتبط']:['Project overview','Context & challenge','Role & approach','Solution & architecture','Project gallery','Outcomes','Related posts'];let yy=590;
  sections.forEach((s,i)=>{pageTitle(b,('0'+(i+1)).slice(-2),s,fa?'محتوای این بخش نمونه است و از CMS قابل ویرایش خواهد بود.':'Demo content for this section, editable in the CMS.',20,yy,w-40,c,fa); yy+=154;if(i===2){card(b,16,yy-14,w-32,130,c);pill(b,'DEMO',30,yy,68,c.warn,c.elev,fa);txt(b,fa?'نقش، مشارکت‌ها و فناوری‌ها':'Role, contribution and technologies',30,yy+40,w-60,14,c.text,{fa});yy+=160;} if(i===4){rect(b,16,yy-8,w-32,170,c.elev,14,null,'Gallery image placeholder / Demo');txt(b,'DEMO · MEDIA',26,yy+64,w-52,11,c.muted,{align:'center'});yy+=190;}});
  button(b,fa?'پروژه قبلی':'Previous project',20,h-140,160,c,'secondary',fa);button(b,fa?'پروژه بعدی':'Next project',196,h-140,174,c,'primary',fa);
 } else {
  header(b,w,c,fa);txt(b,fa?'پروژه‌ها / مطالعه موردی':'PROJECTS / CASE STUDY',170,140,800,11,c.accent,{weight:700,fa});pill(b,'DEMO · PROJECT',170,178,140,c.warn,c.elev,fa);txt(b,fa?'/fa/projects/demo-case-study':'/en/projects/demo-case-study',330,186,420,10,c.accent,{weight:600});
  txt(b,fa?'عنوان مطالعه موردی نمونه':'A sample case study title',170,228,1040,38,c.text,{weight:700,fa});txt(b,fa?'نقش نمونه · فناوری‌های نمونه · ۲۰۲۵':'Demo role · Demo technologies · 2025',170,288,900,15,c.muted,{fa});
  rect(b,170,350,1100,370,c.elev,16,null,'Case study hero / Demo media');txt(b,fa?'تصویر شاخص پروژه · محتوای نمایشی':'PROJECT HERO · DEMO MEDIA',170,515,1100,14,c.muted,{align:'center',fa});
  button(b,fa?'اشتراک‌گذاری':'Share',170,744,130,c,'secondary',fa);pill(b,fa?'۴ دقیقه مطالعه':'4 MIN READ',1120,750,142,c.muted,c.elev,fa);
  card(b,170,810,270,920,c);txt(b,fa?'در این صفحه':'ON THIS PAGE',190,830,230,12,c.accent,{weight:700,fa});
  const sections=fa?['خلاصه پروژه','زمینه و مسئله','نقش و رویکرد','راهکار و ساختار','گالری پروژه','نتایج','مطالب مرتبط']:['Project overview','Context & challenge','Role & approach','Solution & architecture','Project gallery','Outcomes','Related posts'];sections.forEach((s,i)=>txt(b,s,190,876+i*44,220,12,i===0?c.text:c.muted,{fa}));
  let yy=810;sections.slice(0,6).forEach((s,i)=>{pageTitle(b,('0'+(i+1)).slice(-2),s,fa?'این بخش نمونه و قابل ویرایش است؛ داده واقعی از CMS می‌آید.':'Demo content is editable and would be managed in the CMS.',490,yy,720,c,fa);yy+=128;if(i===2){card(b,490,yy-10,720,128,c);pill(b,'DEMO',510,yy+8,68,c.warn,c.elev,fa);txt(b,fa?'مشارکت · فناوری‌ها · مسئولیت‌ها':'Contribution · Technologies · Responsibilities',510,yy+48,670,14,c.text,{fa});yy+=150;}if(i===4){rect(b,490,yy-8,720,180,c.elev,14,null,'Gallery image placeholder / Demo');txt(b,'DEMO · MEDIA',490,yy+74,720,12,c.muted,{align:'center'});yy+=196;}});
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
  card(b,ox,top+150,ow*.64,360,c);txt(b,fa?'فعالیت محتوا':'Content activity',ox+18,top+170,ow*.6,15,c.text,{weight:650,fa});
  for(let i=0;i<5;i++){line(b,ox+20,top+220+i*48,ow*.58,c.border);txt(b,fa?['پروژه نمونه','تجربه نمونه','مقاله نمونه','تحصیل نمونه','دستاورد نمونه'][i]:['Demo project','Demo experience','Demo article','Demo education','Demo achievement'][i],ox+24,top+234+i*48,ow*.44,12,c.text,{fa});pill(b,'DEMO',ox+ow*.49,top+228+i*48,70,c.warn,c.elev,fa);}
  card(b,ox+ow*.67,top+150,ow*.33,360,c);txt(b,fa?'چک‌لیست پروفایل':'Profile completeness',ox+ow*.67+18,top+170,ow*.3,14,c.text,{weight:650,fa});txt(b,'68%',ox+ow*.67+18,top+226,180,34,c.accent,{weight:700});txt(b,fa?'تصویر، معرفی و رزومه را تکمیل کنید':'Complete photo, intro and résumé',ox+ow*.67+18,top+282,ow*.28,12,c.muted,{fa,h:42});button(b,fa?'ویرایش پروفایل':'Edit profile',ox+ow*.67+18,top+438,170,c,'secondary',fa);
 } else if(view==='Posts'){
  button(b,fa?'افزودن پست':'New post',ox+ow-170,top-4,164,c,'primary',fa);
  card(b,ox,top+54,ow,62,c);txt(b,fa?'جستجو در عنوان‌ها…':'Search posts…',ox+16,top+76,ow*.4,12,c.muted,{fa});pill(b,fa?'همه انواع':'All types',ox+ow*.48,top+70,120,c.muted,c.elev,fa);pill(b,fa?'وضعیت':'Status',ox+ow*.64,top+70,102,c.muted,c.elev,fa);
  card(b,ox,top+136,ow,440,c); const cols=fa?['پست / عنوان','نوع','زبان','تایم‌لاین','ترتیب','وضعیت']:['Post / title','Type','Locale','In timeline','Sort order','Status'];let widths=[.34,.16,.12,.15,.1,.13],cx=ox+14;cols.forEach((v,i)=>{txt(b,v,cx,top+154,ow*widths[i],11,c.muted,{weight:600,fa});cx+=ow*widths[i];});
  for(let r=0;r<6;r++){let yy=top+192+r*62;line(b,ox+12,yy-10,ow-24,c.border);txt(b,fa?['DEMO · مطالعه موردی','DEMO · تجربه حرفه‌ای','DEMO · گواهی','DEMO · تحصیل','DEMO · مقاله','DEMO · مشارکت متن‌باز'][r]:['DEMO · Case study','DEMO · Experience','DEMO · Certificate','DEMO · Education','DEMO · Article','DEMO · Open source'][r],ox+14,yy,ow*.32,11,c.text,{fa});pill(b,(fa?TYPEFA:TYPE)[r%7],ox+ow*.35,yy-6,ow*.13,c.accent,c.soft,fa);txt(b,r%2?'FA + EN':'EN',ox+ow*.53,yy,ow*.1,11,c.muted);pill(b,'●',ox+ow*.66,yy-6,34,r===2?c.muted:c.accent,r===2?c.elev:c.soft);txt(b,String((r+1)*10),ox+ow*.83,yy,60,11,c.muted);pill(b,fa?'پیش‌نویس':'Draft',ox+ow*.89,yy-6,70,c.warn,c.elev,fa);}
  txt(b,fa?'نمایش فیلدهای Post: show_in_timeline و sort_order · مرتب‌سازی دستی یا زمانی':'Post fields: show_in_timeline and sort_order · manual or chronological order',ox,top+598,ow,12,c.accent,{weight:600,fa});
 } else if(view==='Profile'){
  card(b,ox,top,ow*.7,620,c);txt(b,fa?'اطلاعات پایه':'Identity',ox+20,top+20,ow*.65,15,c.text,{weight:650,fa});
  const fields=fa?['نام نمایشی','عنوان حرفه‌ای','مکان','وضعیت همکاری','معرفی کوتاه','پیوند رزومه']:['Display name','Professional title','Location','Availability','Short introduction','Résumé URL'];fields.forEach((f,i)=>{let yy=top+66+i*78;txt(b,f,ox+20,yy,ow*.28,11,c.muted,{fa});rect(b,ox+20,yy+22,ow*.64,40,c.bg,8,c.border,'Form field / '+f);txt(b,i<2?'[PLACEHOLDER · EDIT ME]':'[Optional · editable]',ox+34,yy+34,ow*.6,11,c.text,{fa});});
  card(b,ox+ow*.73,top,ow*.27,240,c);txt(b,fa?'تصویر پروفایل':'Profile photo',ox+ow*.73+18,top+18,ow*.24,14,c.text,{weight:650,fa});rect(b,ox+ow*.73+18,top+60,ow*.24,128,c.elev,12,null,'Portrait placeholder');txt(b,'DEMO',ox+ow*.73+18,top+112,ow*.24,11,c.muted,{align:'center'});button(b,fa?'ذخیره تغییرات':'Save changes',ox+20,top+544,170,c,'primary',fa);
 } else if(view==='Categories'||view==='Skills'){
  button(b,fa?'افزودن مورد':'Add item',ox+ow-160,top-4,154,c,'primary',fa);card(b,ox,top+54,ow,520,c);
  let arr=view==='Categories'?(fa?['دسته‌بندی نمونه','برچسب نمونه','مقاله']:['Demo category','Demo tag','Article']):(fa?['طراحی محصول','توسعه فرانت‌اند','راهبرد','پژوهش']:['Product design','Frontend development','Strategy','Research']);
  arr.forEach((v,i)=>{let yy=top+94+i*88;line(b,ox+16,yy+52,ow-32,c.border);txt(b,'DEMO',ox+18,yy,70,10,c.warn,{weight:700});txt(b,v,ox+100,yy-2,ow*.46,14,c.text,{weight:600,fa});pill(b,view==='Skills'?(fa?'مهارت':'Skill'):(fa?'دسته':'Category'),ox+ow*.68,yy-6,100,c.accent,c.soft,fa);txt(b,'⋯',ox+ow-56,yy-2,32,20,c.muted,{align:'center'});});
 } else if(view==='Media'){
  button(b,fa?'بارگذاری فایل':'Upload media',ox+ow-180,top-4,174,c,'primary',fa);for(let i=0;i<8;i++){let xx=ox+(i%4)*(ow/4),yy=top+56+Math.floor(i/4)*220;card(b,xx,yy,ow/4-14,198,c);rect(b,xx+10,yy+10,ow/4-34,126,c.elev,10,null,'Media thumbnail / Demo');txt(b,'DEMO IMAGE',xx+10,yy+62,ow/4-34,11,c.muted,{align:'center'});txt(b,`demo-image-${i+1}.webp`,xx+12,yy+148,ow/4-38,10,c.text);txt(b,fa?'نمونه · قابل جایگزینی':'Demo · replaceable',xx+12,yy+170,ow/4-38,9,c.muted,{fa});}
 } else if(view==='Messages'){
  card(b,ox,top,ow*.36,600,c);for(let i=0;i<5;i++){let yy=top+24+i*108;if(i===0)rect(b,ox+8,yy-6,ow*.36-16,92,c.soft,9,null,'Message / selected');txt(b,'DEMO · [نام فرستنده]',ox+22,yy,ow*.31,12,c.text,{weight:650,fa});txt(b,'demo@example.invalid',ox+22,yy+24,ow*.31,10,c.muted);txt(b,fa?'موضوع نمونه · درخواست همکاری':'Demo subject · Collaboration',ox+22,yy+50,ow*.31,10,c.muted,{fa});line(b,ox+18,yy+82,ow*.3,c.border);}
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
  card(b,x,topMobile(454),ow,354,c);txt(b,fa?'فعالیت محتوا':'Content activity',x+14,472,ow-28,14,c.text,{weight:650,fa});
  ['DEMO · Project','DEMO · Experience','DEMO · Certificate','DEMO · Article'].forEach((v,i)=>{let yy=512+i*66;txt(b,v,x+14,yy,ow-28,12,c.text,{fa});pill(b,'DEMO',x+ow-76,yy-5,62,c.warn,c.elev);line(b,x+14,yy+28,ow-28,c.border);});
 }else{
  button(b,fa?'افزودن پست':'New post',x,148,ow,c,'primary',fa);
  const rows=fa?['DEMO · مطالعه موردی','DEMO · تجربه حرفه‌ای','DEMO · گواهی','DEMO · تحصیل']:['DEMO · Case study','DEMO · Experience','DEMO · Certificate','DEMO · Education'];
  rows.forEach((v,i)=>{let yy=208+i*162;card(b,x,yy,ow,148,c);pill(b,(fa?TYPEFA:TYPE)[i],x+12,yy+12,110,c.accent,c.soft,fa);txt(b,v,x+12,yy+50,ow-24,13,c.text,{weight:650,fa});txt(b,'show_in_timeline',x+12,yy+84,150,10,c.accent,{weight:600});pill(b,i===2?'OFF':'ON',x+164,yy+78,44,i===2?c.muted:c.accent,i===2?c.elev:c.soft);txt(b,'sort_order · '+String((i+1)*10),x+220,yy+86,122,10,c.muted);});
 }
 rect(b,0,h-70,w,70,c.surface,0,c.border,'CMS mobile navigation');['⌂','▣','＋','☰'].forEach((v,i)=>txt(b,v,28+i*104,h-46,40,18,c.muted,{align:'center'}));
}
function topMobile(v){return v;}
function editorMobile(c,fa){
 const w=390,h=1120,b=frame('CMS / Post editor / Mobile / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),x=16,ow=358;
 rect(b,0,0,w,70,c.surface,0,c.border,'CMS mobile top bar');txt(b,fa?'ویرایش پست':'Post editor',x,24,220,15,c.text,{weight:700,fa});pill(b,'SAVE',w-78,18,62,c.accent,c.soft);
 pill(b,'DEMO · DRAFT',x,92,124,c.warn,c.elev);pill(b,'FA · فارسی',x+136,92,92,c.accent,c.soft,true);pill(b,'EN · English',x+236,92,106,c.muted,c.elev);
 const fields=fa?['عنوان پست','خلاصه','متن / بلوک‌های محتوا']:['Post title','Excerpt','Content / blocks'];fields.forEach((v,i)=>{let yy=150+i*154;txt(b,v,x,yy,ow,11,c.muted,{fa});rect(b,x,yy+24,ow,i===2?114:52,c.bg,8,c.border,'Mobile editor field / '+v);txt(b,i===0?'DEMO · [PLACEHOLDER]':'[Editable demo content]',x+12,yy+40,ow-24,12,c.text,{fa});});
 card(b,x,632,ow,260,c);txt(b,fa?'تنظیمات پست و تایم‌لاین':'Post & timeline settings',x+14,650,ow-28,14,c.text,{weight:650,fa});txt(b,'show_in_timeline',x+14,696,160,11,c.accent,{weight:600});pill(b,fa?'فعال':'ON',x+180,688,64,c.accent,c.soft,fa);txt(b,'sort_order',x+14,750,160,11,c.accent,{weight:600});rect(b,x+14,774,ow-28,44,c.bg,8,c.border,'Mobile sort order');txt(b,'10 · Manual or chronological',x+28,788,ow-56,11,c.muted);
 button(b,fa?'انتشار':'Publish',x,930,ow,c,'primary',fa);button(b,fa?'پیش‌نمایش':'Preview',x,982,ow,c,'secondary',fa);
}
function editor(c,fa){
 const w=1440,h=1050,b=frame('CMS / Post editor & translations / Desktop / '+(fa?'FA':'EN')+' / '+(c===C.dark?'Dark':'Light'),w,h,c),fx=fa?28:284,sx=fa?880:1128;adminSidebar(b,h,c,fa,'Posts');txt(b,fa?'ویرایش پست':'Post editor',fx,34,700,24,c.text,{weight:700,fa});button(b,fa?'ذخیره پیش‌نویس':'Save draft',fa?528:1050,28,150,c,'secondary',fa);button(b,fa?'انتشار':'Publish',fa?688:1210,28,150,c,'primary',fa);
 card(b,fx,100,820,860,c);pill(b,'DEMO · DRAFT',fx+22,120,130,c.warn,c.elev,fa);pill(b,fa?'FA فارسی':'FA · فارسی',fx+176,120,108,c.accent,c.soft,fa);pill(b,fa?'EN انگلیسی':'EN · English',fx+298,120,126,c.muted,c.elev,fa);
 const fields=fa?['عنوان پست','خلاصه','متن / بلوک‌های محتوا','پیوند یکتا']:['Post title','Excerpt','Content / blocks','Slug'];let yy=178;fields.forEach((f,i)=>{txt(b,f,fx+22,yy,720,11,c.muted,{fa});rect(b,fx+22,yy+24,776,i===2?260:52,c.bg,8,c.border,'Editable text field / '+f);txt(b,i===0?'DEMO · [عنوان قابل ویرایش]':i===1?'[خلاصه نمایشی؛ جایگزین شود]':i===2?'[محتوای متنی بومی و قابل ویرایش]':'demo-case-study',fx+38,yy+40,738,12,c.text,{fa});yy+=i===2?300:86;});
 card(b,sx,100,232,392,c);txt(b,fa?'تنظیمات انتشار':'Publishing',sx+18,120,196,14,c.text,{weight:650,fa});['Type / نوع','Category / دسته','Tags / برچسب','Status / وضعیت'].forEach((f,i)=>{txt(b,f,sx+18,164+i*74,196,10,c.muted,{fa});rect(b,sx+18,184+i*74,196,38,c.bg,7,c.border,'Select field');txt(b,i===0?'Project · Experience · Certificate…':'[DEMO · editable]',sx+30,196+i*74,172,10,c.text);});
 card(b,sx,510,232,450,c);txt(b,fa?'نمایش در مسیر حرفه‌ای':'Journey timeline',sx+18,532,196,14,c.text,{weight:650,fa});txt(b,'show_in_timeline',sx+18,578,196,10,c.accent,{weight:600});pill(b,fa?'فعال':'ON',sx+18,600,72,c.accent,c.soft,fa);txt(b,'sort_order',sx+18,652,196,10,c.accent,{weight:600});rect(b,sx+18,674,196,40,c.bg,7,c.border,'Sort order input');txt(b,'10',sx+32,685,160,11,c.text);txt(b,fa?'ترتیب دستی یا زمانی':'Manual or chronological',sx+18,730,196,10,c.muted,{fa});line(b,sx+18,764,196,c.border);txt(b,'SEO TITLE / DESCRIPTION',sx+18,786,196,10,c.accent,{weight:600});rect(b,sx+18,812,196,90,c.bg,7,c.border,'SEO editor');txt(b,'[Editable · Demo]',sx+30,830,172,11,c.muted); 
}
async function makePage(name,fn){page=penpot.createPage();page.name=name;await penpot.openPage(page);xCursor=0;yCursor=0;pageMaxH=0;fn();}
async function run(){
 await makePage('00 · Design System',()=>{
  for(const [theme,c] of [['Light',C.light],['Dark',C.dark]]){
   let b=frame('Foundations / '+theme+' / Color · type · elevation',1320,940,c);pageTitle(b,'MYFOLIO / TOKENS',theme+' theme',theme==='Light'?'Readable surfaces for the public identity and CMS':'Deep neutral surfaces with quiet green accent',48,86,900,c);
   const colors=[['Background',c.bg],['Surface',c.surface],['Elevated',c.elev],['Primary text',c.text],['Secondary text',c.muted],['Border',c.border],['Accent',c.accent]];
   colors.forEach((v,i)=>{let xx=48+(i%4)*300,yy=190+Math.floor(i/4)*130;rect(b,xx,yy,260,78,v[1],12,c.border,'Token / '+v[0]);txt(b,v[0],xx,yy+88,140,12,c.text,{weight:600});txt(b,v[1],xx+150,yy+88,110,11,c.muted);});
   txt(b,'Inter · English',48,480,360,22,c.text,{weight:700});txt(b,'Vazirmatn · فارسی',450,480,400,22,c.text,{weight:700,fa:true});
   txt(b,'Type scale 12 / 14 / 16 / 24 / 32 / 48 · Line height 1.5 · Spacing 4 / 8 / 12 / 16 / 24 / 32 / 48',48,530,1140,13,c.muted);
   button(b,'Primary action',48,590,180,c,'primary');button(b,'Secondary action',250,590,180,c,'secondary');pill(b,'Featured',470,597,100,c.accent,c.soft);pill(b,'Demo content',590,597,125,c.warn,c.elev);
   txt(b,'Theme preference',48,635,140,11,c.muted,{weight:650});pill(b,'Light',200,630,74,c.muted,c.elev);pill(b,'Dark',284,630,74,c.muted,c.elev);pill(b,'System',368,630,86,c.accent,c.soft);
   rect(b,48,670,420,210,c.surface,14,c.border,'Component / Project card');rect(b,64,686,388,78,c.elev,10,null,'Media / Demo');txt(b,'DEMO · Project title',64,780,360,16,c.text,{weight:650});txt(b,'Reusable card · media, title, summary, meta',64,814,360,12,c.muted);
   rect(b,500,670,370,210,c.surface,14,c.border,'Component / Form field');txt(b,'Label',520,690,300,11,c.muted);rect(b,520,718,330,44,c.bg,8,c.border,'Input / default');txt(b,'Editable value',534,732,280,12,c.text);rect(b,520,778,330,44,c.bg,8,c.accent,'Input / focus');txt(b,'Keyboard focus · visible accent',534,792,290,11,c.accent);
   rect(b,900,670,360,210,c.surface,14,c.border,'Component / Timeline node');rect(b,930,700,2,132,c.border,1,null,'Timeline connector');ellipse(b,921,714,20,20,c.accent,'Timeline node / featured');card(b,965,700,270,150,c);pill(b,'Experience',980,716,100,c.accent,c.soft);txt(b,'DEMO · Professional milestone',980,760,240,13,c.text,{weight:600});txt(b,'Year · summary · direct URL',980,798,240,11,c.muted);
  }
  let b=frame('Component library / States & patterns',1320,820,C.light);pageTitle(b,'COMPONENTS','Shared patterns','Variants use the same names, spacing and interaction states across public and CMS.',48,82,900,C.light);
  const names=['Navigation / desktop','Navigation / mobile sheet','Contact drawer / bottom sheet','Filter / selected + idle','Button / hover + focus + disabled','Modal / confirmation','Post row / timeline controls','Project gallery / thumbnails'];names.forEach((n,i)=>{let xx=48+(i%4)*310,yy=190+Math.floor(i/4)*250;card(b,xx,yy,280,205,C.light,'Component / '+n);pill(b,'COMPONENT',xx+14,yy+14,108,C.light.accent,C.light.soft);txt(b,n,xx+14,yy+56,250,14,C.light.text,{weight:650});txt(b,['Selected · hover · focus · disabled','RTL / LTR · keyboard accessible','Reduced motion · history-aware URL','Visible focus ring and contrast','Dialog backdrop + close action','Focus order documented'][i%6],xx+14,yy+100,250,12,C.light.muted,{h:40});button(b,i%2?'Open state':'Preview state',xx+14,yy+154,150,C.light,i%2?'secondary':'primary');});
  txt(b,'PENPOT LIBRARY COMPONENTS · BUTTON · BADGE · POST CARD · TIMELINE NODE',48,710,1200,12,C.light.accent,{weight:700});
  const lib=penpot.library&&penpot.library.local;
  if(lib){
   const entries=[['Action / Primary',48,748,180,42,C.light.accent,'Primary action'],['Badge / Featured',260,755,132,28,C.light.soft,'Featured'],['Card / Post',430,748,260,70,C.light.surface,'DEMO · Post summary'],['Timeline / Featured node',730,748,220,70,C.light.surface,'2025 · DEMO milestone']];
   entries.forEach(([name,xx,yy,ww,hh,fill,label],i)=>{const shape=penpot.createRectangle();shape.name=name+' / Surface';shape.x=xx;shape.y=yy;shape.resize(ww,hh);shape.fills=[{fillColor:fill}];shape.borderRadius=i===1?14:10;if(i===2||i===3)shape.strokes=[{strokeColor:C.light.border,strokeWidth:1}];b.appendChild(shape);const labelShape=penpot.createText(label);labelShape.name=name+' / Label';labelShape.x=xx+12;labelShape.y=yy+Math.max(6,Math.floor((hh-20)/2));labelShape.resize(ww-24,24);labelShape.fontFamily='Inter';labelShape.fontSize='12';labelShape.fontWeight='600';labelShape.fills=[{fillColor:i===0?'#FFFFFF':C.light.text}];labelShape.align=i===0?'center':'left';labelShape.direction='ltr';b.appendChild(labelShape);const component=lib.createComponent([shape,labelShape]);component.name=name;});
  }
 });
 await makePage('01 · Public website',()=>{for(const t of [C.light,C.dark])for(const fa of [false,true])for(const m of [false,true])homepage(t,fa,m);});
 await makePage('02 · Case studies',()=>{for(const t of [C.light,C.dark])for(const fa of [false,true])for(const m of [false,true])projectDetail(t,fa,m);});
 await makePage('03 · Public interactions',()=>{for(const t of [C.light,C.dark])for(const fa of [false,true]){interactionState(t,fa,false,'Contact drawer');interactionState(t,fa,true,'Contact bottom sheet');interactionState(t,fa,true,'Responsive navigation');}});
 await makePage('04 · CMS screens',()=>{
  const views=[['Dashboard','داشبورد'],['Profile','پروفایل'],['Posts','پست‌ها و تایم‌لاین'],['Categories','دسته‌بندی و برچسب‌ها'],['Skills','مهارت‌ها و فناوری‌ها'],['Media','کتابخانه رسانه'],['Messages','پیام‌ها'],['SEO','سئو و تنظیمات'],['Preview','پیش‌نمایش محتوا']];
  for(const t of [C.light,C.dark])for(const [en,fa] of views)for(const rtl of [false,true])cms(t,rtl,en==='Categories'?'Categories':en==='Skills'?'Skills':en==='Media'?'Media':en==='Messages'?'Messages':en==='SEO'?'SEO':en==='Preview'?'Preview':en==='Posts'?'Posts':en, false);
  for(const t of [C.light,C.dark])for(const rtl of [false,true]){cms(t,rtl,'Posts',true);cms(t,rtl,'Dashboard',true);editor(t,rtl);cmsMobile(t,rtl,'Dashboard');cmsMobile(t,rtl,'Posts');editorMobile(t,rtl);}
 });
 return 'Complete';
}
penpot.ui.open('Myfolio · Building editable screens', 'ui.html', {width:320,height:140});
run().then(()=>{console.log('Myfolio screens generated');penpot.ui.sendMessage({type:'myfolio-status',text:'Complete · frames created'});}).catch(e=>{console.error(e);penpot.ui.sendMessage({type:'myfolio-status',text:'Stopped · '+String(e&&e.message||e)});});
