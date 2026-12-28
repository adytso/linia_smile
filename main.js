const tooth='M24 10C11 3 5 11 10 24c3 8 3 18 8 18 4 0 1-15 6-15s2 15 6 15c5 0 5-10 8-18C43 11 37 3 24 10Z'
const star='M37 3q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8Z'
const services=[
['Терапевтична стоматологія','Лікуємо карієс і відновлюємо пошкоджені ділянки зуба пломбувальними матеріалами. Підбираємо відтінок під природний колір емалі.',tooth+' M15 16q2-4 7-2'],
['Ендодонтія','Проводимо первинне й повторне лікування кореневих каналів. Очищаємо, обробляємо та пломбуємо канали зуба.',tooth+' M17 35l1-13q6-5 12 0l1 13M24 20v-5'],
['Ортопедія','Відновлюємо форму зубів і заміщуємо втрачені зуби за допомогою коронок, мостів та інших протезів.','M9 23C3 8 12 3 24 9 36 3 45 8 39 23Z M11 29h26l-5 12H16Z M17 14h6'],
['Хірургія','Консультації щелепно-лицевого хірурга, видалення зубів, зокрема зубів мудрості, та підготовка до імплантації.','M6 42l14-20 4 4Z M17 19l16-16 6 6-16 16Z M24 13l6 6M29 8l6 6M30 38h12M36 32v12'],
['Імплантація','Встановлюємо імплантати, які слугують опорою для коронок або протезів. Хірург та ортопед планують етапи відновлення зубів.','M10 18Q5 0 24 7 43 0 38 18Z M17 22l5 21h4l5-21M15 27l18-3M17 33l14-3M19 39l10-3'],
['Ортодонтія','Оцінюємо прикус і положення зубів. Складаємо план ортодонтичного лікування та стежимо за змінами під час контрольних візитів.',tooth+' M3 21h16m10 0h16M19 16h10v10H19Z'],
['Професійна гігієна','Видаляємо м’який наліт і зубний камінь, поліруємо поверхню зубів. Допомагаємо підібрати засоби для щоденного догляду.',star+' M26 10C9 2 5 13 11 27L16 42Q20 44 21 32Q24 22 27 32Q30 50 34 39L39 24'],
['Ендодонтичне відновлення','Відновлюємо зуб після лікування кореневих каналів. Залежно від того, скільки тканин зуба збереглося, лікар пропонує реставрацію або покриття коронкою.',tooth+' M19 10l5 8 6-9M24 18v6']
]
const dialog=document.querySelector('dialog')
services.forEach(([name,description,path])=>{
const card=document.createElement('button')
card.innerHTML='<svg viewBox="0 0 48 48"><path d="'+path+'"/></svg><span aria-hidden="true">↗</span>'+name
card.onclick=()=>{dialog.querySelector('h3').textContent=name;dialog.querySelector('p').textContent=description;dialog.showModal()}
document.querySelector('#cards').append(card)
})
dialog.querySelectorAll('a,button').forEach(el=>el.onclick=()=>dialog.close())
const doctors=[
['shak','Шак','Тетяна Петрівна','Головний лікар, лікар-ортопед, лікар-терапевт'],
['petruniv-stanislav','Петрунів','Станіслав Володимирович','Лікар-хірург щелепно-лицевий'],
['buchynska','Бучинська','Діана Миколаївна','Лікар-терапевт-ендодонтист'],
['petruniv-volodymyr','Петрунів','Володимир Богданович','Лікар-ортодонт']]
document.querySelector('#people').innerHTML=doctors.map(([file,last,name,role])=>'<article><img loading="lazy" src="team/'+file+'.jpg" alt=""><h3>'+last+'<br>'+name+'</h3>'+role+'</article>').join('')
document.querySelectorAll('.route').forEach(a=>a.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('вул. Івасюка, 86, Івано-Франківськ, Україна'))
const toggle=document.querySelector('#menu'),nav=document.querySelector('nav')
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'×':'☰'}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.querySelectorAll('header a').forEach(el=>el.onclick=()=>menu(false))
document.onkeydown=e=>{if(e.key==='Escape') menu(false)}
