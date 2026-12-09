penpot.ui.open('Myfolio API verification', 'ui.html', {width:320,height:140});
try {
  const p = penpot.createPage();
  p.name = 'TEMP · API check';
  penpot.ui.sendMessage({type:'myfolio-status', text:'Penpot API can create pages.'});
} catch (e) {
  console.error(e);
  penpot.ui.sendMessage({type:'myfolio-status', text:'API error: '+String(e&&e.message||e)});
}
