const ICONS = {"avatar": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\" viewBox=\"0 0 120 120\"><path fill=\"#2156B5\" fill-rule=\"evenodd\" d=\"M60,0 A60,60 0,1 0,60,120 A60,60 0,1 0,60,0 M60,26 A19,19 0,1 1,60,64 A19,19 0,1 1,60,26 M23,95 C28,62 92,62 97,95 Q60,126 23,95Z\"/></svg>", "profile": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#2156B5\" stroke-width=\"1.8\" stroke-linejoin=\"round\" d=\"M12,3 A4,4 0,1 0,12,11 A4,4 0,1 0,12,3 M4,21 Q4,14 12,14 Q20,14 20,21Z\"/></svg>", "mail": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#172F54\" stroke-width=\"1.8\" stroke-linejoin=\"round\" d=\"M3,5H21V19H3Z M3,6L12,13L21,6\"/></svg>"};
const FIELDS = [["ФИО", "Копейкин"], ["Группа", "3.2ИСИП-4"], ["Специальность", "Информационные системы и программирование"]];
async function build() {
  const fonts = ['Regular', 'Bold'].map(style => ({family: 'Inter', style}));
  await Promise.all(fonts.map(f => figma.loadFontAsync(f)));
  const blue = '#2156B5', ink = '#172F54', white = '#FFFFFF';
  function paint(hex) {
    const [r,g,b] = hex.slice(1).match(/../g).map(s => parseInt(s,16)/255);
    return [{type: 'SOLID', color:{r,g,b}}];
  }
  function frame(parent, name, x,y,w,h) {
    const n = figma.createFrame();
    parent.appendChild(n);
    n.name=name; n.resize(w,h); n.x=x; n.y=y; n.fills=[];
    return n;
  }
  function label(parent, text, size, bold, color, x,y,w) {
    const n=figma.createText();
    parent.appendChild(n); n.fontName=fonts[bold ? 1:0]; n.fontSize=size;
    n.characters=text; n.fills=paint(color); n.x=x; n.y=y;
    if(w) { n.resize(w,n.height); n.textAutoResize='HEIGHT'; }
    return n;
  }
  const screen=frame(figma.currentPage,'Профиль студента',0,0,360,800);
  screen.fills=paint(white);
  label(screen,'Профиль студента',24,true,ink,24,24);
  function symbol(key,x,y,size) {
    const icon=figma.createNodeFromSvg(ICONS[key]);
    screen.appendChild(icon); icon.name=key; icon.resize(size,size); icon.x=x; icon.y=y;
  }
  symbol('avatar',120,89,120);
  const fields=frame(screen,'Данные студента',24,241,312,200);
  fields.layoutMode='VERTICAL'; fields.itemSpacing=16;
  fields.primaryAxisSizingMode='AUTO'; fields.counterAxisSizingMode='FIXED';
  for(const [key,value] of FIELDS) {
    const row=frame(fields,key,0,0,312,44);
    row.layoutMode='VERTICAL'; row.itemSpacing=4; row.primaryAxisSizingMode='AUTO';
    row.counterAxisSizingMode='FIXED';
    label(row,key,14,false,blue,0,0);
    label(row,value,18,true,ink,0,0,312);
  }
  const button=frame(screen,'Показать контакты',24,fields.y+fields.height+32,312,52);
  button.cornerRadius=12; button.fills=paint(blue);
  const caption=label(button,'Показать контакты',16,true,white,0,0);
  caption.x=(312-caption.width)/2;caption.y=(52-caption.height)/2;
  const line=frame(screen,'Разделитель',0,727,360,1);
  line.fills=paint(blue);line.opacity=0.14;
  symbol('profile',78,752,24);symbol('mail',258,752,24);
  screen.x=figma.viewport.center.x-180; screen.y=figma.viewport.center.y-400;
  figma.currentPage.selection=[screen];
  figma.viewport.scrollAndZoomIntoView([screen]);
  figma.closePlugin('Карточка создана');
}
build().catch(error=>figma.closePlugin(String(error)));
