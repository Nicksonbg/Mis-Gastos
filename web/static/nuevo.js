// Ingresos, cuentas, importar el extracto y bienvenida en la web.
// Mismo código que la versión móvil: aquí S es una copia y save() manda al servidor solo lo que cambia.
(function(){
if(!window.PB_N)return;
const{rmQ,muelle,proyecta,goma,toque,ritmo,cuenta}=window.PBm;
const TR={"borrar":["Borrar","Delete","Изтрий"],"cam_err":["No se ha podido guardar. Comprueba tu conexión y vuelve a probar.","Couldn't save. Check your connection and try again.","Не можа да се запази. Провери връзката и опитай пак."],"cancel":["Cancelar","Cancel","Отказ"],"cats":["Vivienda|Préstamos|Tarjetas|Suministros|Formación|Salud|Ocio|Transporte|Suscripciones","Housing|Loans|Cards|Utilities|Training|Health|Leisure|Transport|Subscriptions","Жилище|Заеми|Карти|Сметки|Обучение|Здраве|Свободно време|Транспорт|Абонаменти"],"cats_dia":["Supermercado|Restaurantes|Transporte|Ocio|Compras|Salud|Hogar|Otros","Groceries|Restaurants|Transport|Leisure|Shopping|Health|Home|Other","Храна|Ресторанти|Транспорт|Свободно време|Покупки|Здраве|Дом|Други"],"editar":["Editar","Edit","Редактирай"],"f_categoria":["Categoría","Category","Категория"],"f_concepto":["Concepto","Description","Описание"],"f_fecha":["Fecha","Date","Дата"],"f_importe":["Importe (€)","Amount (€)","Сума (€)"],"g_t_dia":["Día a día","Day to day","Ежедневни"],"g_t_fijos":["Fijos","Fixed","Фиксирани"],"g_t_ing":["Ingresos","Income","Приходи"],"imp_all":["Marcar todo","Select all","Избери всички"],"imp_badfile":["No encuentro movimientos en {f}. Prueba con el Excel o el CSV de tu banco.","I can't find transactions in {f}. Try your bank's Excel or CSV.","Не намирам движения в {f}. Пробвай с Excel или CSV."],"imp_btn":["Importar","Import","Импорт"],"imp_ca":["Cargo y abono","Debit and credit","Дебит и кредит"],"imp_col_c":["Concepto","Concept","Описание"],"imp_col_f":["Fecha","Date","Дата"],"imp_col_i":["Importe","Amount","Сума"],"imp_col_map":["Cambiar columnas","Change columns","Смени колоните"],"imp_cta":["Mi cuenta","My account","Моята сметка"],"imp_ej":["¿Sin archivo a mano? Prueba con uno inventado:","No file handy? Try a made-up one:","Нямаш файл? Пробвай с измислен:"],"imp_ej_pdf":["PDF de ejemplo","Sample PDF","Примерен PDF"],"imp_ej_xls":["Excel de ejemplo","Sample Excel","Примерен Excel"],"imp_file":["Elegir PDF, Excel o CSV","Choose PDF, Excel or CSV","Избери PDF, Excel или CSV"],"imp_go":["Guardar {n}","Save {n}","Запази {n}"],"imp_intro":["Descarga los movimientos en la web o la app de tu banco y elígelos aquí. Puedes subir varios archivos a la vez.","Download your transactions from your bank's site or app and choose them here. You can add several files at once.","Изтегли движенията от банката и ги избери тук. Можеш да качиш няколко файла наведнъж."],"imp_ley":["Leyendo {f}…","Reading {f}…","Чета {f}…"],"imp_lib":["No se pudo cargar el lector. Comprueba tu conexión.","Couldn't load the reader. Check your connection.","Четецът не се зареди. Провери връзката."],"imp_ok":["Guardados {g} gastos y {i} ingresos ✓","Saved {g} expenses and {i} income ✓","Запазени {g} разхода и {i} прихода ✓"],"imp_pass":["{f} tiene contraseña. Guárdalo sin contraseña o usa el Excel o el CSV.","{f} is password-protected. Save it without a password or use Excel or CSV.","{f} е с парола. Запази го без парола или използвай Excel или CSV."],"imp_priv":["El archivo se lee en tu dispositivo. No se sube a ningún sitio.","The file is read on your device. It isn't uploaded anywhere.","Файлът се чете на устройството ти. Не се качва никъде."],"imp_r_dup":["Parece que ya lo tienes","Looks like you already have it","Изглежда вече го имаш"],"imp_r_fijo":["Ya está en Fijos: {n}","Already in Fixed: {n}","Вече е във Фиксирани: {n}"],"imp_r_ing":["Ya está en Ingresos: {n}","Already in Income: {n}","Вече е в Приходи: {n}"],"imp_s_g":["{n} gastos · {a}","{n} expenses · {a}","{n} разхода · {a}"],"imp_s_i":["{n} ingresos · {a}","{n} income · {a}","{n} прихода · {a}"],"imp_s_no":["{n} sin marcar","{n} not selected","{n} неизбрани"],"imp_saldo":["Guardar también el saldo: {x} a {d}","Also save the balance: {x} on {d}","Запази и салдото: {x} към {d}"],"imp_scan":["{f} es una imagen escaneada y no se puede leer. Descarga el PDF original o el Excel desde tu banco.","{f} is a scanned image and can't be read. Download the original PDF or Excel from your bank.","{f} е сканирано изображение и не може да се прочете. Изтегли оригиналния PDF или Excel."],"imp_t":["Importar del banco","Import from bank","Импорт от банка"],"in_add":["+ Añadir ingreso","+ Add income","+ Добави приход"],"in_borrar":["¿Borrar el ingreso «{n}»?","Delete income “{n}”?","Да се изтрие ли приходът „{n}“?"],"in_edit":["Editar ingreso","Edit income","Редакция на приход"],"in_f_dia":["Día de cobro (1-31)","Day you get paid (1-31)","Ден на получаване (1-31)"],"in_fijo":["Cada mes","Every month","Всеки месец"],"in_lbl":["Ingresos","Income","Приходи"],"in_new":["Nuevo ingreso","New income","Нов приход"],"in_nota":["Los ingresos de cada mes se suman solos. No hace falta apuntarlos otra vez.","Monthly income is added automatically. No need to enter it again.","Месечните приходи се добавят сами."],"in_ph":["Nómina, alquiler, venta…","Salary, rent, sale…","Заплата, наем, продажба…"],"in_queda":["Te quedan este mes","Left this month","Остават ти този месец"],"in_tot":["Total de ingresos","Total income","Общо приходи"],"in_una":["Una vez","Once","Еднократно"],"in_vacio":["No hay ingresos este mes. Añade tu nómina o cualquier otro cobro.","No income this month. Add your salary or any other payment.","Няма приходи този месец. Добави заплата или друг приход."],"lbl_idioma":["Idioma","Language","Език"],"meses":["enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre","January|February|March|April|May|June|July|August|September|October|November|December","януари|февруари|март|април|май|юни|юли|август|септември|октомври|ноември|декември"],"no":["No","No","Не"],"ob1_h":["Tus ingresos al mes","Your monthly income","Месечните ти приходи"],"ob1_n":["Puedes cambiarlo cuando quieras.","You can change it any time.","Можеш да го промениш по всяко време."],"ob1_p":["Lo que entra en un mes normal. Con esto la app calcula cuánto te queda.","What comes in on a normal month. The app uses it to work out what's left.","Колко влиза в обикновен месец. С това приложението смята колко ти остава."],"ob2_1":["Alquiler o hipoteca","Rent or mortgage","Наем или ипотека"],"ob2_2":["Luz, agua y gas","Power, water and gas","Ток, вода и газ"],"ob2_3":["Móvil e internet","Phone and internet","Телефон и интернет"],"ob2_4":["Suscripciones","Subscriptions","Абонаменти"],"ob2_5":["Gimnasio","Gym","Фитнес"],"ob2_a":["+ Añadir otro gasto","+ Add another","+ Добави друг"],"ob2_h":["Tus gastos fijos","Your fixed expenses","Фиксираните ти разходи"],"ob2_o":["Otro gasto","Other expense","Друг разход"],"ob2_p":["Lo que pagas todos los meses. Rellena los que tengas y añade los tuyos.","What you pay every month. Fill in the ones you have and add your own.","Какво плащаш всеки месец. Попълни своите и добави други."],"ob2_t":["Total al mes","Monthly total","Общо на месец"],"ob3_h":["¿Tienes préstamos?","Do you have loans?","Имаш ли заеми?"],"ob3_n":["No tengo ninguno","I have none","Нямам"],"ob3_p":["Un coche a plazos, un préstamo personal, la hipoteca… La app lleva la cuenta de las cuotas.","A car loan, a personal loan, the mortgage… The app keeps track of the payments.","Кола на изплащане, личен заем, ипотека… Приложението следи вноските."],"ob3_s":["Los añado después","I'll add them later","Ще ги добавя после"],"ob4_h":["¿Quieres seguir tus inversiones?","Do you want to track investments?","Искаш ли да следиш инвестиции?"],"ob4_n":["Esconderlas","Hide them","Скрий ги"],"ob4_p":["Acciones, fondos o cripto, solo para verlas. Si no inviertes, escondemos esa parte.","Stocks, funds or crypto, view only. If you don't invest, we hide that section.","Акции, фондове или крипто, само за преглед. Ако не инвестираш, скриваме тази част."],"ob4_s":["Mostrar Inversiones","Show Investments","Покажи Инвестиции"],"ob5_e":["Interés compuesto: lo que ahorras da intereses, y esos intereses también dan intereses.","Compound interest: your savings earn interest, and that interest earns interest too.","Сложна лихва: спестеното носи лихва, а тя също носи лихва."],"ob5_h":["¿Te interesa ahorrar a largo plazo?","Interested in long-term saving?","Интересува ли те дългосрочно спестяване?"],"ob5_n":["Ahora no","Not now","Не сега"],"ob5_p":["La calculadora de interés compuesto te enseña cuánto puede crecer tu dinero con los años.","The compound interest calculator shows how your money could grow over the years.","Калкулаторът за сложна лихва показва колко могат да нараснат парите ти."],"ob5_s":["Mostrar Interés","Show Interest","Покажи Лихва"],"ob6_add":["Añadir","Add","Добави"],"ob6_c":["Concepto","Description","Описание"],"ob6_h":["Tu dinero, en vivo","Your money, live","Парите ти на живо"],"ob6_n":["Lo que añadas aquí se guarda en tu día a día.","Anything you add here is saved to your day-to-day.","Добавеното тук се записва в ежедневните разходи."],"ob6_p":["Añade una compra y mira cómo baja lo que te queda.","Add a purchase and watch what's left go down.","Добави покупка и виж как намалява остатъкът."],"ob6_q":["Café|Comida|Compra|Gasolina","Coffee|Lunch|Groceries|Fuel","Кафе|Обяд|Пазар|Гориво"],"ob_back":["Atrás","Back","Назад"],"ob_end":["Ir a mi resumen","Go to my summary","Към обобщението"],"ob_h":["Te damos la bienvenida","Welcome","Добре дошъл"],"ob_mon":["Moneda","Currency","Валута"],"ob_next":["Siguiente","Next","Напред"],"ob_p":["Unas pocas preguntas y la app queda lista. Tardas un minuto.","A few questions and the app is ready. It takes a minute.","Няколко въпроса и приложението е готово. Отнема минута."],"ob_skip":["Lo hago luego","I'll do it later","По-късно"],"ob_start":["Empezar","Start","Започни"],"ob_step":["Paso {a} de {b}","Step {a} of {b}","Стъпка {a} от {b}"],"pa_add":["Añadir el saldo de mis cuentas","Add my account balances","Добави салдата ми"],"pa_cta":["Cuentas","Accounts","Сметки"],"pa_dlg":["Tus cuentas","Your accounts","Твоите сметки"],"pa_dlg_p":["Escribe el saldo de cada cuenta. También se actualiza al importar el extracto del banco.","Enter each account's balance. It also updates when you import a bank statement.","Въведи салдото на всяка сметка. Обновява се и при импорт от банката."],"pa_edit":["Editar cuentas","Edit accounts","Редактирай сметките"],"pa_inv":["Inversiones","Investments","Инвестиции"],"pa_mas":["+ Otra cuenta","+ Another account","+ Още една сметка"],"pa_nom":["Nombre","Name","Име"],"pa_nota":["Lo que tienes menos lo que debes","What you have minus what you owe","Това, което имаш, минус това, което дължиш"],"pa_pres":["Préstamos pendientes","Outstanding loans","Оставащи заеми"],"pa_saldo":["Saldo (€)","Balance (€)","Салдо (€)"],"pa_sin":["Sin contar {n} inversión sin precio","Excludes {n} investment without a price","Без {n} инвестиция без цена"],"pa_t":["Tu patrimonio","Your net worth","Нетно състояние"],"quitar":["Quitar","Remove","Премахни"],"sa_1":["Buenos días","Good morning","Добро утро"],"sa_2":["Buenas tardes","Good afternoon","Добър ден"],"sa_3":["Buenas noches","Good evening","Добър вечер"],"save":["Guardar","Save","Запази"],"si":["Sí","Yes","Да"],"th_concepto":["Concepto","Expense","Разход"],"th_importe":["Importe","Amount","Сума"]},LANGS={es:{loc:'es-ES',dec:',',sep:'/'},en:{loc:'en-GB',dec:'.',sep:'/'},bg:{loc:'bg-BG',dec:',',sep:'.'}},IDX={es:0,en:1,bg:2};
let lang=window.PB_LANG||'es';const S=PB_N.S,curUid='web',oculto=!!window.PB_OC,$=s=>document.querySelector(s);
const mon=()=>S.ajustes&&S.ajustes.moneda||'EUR';
const fmtM=(c,d)=>new Intl.NumberFormat(LANGS[lang].loc,Object.assign({style:'currency',currency:c,currencyDisplay:'narrowSymbol',useGrouping:'always'},d==null?{}:{maximumFractionDigits:d,minimumFractionDigits:0}));
const sim=c=>(fmtM(c||mon(),0).formatToParts(0).find(x=>x.type==='currency')||{value:'€'}).value;
const t=(k,p)=>{let s=TR[k]?TR[k][IDX[lang]]:k;if(mon()!=='EUR')s=s.replace('(€)','('+sim()+')');return p?s.replace(/\{(\w+)\}/g,(_,a)=>p[a]??''):s};
const money=v=>oculto?'•••• '+sim():fmtM(mon()).format(+v||0),icEur=v=>fmtM(mon(),0).format(Math.round(+v||0)),dec=s=>String(s).replace('.',LANGS[lang].dec);
const r2=v=>Math.round((+v||0)*100)/100,pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fmtD=s=>{if(!s)return'';const[y,m,d]=s.split('-');const p=LANGS[lang].sep;return d+p+m+p+y},parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const todayISO=()=>iso(new Date()),uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function addMonths(a,k,day){const d=parse(a),x=new Date(d.getFullYear(),d.getMonth()+k,1),u=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(day??d.getDate(),u));return iso(x)}
const mkOf=off=>{const n=new Date(),d=new Date(n.getFullYear(),n.getMonth()+off,1);return d.getFullYear()+'-'+pad(d.getMonth()+1)},cobraEn=(g,m)=>!(g.meses&&g.meses.length)||g.meses.includes(m);
const textos=()=>{document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});document.querySelectorAll('[data-ip]').forEach(e=>{e.placeholder=t(e.dataset.ip)});document.querySelectorAll('[data-it]').forEach(e=>{e.title=e.ariaLabel=t(e.dataset.it)})};
const setLang=l=>{lang=l;document.documentElement.lang=l;document.cookie='pb_lang='+l+';path=/;max-age=31536000;samesite=lax'+(location.protocol==='https:'?';secure':'');textos()};

/* -- Guardar: se envían las diferencias, no todos los datos -- */
const LISTAS=['gastos','movimientos','ingresos','cuentas'],foto=()=>LISTAS.reduce((o,k)=>(o[k]=new Map((S[k]||[]).map(x=>[x.id,JSON.stringify(x)])),o),{});
let base=foto(),ajB=JSON.stringify(S.ajustes||{}),aviso='',destino='';
function pbToast(m){aviso=m}
function dice(m){let e=$('#pb-toast');if(!e){e=document.createElement('div');e.id='pb-toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=m;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),3200)}
const showTab=()=>{destino='/'};
async function envia(){const b={};LISTAS.forEach(k=>{const ya=new Set((S[k]||[]).map(x=>x.id)),put=(S[k]||[]).filter(x=>base[k].get(x.id)!==JSON.stringify(x)),del=[...base[k].keys()].filter(i=>!ya.has(i));if(put.length||del.length)b[k]={put,del}});
  if(JSON.stringify(S.ajustes||{})!==ajB)b.ajustes=S.ajustes;if(!Object.keys(b).length)return;
  try{try{window.pbFresh&&await window.pbFresh()}catch(e){}
    const r=await fetch('/api/cambios',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw new Error(r.status);
    if(aviso)try{sessionStorage.setItem('pb-aviso',aviso)}catch(e){}
    if(destino&&destino!==location.pathname)location.href=destino;else location.reload()}
  catch(e){dice(t('cam_err'));reintenta()}}
/* Sin conexión no se pierde lo escrito: se vuelve a intentar al recuperar la red */
let espera=null;function reintenta(){if(espera)return;espera=()=>{removeEventListener('online',espera);espera=null;envia()};addEventListener('online',espera)}
const save=()=>{setTimeout(envia,0)};
try{const m=sessionStorage.getItem('pb-aviso');if(m){sessionStorage.removeItem('pb-aviso');dice(m)}}catch(e){}
const ask=(q,m,ok,a,malo)=>new Promise(r=>{const d=$('#dlg-ok');$('#dlg-ok-t').textContent=q;$('#dlg-ok-m').textContent=m||'';d.addEventListener('close',()=>r(d.returnValue==='ok'),{once:true});d.showModal()});

/* ---- Saludo según la hora del dispositivo ---- */
const SAL={es:[6,14,21],en:[5,12,18],bg:[5,11,18]};
function saludo(nombre){const e=$('#saludo');if(!e)return;const h=new Date().getHours(),[m,td,n]=SAL[lang]||SAL.es,k=h>=m&&h<td?'sa_1':h>=td&&h<n?'sa_2':'sa_3',x=String(nombre||'').trim().split(/\s+/)[0];e.textContent=t(k)+(x?', '+x:'')}

saludo(PB_N.nombre);document.addEventListener('visibilitychange',()=>{if(!document.hidden)saludo(PB_N.nombre)});
textos();
if($('#dlg-ing')){
(function(){
  const dI=$('#dlg-imp');if(!dI)return;
  const CAT=[[/mercadon|carrefour|lidl|aldi|\bdia\b|consum|eroski|alcampo|supercor|hiperdino|spar\b|\bsuper\b|aliment|panad/i,'Supermercado'],
    [/repsol|cepsa|moeve|gasolin|carbur|galp|shell|\bbp\b|disa\b|parking|aparcam|renfe|metro|\bbus\b|guagua|taxi|uber|cabify|peaje|autopista/i,'Transporte'],
    [/restaur|\bbar\b|cafe|burger|mcdonald|telepizza|glovo|just ?eat|pizz/i,'Restaurantes'],
    [/farmac|clinic|hospital|dentist|medic|sanitas|adeslas|optica/i,'Salud'],
    [/endesa|iberdrola|naturgy|fenie|\bluz\b|\bagua\b|\bgas\b|movistar|vodafone|orange|\bdigi\b|yoigo|\bo2\b|internet|telef/i,'Suministros'],
    [/netflix|spotify|\bhbo\b|disney|prime ?video|amazon ?prime|youtube|dazn|suscrip|icloud|google one/i,'Suscripciones'],
    [/\bzara\b|h&m|primark|decathl|amazon|aliexpress|corte ingl|\bropa\b|\bnike\b|adidas|ikea|leroy/i,'Compras'],
    [/alquil|hipotec|comunidad|seguro|mapfre|mutua|\baxa\b|allianz/i,'Vivienda']];
  const ALIAS={Supermercado:['cats_dia',0],Restaurantes:['cats_dia',1],Transporte:['cats_dia',2],Compras:['cats_dia',4],Salud:['cats_dia',5],Vivienda:['cats',0],Suministros:['cats',3],Suscripciones:['cats',8]};
  const guess=c=>{const x=CAT.find(y=>y[0].test(c||''));if(!x)return'';const a=ALIAS[x[1]];return t(a[0]).split('|')[a[1]]};
  const plain=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const MESN={ene:1,jan:1,feb:2,mar:3,abr:4,apr:4,may:5,jun:6,jul:7,ago:8,aug:8,sep:9,set:9,oct:10,nov:11,dic:12,dec:12};
  let rows=[],saldo=null,tab=null;

  /* -- Números y fechas -- */
  function pNum(s){if(typeof s==='number')return s;s=String(s??'').replace(/[−–]/g,'-').replace(/[^\d.,\-+()]/g,'');if(!/\d/.test(s))return NaN;
    const neg=/-|\(/.test(s);s=s.replace(/[-+()]/g,'');const c=s.lastIndexOf(','),p=s.lastIndexOf('.');
    if(c>=0&&p>=0)s=c>p?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');
    else if(c>=0)s=/^\d{1,3}(,\d{3}){2,}$/.test(s)?s.replace(/,/g,''):s.replace(',','.');
    else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
    const v=parseFloat(s);return isNaN(v)?NaN:neg?-v:v}
  const okD=(y,m,d)=>m>=1&&m<=12&&d>=1&&d<=new Date(y,m,0).getDate()?y+'-'+pad(m)+'-'+pad(d):'';
  function pDate(s,ref){if(s instanceof Date)return isNaN(s)?'':iso(s);s=plain(s);let m;
    if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return okD(+m[1],+m[2],+m[3]);
    if(m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4}|\d{2})(?!\d)/))return okD(m[3].length===2?2000+ +m[3]:+m[3],+m[2],+m[1]);
    if((m=s.match(/^(\d{1,2})[ \-\/]+(?:de )?([a-z]{3})[a-z]*\.?(?:[ \-\/]+(?:de )?(\d{4}|\d{2})(?![\d.,]))?/))&&MESN[m[2]])return m[3]?okD(m[3].length===2?2000+ +m[3]:+m[3],MESN[m[2]],+m[1]):ref?conAnio(MESN[m[2]],+m[1],ref):'';
    if(ref&&(m=s.match(/^(\d{1,2})[\/\-](\d{1,2})(?![\d\/\-.,])/)))return conAnio(+m[2],+m[1],ref);
    return''}
  function conAnio(m,d,ref){const y=+ref.slice(0,4),f=okD(y,m,d);return f&&f>addMonths(ref,0)&&f>iso(new Date(parse(ref).getTime()+6*864e5))?okD(y-1,m,d):f}
  const isN=v=>typeof v==='number'||(typeof v==='string'&&/\d/.test(v)&&!/[a-z]{4,}/i.test(v)&&!pDate(v)&&!isNaN(pNum(v)));

  /* -- CSV -- */
  function csv(buf){let s=new TextDecoder('utf-8').decode(buf);if(s.includes('\ufffd'))s=new TextDecoder('windows-1252').decode(buf);s=s.replace(/^\ufeff/,'');
    const ls=s.split(/\r?\n/).filter(x=>x.trim());let best=';',bn=-1;[';','\t','|',','].forEach(d=>{const n=ls.slice(0,60).filter(l=>l.split(d).length>=3).length;if(n>bn){bn=n;best=d}});
    return ls.map(l=>{const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const h=l[i];if(h==='"'){if(q&&l[i+1]==='"'){c+='"';i++}else q=!q}else if(h===best&&!q){o.push(c.trim());c=''}else c+=h}o.push(c.trim());return o})}

  /* -- Librerías propias, solo cuando hacen falta -- */
  const libs={};
  const lib=(src,g)=>window[g]?Promise.resolve(window[g]):(libs[src]=libs[src]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>ok(window[g]);s.onerror=()=>{delete libs[src];no(new Error('lib'))};document.head.appendChild(s)}));
  async function excel(buf){const X=await lib('/static/vendor/xlsx.full.min.js','XLSX');let wb;
    try{wb=X.read(buf,{type:'array',cellDates:true})}catch(e){throw new Error(/password|encrypt/i.test(e.message)?'pass':'bad')}
    return wb.SheetNames.map(n=>X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:'',blankrows:false})).sort((a,b)=>b.length-a.length)[0]||[]}

  /* -- PDF: reconstruye las líneas por posición y busca fecha + concepto + importe -- */
  const AMT=/^[-+−–]?\s?(?:€\s?)?[-+−–]?(?:\d{1,3}(?:[.\s]\d{3})+|\d+),\d{2}\s?[-+]?\s?(?:€|eur)?$|^[-+−–]?\s?(?:€\s?)?(?:\d{1,3}(?:,\d{3})+|\d+)\.\d{2}\s?[-+]?\s?(?:€|eur)?$/i;
  const TAIL=/(?:^|\s)([-+−–]?\s?(?:\d{1,3}(?:\.\d{3})+|\d+),\d{2}\s?-?)\s?(?:€|eur)?$/i;
  async function pdf(buf){const J=await lib('/static/vendor/pdf.min.js','pdfjsLib');J.GlobalWorkerOptions.workerSrc='/static/vendor/pdf.worker.min.js';
    let doc;try{doc=await J.getDocument({data:new Uint8Array(buf),isEvalSupported:false}).promise}catch(e){throw new Error(e.name==='PasswordException'?'pass':'bad')}
    const lines=[];
    for(let p=1;p<=doc.numPages;p++){const tc=await(await doc.getPage(p)).getTextContent();const ls=[];
      tc.items.filter(i=>i.str.trim()).forEach(i=>{const y=i.transform[5],x=i.transform[4],h=Math.abs(i.transform[3])||i.height||9;let l=ls.find(l=>Math.abs(l.y-y)<Math.max(2,h*.35));if(!l)ls.push(l={y,h,it:[]});l.it.push({x,r:x+i.width,s:i.str,h})});
      ls.sort((a,b)=>b.y-a.y).forEach(l=>{l.it.sort((a,b)=>a.x-b.x);const c=[];l.it.forEach(i=>{const u=c[c.length-1],g=u?i.x-u.r:99;if(u&&g<i.h*.9){u.s+=(g>i.h*.12&&!/\s$/.test(u.s)?' ':'')+i.s;u.r=i.r}else c.push({...i})});c.forEach(i=>i.s=i.s.trim());lines.push({p,y:l.y,h:l.h,c,s:c.map(i=>i.s).join(' ')})})}
    doc.destroy();
    if(lines.reduce((a,l)=>a+l.s.length,0)<40)throw new Error('scan');
    const full=lines.flatMap(l=>l.s.match(/\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4}/g)||[]).map(x=>pDate(x)).filter(x=>x&&x<=addMonths(todayISO(),2)).sort(),ref=full.pop()||todayISO();
    let cols=null,last=null;const out=[];
    const TIPO=[['cargo',/cargo|debe|debito|salida|retirad|debit/],['abono',/abono|haber|credito|entrada|ingreso|credit/],['saldo',/saldo|balance|disponible/],['imp',/importe|cantidad|amount/]];
    for(const l of lines){
      const hd={};l.c.forEach(c=>{const k=TIPO.find(z=>z[1].test(plain(c.s)));if(k&&c.s.length<28&&!/\d/.test(c.s)&&!hd[k[0]])hd[k[0]]=c});
      if(Object.keys(hd).length>=2||(hd.imp&&/fecha|date/.test(plain(l.s)))){cols=hd;last=null;continue}
      let txt=l.s,f=pDate(txt,ref);
      if(!f){if(last&&last.p===l.p&&last.y-l.y<l.h*1.9&&!last.ext&&!l.c.some(c=>AMT.test(c.s))&&!/pagina|page|saldo|total|iban|www\.|telef|@/.test(plain(l.s))&&l.s.length<90){last.r[1]=(last.r[1]+' '+l.s).trim();last.ext=1}continue}
      let am=l.c.map(c=>({...c,s:c.s.replace(/(US|MX|COP|AR|R)?\$|£|CHF|USD|GBP|PLN|MXN|BRL|zł/g,'').trim()})).filter(c=>AMT.test(c.s)).map(c=>({v:pNum(c.s),sg:/[-+−–]/.test(c.s),c}));
      if(!am.length){let m,r=txt;while((m=r.match(TAIL))&&am.length<3){am.unshift({v:pNum(m[1]),sg:/[-+−–]/.test(m[1])});r=r.slice(0,m.index).trim()}txt=r}
      else txt=l.c.filter(c=>!AMT.test(c.s)).map(c=>c.s).join(' ');
      if(!am.length)continue;
      for(let k=0;k<2;k++)txt=txt.replace(/^\s*(\d{4}-\d{2}-\d{2}|\d{1,2}[\/\-.]\d{1,2}(?:[\/\-.]\d{2,4})?(?![\d,])|\d{1,2} (?:de )?(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?(?: (?:de )?\d{4})?)\s*/i,'');
      txt=txt.replace(/\s+(€|EUR)\s*$/i,'').trim();if(/^saldo|saldo (anterior|inicial|final)/i.test(txt))continue;
      let v=null,sal=null;
      if(cols&&am.every(a=>a.c)){am.forEach(a=>{let b=null,bd=1e9;for(const k in cols){const c=cols[k],d=Math.min(Math.abs(a.c.r-c.r),Math.abs((a.c.x+a.c.r-c.x-c.r)/2));if(d<bd){bd=d;b=k}}
        if(b==='saldo')sal=a.v;else if(v==null&&a.v)v=b==='cargo'?-Math.abs(a.v):b==='abono'?Math.abs(a.v):a.v})}
      if(v==null){const z=am.slice();sal=z.length>1?z.pop().v:null;v=z[z.length-1].v}
      const r=[f,txt,v,sal??''];out.push(r);last={p:l.p,y:l.y,r}}
    if(!out.length)throw new Error('bad');
    return[['Fecha','Concepto','Importe','Saldo'],...out]}

  /* -- Encuentra la cabecera y las columnas en cualquier tabla -- */
  const H={d:/^(f\.|fecha|date|data|дата|f\b)|date$/,c:/concepto|descrip|detalle|movimiento|comercio|description|details|основание|описание/,a:/importe|amount|cantidad|сума|^eur/,g:/cargo|debe\b|debito|debit|salida|дебит/,b:/abono|haber|credito|credit|entrada|кредит/,s:/saldo|balance|disponible|салдо|наличност/};
  function analiza(tb){tb=tb.map(r=>r.map(v=>v instanceof Date?v:typeof v==='string'?v.trim():v));
    let h=tb.slice(0,60).findIndex(r=>{const p=r.map(v=>typeof v==='string'?plain(v):'');return p.some(v=>H.d.test(v)&&!/\d/.test(v))&&p.some(v=>(H.a.test(v)||H.g.test(v)||H.b.test(v))&&!/\d/.test(v))});
    const n=Math.max(...tb.map(r=>r.length),0);let hdr,data;
    if(h>=0){hdr=tb[h].map(String);data=tb.slice(h+1)}else{hdr=Array.from({length:n},(_,i)=>'Col '+(i+1));data=tb}
    while(hdr.length<n)hdr.push('Col '+(hdr.length+1));data=data.filter(r=>r.some(v=>pDate(v)));
    const ph=hdr.map(plain),sc=hdr.map((_,i)=>{let d=0,nn=0,l=0;const z=data.slice(0,80);z.forEach(r=>{const v=r[i]??'';if(pDate(v))d++;else if(isN(v))nn++;else l+=String(v).length});return{d,n:nn,l:l/(z.length||1)}});
    const by=(re,ok)=>h<0?-1:ph.findIndex((x,i)=>re.test(x)&&ok(sc[i],x)),max=(f,no=[])=>sc.reduce((b,x,i)=>no.includes(i)?b:b<0||f(x)>f(sc[b])?i:b,-1);
    let di=by(H.d,(x,s)=>x.d&&!/valor/.test(s));if(di<0)di=by(H.d,x=>x.d);if(di<0)di=max(x=>x.d);
    const si=by(H.s,x=>x.n),gi=by(H.g,x=>1),bi=by(H.b,x=>1);let ai=by(H.a,(x,s)=>x.n&&!H.g.test(s)&&!H.b.test(s)),dos=false;
    if(ai<0&&gi>=0&&bi>=0&&gi!==bi)dos=true;else if(ai<0)ai=max(x=>x.n,[di,si]);
    let ci=by(H.c,x=>x.l>1);if(ci<0)ci=max(x=>x.l,[di,ai,si]);
    return{hdr,data,di,ci,ai:dos?-1:ai,gi,bi,si,puede:gi>=0&&bi>=0&&gi!==bi}}
  function aFilas(T){const o=T.data.map(r=>{let a=pNum(r[T.ai]);if(T.ai<0){const g=pNum(r[T.gi]),b=pNum(r[T.bi]);a=g?-Math.abs(g):b?Math.abs(b):NaN}
      return{f:pDate(r[T.di]),c:String(r[T.ci]??'').replace(/\s+/g,' ').trim(),a:r2(a),s:T.si>=0?pNum(r[T.si]):NaN}}).filter(x=>x.f&&x.a);
    // Sin signos: se deducen comparando el saldo de una línea con la siguiente
    if(o.length>1&&o.every(x=>x.a>0)&&o.some(x=>!isNaN(x.s))){const prueba=k=>o.map((x,i)=>{const q=o[i+k];if(!q||isNaN(q.s)||isNaN(x.s))return 0;const d=r2(x.s-q.s);return Math.abs(Math.abs(d)-x.a)<.011?Math.sign(d):0});
      const A=prueba(1),B=prueba(-1),n=z=>z.filter(Boolean).length,W=n(A)>=n(B)?A:B;if(n(W)*2>=o.length-1)o.forEach((x,i)=>{x.a*=W[i]||-1});else o.forEach(x=>x.a*=-1)}
    else if(o.length&&o.every(x=>x.a>0)&&T.ai>=0)o.forEach(x=>x.a*=-1);
    return o}
  function ultimoSaldo(o){const z=o.filter(x=>!isNaN(x.s));if(!z.length)return null;const a=z[0],b=z[z.length-1];
    // mismo día al principio y al final: decide la dirección del extracto
    const u=a.f>b.f?a:b.f>a.f?b:(z[1]&&Math.abs(r2(a.s-z[1].s)-a.a)<.011?a:b);return{v:r2(u.s),f:u.f}}

  /* -- Compara con lo que ya hay para no contar dos veces -- */
  const pal=s=>plain(s).split(/[^a-z0-9а-я]+/).filter(x=>x.length>3),comun=(a,b)=>{const A=pal(a);return pal(b).some(x=>A.includes(x))};
  const dd=(a,b)=>Math.abs(parse(a)-parse(b))/864e5;
  function marca(o){const us=new Set();return o.map(x=>{const ing=x.a>0,imp=Math.abs(x.a),r={f:x.f,c:x.c,imp,ing,cat:ing?'':guess(x.c),ok:true,por:''};
    const prev=(ing?(S.ingresos||[]).filter(y=>!y.fijo):S.movimientos||[]).find(y=>!us.has(y)&&!y.pendiente&&Math.abs(y.importe-imp)<.011&&y.fecha&&dd(y.fecha,x.f)<=3);
    if(prev){us.add(prev);r.ok=false;r.por=t('imp_r_dup');return r}
    const mk=x.f.slice(0,7),dia=+x.f.slice(8);
    if(ing){const g=(S.ingresos||[]).find(y=>y.fijo&&(!y.desde||y.desde<=mk)&&(Math.abs(y.importe-imp)<.011||comun(y.concepto,x.c)&&Math.abs(y.importe-imp)<=y.importe*.2));if(g){r.ok=false;r.por=t('imp_r_ing',{n:g.concepto})}}
    else{const cerca=y=>{if(!y.dia)return true;const k=Math.abs(y.dia-dia);return Math.min(k,30-k)<=6};
      const g=S.gastos.find(y=>(!y.desde||y.desde<=mk)&&cobraEn(y,+mk.slice(5))&&(Math.abs(y.importe-imp)<.011&&cerca(y)||comun(y.concepto,x.c)&&Math.abs(y.importe-imp)<=y.importe*.3));if(g){r.ok=false;r.por=t('imp_r_fijo',{n:g.concepto})}}
    return r}).sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:0)}

  /* -- Pantalla -- */
  const paso=n=>{$('#imp-step1').classList.toggle('hidden',n!==1);$('#imp-step2').classList.toggle('hidden',n!==2);$('#imp-go').classList.toggle('hidden',n!==2)};
  const msg=(s,bad)=>{const m=$('#imp-msg');m.textContent=s||'';m.style.color=bad?'var(--bad)':'var(--muted)'};
  function abre(){rows=[];saldo=null;tab=null;$('#imp-file').value='';msg('');paso(1);$('#imp-ej').classList.toggle('hidden',curUid!=='demo');dI.showModal()}
  async function lee(f){const buf=await f.arrayBuffer(),b=new Uint8Array(buf.slice(0,1024)),head=String.fromCharCode(...b);
    if(head.includes('%PDF'))return pdf(buf);
    // Muchos bancos dan un «.xls» que en realidad es una página web con una tabla
    if(/<(html|table|!doctype)/i.test(head)&&b[0]!==0x50){let h=new TextDecoder('utf-8').decode(buf);if(h.includes('\ufffd'))h=new TextDecoder('windows-1252').decode(buf);
      const d=new DOMParser().parseFromString(h,'text/html');return[...d.querySelectorAll('tr')].filter(r=>!r.querySelector('table')).map(r=>[...r.cells].map(c=>c.textContent.trim()))}
    if((b[0]===0x50&&b[1]===0x4b)||(b[0]===0xd0&&b[1]===0xcf)||/^\s*(ï»¿)?\s*<\?xml/i.test(head))return excel(buf);
    return csv(buf)}
  async function archivos(fs){fs=[...fs];if(!fs.length)return;const err=[],vistos=new Set();let todo=[];saldo=null;tab=null;
    for(const f of fs){msg(t('imp_ley',{f:f.name}));
      try{const T=analiza(await lee(f)),o=aFilas(T);if(!o.length)throw new Error('bad');const s=ultimoSaldo(o);if(s&&(!saldo||s.f>saldo.f))saldo=s;
        if(fs.length===1&&T.hdr.join()!=='Fecha,Concepto,Importe,Saldo')tab=T;
        // dos archivos que se solapan: lo repetido entra una sola vez
        const claves=o.map(x=>x.f+'|'+x.a+'|'+plain(x.c)+'|'+(isNaN(x.s)?'':x.s));todo=todo.concat(o.filter((x,i)=>!vistos.has(claves[i])));claves.forEach(k=>vistos.add(k))}
      catch(e){err.push(t({pass:'imp_pass',scan:'imp_scan',lib:'imp_lib'}[e.message]||'imp_badfile',{f:f.name}))}}
    $('#imp-file').value='';msg(err.join(' '),true);if(!todo.length)return;rows=marca(todo);pinta()}
  function columnas(){const b=$('#imp-cols');b.classList.toggle('hidden',!tab);if(!tab)return;
    const s=(k,v)=>`<label class="f"><span>${t(k)}</span><select data-k="${k}">${k==='imp_col_i'&&tab.puede?`<option value="-1"${v===-1?' selected':''}>${t('imp_ca')}</option>`:''}${tab.hdr.map((h,i)=>`<option value="${i}"${i===v?' selected':''}>${esc(h)}</option>`).join('')}</select></label>`;
    $('#imp-map').innerHTML=s('imp_col_f',tab.di)+s('imp_col_c',tab.ci)+s('imp_col_i',tab.ai)}
  function pinta(){paso(2);columnas();
    $('#imp-body').innerHTML=rows.map((r,i)=>`<div class="im-r${r.ok?'':' no'}"><input type="checkbox" data-ck="${i}" aria-label="${esc(r.c)}"${r.ok?' checked':''}><div class="im-c"><b>${esc(r.c||'—')}</b><div class="small muted">${fmtD(r.f)}${r.por?` · <span class="im-p">${esc(r.por)}</span>`:''}</div>${r.ing?'':`<input type="text" data-cat="${i}" value="${esc(r.cat)}" list="cats2" aria-label="${t('f_categoria')}" placeholder="${t('f_categoria')}">`}</div><span class="im-a${r.ing?' up':''}">${r.ing?'+':'−'}${money(r.imp)}</span></div>`).join('');
    const b=$('#imp-sal');b.classList.toggle('hidden',!saldo);if(saldo){b.querySelector('span').textContent=t('imp_saldo',{x:money(saldo.v),d:fmtD(saldo.f)});const s=$('#imp-sc');
      s.innerHTML=(S.cuentas||[]).map(c=>`<option value="${esc(c.id)}">${esc(c.nombre)}</option>`).join('')||`<option value="">${t('imp_cta')}</option>`;$('#imp-sk').checked=true}
    cuenta()}
  function cuenta(){const ok=rows.filter(r=>r.ok),g=ok.filter(r=>!r.ing),i=ok.filter(r=>r.ing),s=z=>money(r2(z.reduce((a,r)=>a+r.imp,0))),no=rows.length-ok.length;
    $('#imp-sum').innerHTML=`<span class="pill mute">${t('imp_s_g',{n:g.length,a:s(g)})}</span> <span class="pill ok">${t('imp_s_i',{n:i.length,a:s(i)})}</span>${no?` <span class="pill warn">${t('imp_s_no',{n:no})}</span>`:''}`;
    const b=$('#imp-go');b.disabled=!ok.length;b.textContent=t('imp_go',{n:ok.length});$('#imp-all').checked=rows.filter(r=>!r.por).every(r=>r.ok)}
  document.querySelectorAll('[data-imp]').forEach(b=>b.onclick=abre);
  $('#imp-file').onchange=e=>archivos(e.target.files);
  const dz=$('#imp-dz');['dragover','dragleave','drop'].forEach(k=>dz.addEventListener(k,e=>{e.preventDefault();dz.classList.toggle('on',k==='dragover');if(k==='drop')archivos(e.dataTransfer.files)}));
  $('#imp-map').onchange=e=>{const k=e.target.dataset.k,v=+e.target.value;tab[{imp_col_f:'di',imp_col_c:'ci',imp_col_i:'ai'}[k]]=v;const o=aFilas(tab);saldo=ultimoSaldo(o);rows=marca(o);pinta()};
  $('#imp-body').addEventListener('change',e=>{const k=e.target.dataset.ck;if(k==null)return;rows[+k].ok=e.target.checked;e.target.closest('.im-r').classList.toggle('no',!e.target.checked);cuenta()});
  $('#imp-body').addEventListener('input',e=>{const k=e.target.dataset.cat;if(k!=null)rows[+k].cat=e.target.value});
  $('#imp-all').onchange=e=>{rows.forEach(r=>{if(!r.por)r.ok=e.target.checked});pinta()};
  $('#imp-go').onclick=()=>{const ok=rows.filter(r=>r.ok);if(!ok.length)return;S.movimientos=S.movimientos||[];S.ingresos=S.ingresos||[];S.cuentas=S.cuentas||[];
    ok.forEach(r=>r.ing?S.ingresos.push({id:uid(),concepto:(r.c||t('in_lbl')).slice(0,80),importe:r.imp,fijo:false,fecha:r.f}):S.movimientos.push({id:uid(),fecha:r.f,importe:r.imp,categoria:r.cat.trim(),concepto:r.c.slice(0,80)}));
    if(saldo&&$('#imp-sk').checked){const c=S.cuentas.find(x=>x.id===$('#imp-sc').value);if(c){c.saldo=saldo.v;c.fecha=saldo.f}else S.cuentas.push({id:uid(),nombre:t('imp_cta'),saldo:saldo.v,fecha:saldo.f})}
    save();dI.close();pbToast(t('imp_ok',{g:ok.filter(r=>!r.ing).length,i:ok.filter(r=>r.ing).length}))};

  window.__imp={archivos,filas:()=>rows,saldo:()=>saldo};
})();

/* ---- Ingresos ---- */
if(!$('#ing-body'))document.body.insertAdjacentHTML('beforeend','<div hidden><b id="ing-lbl"></b><i id="ing-prev"></i><i id="ing-next"></i><i id="add-ing"></i><b id="ing-total"></b><table><tbody id="ing-body"></tbody></table></div>');
const ingDe=mk=>(S.ingresos||[]).filter(x=>x.fijo?(!x.desde||x.desde<=mk):(x.fecha||'').slice(0,7)===mk);
const ingTot=mk=>r2(ingDe(mk).reduce((a,x)=>a+(+x.importe||0),0));
let ingOff=0;
function renderIng(){const mk=mkOf(ingOff),[y,m]=mk.split('-').map(Number);$('#ing-lbl').textContent=t('meses').split('|')[m-1]+' '+y;
  const xs=ingDe(mk).map(x=>({x,f:x.fijo?(x.dia?mk+'-'+pad(Math.min(+x.dia,new Date(y,m,0).getDate())):''):x.fecha})).sort((a,b)=>(a.f||'9')<(b.f||'9')?-1:1);
  $('#ing-body').innerHTML=xs.map(({x,f})=>`<tr><td>${f?fmtD(f).slice(0,5):'—'}</td><td>${esc(x.concepto)}<div class="small muted">${t(x.fijo?'in_fijo':'in_una')}</div></td><td class="n up">${money(x.importe)}</td><td class="n" style="white-space:nowrap"><button class="icon" data-ei2="${x.id}" title="${t('editar')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg></button><button class="icon" data-di2="${x.id}" title="${t('borrar')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button></td></tr>`).join('')||`<tr><td colspan="4" class="muted">${t('in_vacio')}</td></tr>`;
  $('#ing-total').textContent=money(ingTot(mk))}
$('#ing-prev').onclick=()=>{ingOff--;renderIng()};$('#ing-next').onclick=()=>{ingOff++;renderIng()};
const dIn=$('#dlg-ing'),fIn=$('#f-ing');let editIn=null;
const ingTipo=f=>{$('#ing-d').classList.toggle('hidden',!f);$('#ing-f').classList.toggle('hidden',f);fIn.dataset.fijo=f?'1':'';document.querySelectorAll('#ing-seg button').forEach(b=>b.classList.toggle('on',(b.dataset.f==='1')===f))};
function openIng(x){editIn=x||null;$('#dlg-ing-t').textContent=t(x?'in_edit':'in_new');fIn.concepto.value=x?.concepto||'';fIn.importe.value=x?.importe??'';fIn.dia.value=x?.dia||'';fIn.fecha.value=x?.fecha||todayISO();ingTipo(x?!!x.fijo:true);dIn.showModal()}
$('#ing-seg').onclick=e=>{const b=e.target.closest('button');if(b)ingTipo(b.dataset.f==='1')};
$('#add-ing').onclick=()=>openIng();
dIn.addEventListener('close',()=>{if(dIn.returnValue!=='ok')return;const f=!!fIn.dataset.fijo,imp=r2(fIn.importe.value);if(!(imp>0))return;
  const v={id:editIn?.id||uid(),concepto:fIn.concepto.value.trim()||t('in_lbl'),importe:imp,fijo:f};
  if(f){v.dia=Math.min(31,Math.max(0,+fIn.dia.value||0))||null;v.desde=editIn?.fijo?editIn.desde:mkOf(0)}else v.fecha=fIn.fecha.value||todayISO();
  S.ingresos=S.ingresos||[];if(editIn)S.ingresos=S.ingresos.map(x=>x.id===v.id?v:x);else S.ingresos.push(v);save()});
$('#ing-body').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=S.ingresos.find(y=>y.id===(b.dataset.ei2||b.dataset.di2));if(!x)return;
  if(b.dataset.ei2)return openIng(x);ask(t('in_borrar',{n:x.concepto}),'',t('borrar'),false,true).then(ok=>{if(ok){S.ingresos=S.ingresos.filter(y=>y!==x);save()}})});


renderIng();const ci=$('#in-cta-b');if(ci)ci.onclick=()=>openIng();
/* ---- Patrimonio: cuentas + inversiones − préstamos ---- */
if($('#pat-card')){let vals=(S.inversiones||[]).map(()=>null);
const patrimonio=()=>{const c=r2((S.cuentas||[]).reduce((a,x)=>a+(+x.saldo||0),0)),inv=r2(vals.reduce((a,v)=>a+(v||0),0)),sin=vals.filter(v=>v==null).length,d=PB_N.deuda;return{c,inv,sin,d,tot:r2(c+inv-d)}};
function renderPat(){const p=patrimonio(),hay=(S.cuentas||[]).length,max=Math.max(p.c,p.inv,p.d,1);
  const fila=(k,v,col,neg)=>`<div class="pa-r"><span>${t(k)}</span><div class="bar"><i style="width:${Math.max(0,v/max*100).toFixed(1)}%;background:var(--${col})"></i></div><b>${neg&&v?'−':''}${money(v)}</b></div>`;
  $('#pat-card').innerHTML=`<div class="row"><h2 style="margin:0">${t('pa_t')}</h2><span class="spacer"></span>${hay?`<button class="btn ghost sm" data-cta>${t('pa_edit')}</button>`:''}</div>`+
    (hay?`<div class="pa-n">${p.tot<0?'−':''}${money(Math.abs(p.tot))}</div><div class="muted small" style="margin-bottom:12px">${t('pa_nota')}</div>`+fila('pa_cta',p.c,'accent')+(p.inv||p.sin?fila('pa_inv',p.inv,'c2'):'')+(p.d?fila('pa_pres',p.d,'bad',1):'')+(p.sin?`<p class="muted small" style="margin:8px 0 0">${t('pa_sin',{n:p.sin})}</p>`:'')
    :`<p class="muted" style="margin:8px 0 12px">${t('pa_nota')}.</p><button class="btn ghost" data-cta>${t('pa_add')}</button>`)}
const dCt=$('#dlg-cta');
const ctaRow=x=>`<div class="cta-r" data-id="${esc(x.id||'')}"><input class="cn" aria-label="${t('pa_nom')}" placeholder="${t('pa_nom')}" value="${esc(x.nombre||'')}"><input class="cs" aria-label="${t('pa_saldo')}" placeholder="0" type="number" step="0.01" inputmode="decimal" value="${x.saldo??''}"><button type="button" class="icon" title="${t('borrar')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button></div>`;
$('#pat-card').onclick=e=>{if(!e.target.closest('[data-cta]'))return;$('#cta-l').innerHTML=((S.cuentas||[]).length?S.cuentas:[{nombre:t('imp_cta')}]).map(ctaRow).join('');dCt.showModal()};
$('#cta-mas').onclick=()=>$('#cta-l').insertAdjacentHTML('beforeend',ctaRow({}));
$('#cta-l').onclick=e=>{const b=e.target.closest('button');if(b)b.parentNode.remove()};
dCt.addEventListener('close',()=>{if(dCt.returnValue!=='ok')return;const old=S.cuentas||[];
  S.cuentas=[...document.querySelectorAll('#cta-l .cta-r')].map(r=>{const o=old.find(x=>x.id===r.dataset.id),saldo=r2(r.querySelector('.cs').value);return{id:r.dataset.id||uid(),nombre:r.querySelector('.cn').value.trim(),saldo,fecha:o&&o.saldo===saldo?o.fecha:todayISO()}}).filter(x=>x.nombre||x.saldo).map(x=>({...x,nombre:x.nombre||t('imp_cta')}));save()});


window.pbInvVal=v=>{vals=v;renderPat()};renderPat()}
}
if($('#onb')){
const MONEDAS=[['EUR','Euro','Euro','Евро'],['USD','Dólar','US dollar','Долар'],['GBP','Libra','Pound','Паунд'],['CHF','Franco suizo','Swiss franc','Швейцарски франк'],['PLN','Esloti','Złoty','Злота'],['MXN','Peso mexicano','Mexican peso','Мексиканско песо'],['COP','Peso colombiano','Colombian peso','Колумбийско песо'],['ARS','Peso argentino','Argentine peso','Аржентинско песо'],['BRL','Real brasileño','Brazilian real','Бразилски реал']];
const monOpts=()=>MONEDAS.map(m=>`<option value="${m[0]}"${m[0]===mon()?' selected':''}>${m[1+IDX[lang]]} (${sim(m[0])})</option>`).join('');
const ponMoneda=c=>{S.ajustes=Object.assign({},S.ajustes,{moneda:c})};
const obIc={casa:'<path d="M3 11l9-7 9 7"/><path d="M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9"/><path d="M9 20v-6h6v6"/>',rayo:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',movil:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',tv:'<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 21h8M11 9.5l3.5 2-3.5 2z"/>',pesa:'<path d="M5 8v8M3 10.5v3M19 8v8M21 10.5v3M5 12h14"/>',ok:'<path d="M20 6.5 9.2 17.5 4 12.3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',etq:'<path d="M3.5 11.5 11 4l8 1 1 8-7.5 7.5z"/><circle cx="14.5" cy="8.5" r="1.4"/>',sube:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',nada:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',crece:'<path d="M4 19c6 0 10-4 16-14"/><path d="M14 5h6v6"/>',reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',banco:'<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>'};
const obI=(n,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${obIc[n]}</svg>`;
const onb=(()=>{const R=$('#onb'),B=$('#ob-b');let i=0,q,alFin=null;
  const FJ=[['casa','ob2_1',['cats',0],1],['rayo','ob2_2',['cats',3],null],['movil','ob2_3',['cats',3],null],['tv','ob2_4',['cats',8],null],['pesa','ob2_5',['cats',5],null]];
  const n=v=>{const x=parseFloat(String(v).replace(/[^\d.,]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return x>0?r2(x):0};
  const fijos=()=>r2(q.f.reduce((a,b)=>a+b,0)+q.x.reduce((a,e)=>a+e.v,0)),dia=()=>r2(q.d.reduce((a,e)=>a+e.v,0)),queda=()=>r2(q.ing-fijos()-dia());
  const campo=(a,v,l)=>`<span class="ob-m"><input ${a} inputmode="decimal" placeholder="0" value="${v?dec(v):''}" aria-label="${esc(l)}"><i>${sim()}</i></span>`;
  const sn=(k,s,no,a,b)=>`<div class="ob-sn" role="radiogroup">${[[true,'si',s,a],[false,'no',no,b]].map(o=>`<button type="button" role="radio" aria-checked="${q[k]===o[0]}" data-sn="${k}" data-v="${+o[0]}">${obI(o[3],28)}<b>${t(o[1])}</b><span>${t(s===o[2]?s:no)}</span></button>`).join('')}</div>`;
  const P=[
    ()=>`<div class="ob-c"><img src="/static/icon-180.png" width="96" height="96" alt=""><h2>${t('ob_h')}</h2><p>${t('ob_p')}</p><div class="ob-g"><label><span>${t('lbl_idioma')}</span><select id="ob-l">${[['es','Español'],['en','English'],['bg','Български']].map(l=>`<option value="${l[0]}"${l[0]===lang?' selected':''}>${l[1]}</option>`).join('')}</select></label><label><span>${t('ob_mon')}</span><select id="ob-mon">${monOpts()}</select></label></div></div>`,
    ()=>`<h2>${t('ob1_h')}</h2><p>${t('ob1_p')}</p><label class="ob-big"><input id="ob-ing" inputmode="decimal" placeholder="0" value="${q.ing?dec(q.ing):''}" aria-label="${t('ob1_h')}"><i>${sim()}</i></label><div class="ob-ch">${[1200,1500,1800,2200].map(v=>`<button type="button" data-ing="${v}">${icEur(v)}</button>`).join('')}</div><p class="ob-n">${t('ob1_n')}</p>`,
    ()=>`<h2>${t('ob2_h')}</h2><p>${t('ob2_p')}</p><div class="ob-l">${FJ.map((f,k)=>`<div class="${q.f[k]?'on':''}">${obI(f[0])}<b>${t(f[1])}</b>${campo(`data-f="${k}"`,q.f[k],t(f[1]))}</div>`).join('')}${q.x.map((e,k)=>`<div class="${e.v?'on':''}">${obI('etq')}<input class="ob-nm" data-xn="${k}" placeholder="${t('ob2_o')}" value="${esc(e.n)}" aria-label="${t('f_concepto')}">${campo(`data-x="${k}"`,e.v,t('f_importe'))}<button type="button" class="ob-q" data-xq="${k}" aria-label="${t('quitar')}">${obI('x',16)}</button></div>`).join('')}</div><button type="button" class="ob-mas" data-mas>${t('ob2_a')}</button><div class="ob-t"><span>${t('ob2_t')}</span><b id="ob-tot">${money(fijos())}</b></div>`,
    ()=>`<h2>${t('ob3_h')}</h2><p>${t('ob3_p')}</p>${sn('pr','ob3_s','ob3_n','banco','nada')}`,
    ()=>`<h2>${t('ob4_h')}</h2><p>${t('ob4_p')}</p>${sn('inv','ob4_s','ob4_n','sube','nada')}`,
    ()=>`<h2>${t('ob5_h')}</h2><p>${t('ob5_p')}</p>${sn('int','ob5_s','ob5_n','crece','reloj')}<p class="ob-e">${t('ob5_e')}</p>`,
    ()=>`<h2>${t('ob6_h')}</h2><p>${t('ob6_p')}</p><div class="ob-s"><span>${t('in_queda')}</span><strong id="ob-q"></strong><div class="bar"><i id="ob-bar"></i></div>
      <div><span>${t('in_lbl')}</span><b>${money(q.ing)}</b></div><div><span>${t('g_t_fijos')}</span><b>−${money(fijos())}</b></div><div><span>${t('g_t_dia')}</span><b id="ob-d"></b></div></div>
      <form class="ob-a" id="ob-a"><input class="ob-nm" id="ob-dn" placeholder="${t('ob6_c')}" aria-label="${t('ob6_c')}">${campo('id="ob-dv"',0,t('f_importe'))}<button class="btn">${t('ob6_add')}</button></form>
      <div class="ob-ch izq">${t('ob6_q').split('|').map((x,k)=>`<button type="button" data-d="${k}">+ ${x} ${icEur([2,12,45,55][k])}</button>`).join('')}</div><div class="ob-l" id="ob-dl"></div><p class="ob-n">${t('ob6_n')}</p>`];
  const vale=()=>i===1?q.ing>0:i===3?q.pr!=null:i===4?q.inv!=null:i===5?q.int!=null:true;
  const barra=muelle(0,v=>{$('#ob-p').style.width=v+'%'});
  const X=muelle(0,x=>{const c=B.firstElementChild;if(c){c.style.transform=x?`translateX(${x}px)`:'';c.style.opacity=x?Math.max(0,1-Math.abs(x)/(B.offsetWidth*.7)):''}},{resp:.36});
  function pie(){const u=i===P.length-1;$('#ob-f').innerHTML=`${i?`<button type="button" class="ob-at" data-at aria-label="${t('ob_back')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>`:''}${i&&!u?`<button type="button" class="linkbtn" data-sk>${t('ob_skip')}</button>`:''}<button type="button" class="btn" data-si${vale()?'':' disabled'}>${t(u?'ob_end':i?'ob_next':'ob_start')}</button>`}
  function vivo(salta){if(i!==P.length-1)return;const r=queda(),p=q.ing?Math.max(0,Math.min(100,r/q.ing*100)):0,el=$('#ob-q');el.classList.toggle('down',r<0);
    if(salta)el._m=null;cuenta(el,r,v=>money(v));$('#ob-bar').style.cssText=`width:${p}%;background:var(--${r<0?'bad':'accent'})`;$('#ob-d').textContent='−'+money(dia());
    $('#ob-dl').innerHTML=q.d.map((e,k)=>`<div class="on">${obI('etq')}<b>${esc(e.n)}</b><span>−${money(e.v)}</span><button type="button" class="ob-q" data-dq="${k}" aria-label="${t('quitar')}">${obI('x',16)}</button></div>`).join('')}
  function pinta(dir=0,v){B.innerHTML=`<div class="ob-pg">${P[i]()}</div>`;B.scrollTop=0;pie();vivo(true);barra.a(i/(P.length-1)*100);$('#ob-st').textContent=i&&i<6?t('ob_step',{a:i,b:5}):'';
    if(dir){X.pon(dir*(rmQ.matches?0:70));X.a(0,{v:v||0,amort:v?.85:1});if(rmQ.matches)B.firstElementChild.animate([{opacity:0},{opacity:1}],180)}else X.pon(0)}
  const va=(d,v)=>{if(d>0&&i===P.length-1)return fin();i=Math.max(0,Math.min(P.length-1,i+d));pinta(d,v)};
  function fin(){const cat=a=>t(a[0]).split('|')[a[1]];S.ingresos=S.ingresos||[];
    if(q.ing)S.ingresos.push({id:uid(),concepto:t('in_lbl'),importe:q.ing,fijo:true,dia:null,desde:mkOf(0)});
    FJ.forEach((f,k)=>{if(q.f[k])S.gastos.push({id:uid(),concepto:t(f[1]),importe:q.f[k],dia:f[3],categoria:cat(f[2]),prestamoId:''})});
    q.x.forEach(e=>{if(e.v)S.gastos.push({id:uid(),concepto:e.n.trim()||t('ob2_o'),importe:e.v,dia:null,categoria:'',prestamoId:''})});
    q.d.forEach(e=>S.movimientos.push({id:uid(),fecha:todayISO(),importe:e.v,categoria:e.c||'',concepto:e.n}));
    S.ajustes=Object.assign({},S.ajustes,{bienvenida:true});if(q.inv!=null)S.ajustes.inversiones=q.inv;if(q.int!=null)S.ajustes.interes=q.int;
    save();cierra();showTab('resumen');const f=alFin;alFin=null;f&&f()}
  const cierra=()=>{R.classList.add('hidden');document.body.classList.remove('en-onb')};
  R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
    if('si'in D){toque();va(1)}else if('sk'in D)va(1);else if('at'in D)va(-1);
    else if(D.ing){toque();q.ing=+D.ing;$('#ob-ing').value=D.ing;pie()}
    else if(D.sn){toque();q[D.sn]=D.v==='1';B.querySelectorAll('[data-sn]').forEach(x=>x.setAttribute('aria-checked',x===b));pie()}
    else if('mas'in D){q.x.push({n:'',v:0});const y=B.scrollTop;pinta();B.scrollTop=y+80;const z=B.querySelectorAll('.ob-nm');z[z.length-1].focus()}
    else if(D.xq){q.x.splice(+D.xq,1);pinta()}else if(D.dq){q.d.splice(+D.dq,1);vivo()}
    else if(D.d){toque(9);q.d.push({n:t('ob6_q').split('|')[+D.d],v:[2,12,45,55][+D.d],c:t('cats_dia').split('|')[[1,1,0,2][+D.d]]});vivo()}});
  R.addEventListener('input',e=>{const x=e.target,D=x.dataset;if(x.id==='ob-ing'){q.ing=n(x.value);pie()}else if(D.f){q.f[+D.f]=n(x.value);x.closest('.ob-l>div').classList.toggle('on',!!q.f[+D.f]);$('#ob-tot').textContent=money(fijos())}else if(D.x){q.x[+D.x].v=n(x.value);x.closest('.ob-l>div').classList.toggle('on',!!q.x[+D.x].v);$('#ob-tot').textContent=money(fijos())}else if(D.xn)q.x[+D.xn].n=x.value});
  R.addEventListener('change',e=>{if(e.target.id==='ob-l'){setLang(e.target.value);pinta()}if(e.target.id==='ob-mon')ponMoneda(e.target.value)});
  R.addEventListener('submit',e=>{e.preventDefault();const v=n($('#ob-dv').value);if(!v)return;toque(9);q.d.push({n:$('#ob-dn').value.trim()||t('ob2_o'),v});$('#ob-dn').value=$('#ob-dv').value='';vivo()});
  // Pasar de página arrastrando: sigue al dedo y decide por el impulso al soltar
  let g=null;B.addEventListener('pointerdown',e=>{if(e.target.closest('input,select')||e.pointerType==='mouse')return;g={id:e.pointerId,x:e.clientX,y:e.clientY,r:ritmo(),on:false,b:X.x}});
  B.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){g=null;return}if(Math.abs(dx)<10)return;g.on=true;g.x=e.clientX;g.b=X.para();B.setPointerCapture(e.pointerId)}
    g.r.mas(e.clientX);const d=g.b+e.clientX-g.x,tope=(d>0&&!i)||(d<0&&(!vale()||i===P.length-1));X.pon(tope?goma(d,B.offsetWidth):d)});
  const suelta=e=>{if(!g||e.pointerId!==g.id)return;const s=g;g=null;if(!s.on)return;const v=s.r.v(),f=X.x+proyecta(v),w=B.offsetWidth*.4;if(f<-w&&vale()&&i<P.length-1)va(1,v*.4);else if(f>w&&i)va(-1,v*.4);else X.a(0,{v,amort:.85})};
  B.addEventListener('pointerup',suelta);B.addEventListener('pointercancel',suelta);
  return{abre(f){q={ing:0,f:[0,0,0,0,0],x:[],d:[],pr:null,inv:null,int:null};i=0;alFin=f||null;R.classList.remove('hidden');document.body.classList.add('en-onb');barra.pon(0);pinta()},cierra,get paso(){return i},ir(k){i=k;pinta()},q:()=>q}})();
/* Solo para cuentas nuevas y vacías; quien ya usa la app no la ve */
const onbMaybe=f=>{if(S.ajustes&&S.ajustes.bienvenida||S.gastos.length||S.prestamos.length||(S.movimientos||[]).length||(S.ingresos||[]).length)return false;onb.abre(f);return true};

const monS=$('#onb');onbMaybe();window.__onb=onb;}
})();
