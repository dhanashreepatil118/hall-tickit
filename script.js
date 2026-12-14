const $ = id => document.getElementById(id);
$('dl').onclick = async() => {
    try {
        const c = await html2canvas($('ticket'), { scale: 2, windowWidth: 800, onclone: d => { d.getElementById('ticket').style.width = '750px' } });
        const pdf = new jspdf.jsPDF('p', 'mm', 'a4');
        const k = Math.min(190 / c.width, 277 / c.height);
        pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 10, 10, c.width * k, c.height * k);
        pdf.save('hall-ticket.pdf');
    } catch (err) { $('msg').textContent = 'Download nahi hua, dobara button dabao.' }
};
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
['PLC Automation'].forEach((s, i) => {
    $('subs').insertAdjacentHTML('beforeend', `<div class="sub"><input aria-label="Subject ${i+1}" value="${s}"><input aria-label="Date ${i+1}" type="date"><input aria-label="Time ${i+1}" value="10:30 AM - 1:30 PM"></div>`)
});
const read = el => new Promise(r => { const file = el.files[0]; if (!file) return r(''); const x = new FileReader();
    x.onload = () => r(x.result);
    x.readAsDataURL(file) });
$('f').onsubmit = async e => {
        e.preventDefault();
        const v = id => esc($(id).value.trim());
        const [pic, sg, logo] = await Promise.all([read($('photo')), read($('sign')), read($('logo'))]).then(([p, s, l]) => { let saved = ''; try { if (l) localStorage.setItem('logo', l);
                saved = localStorage.getItem('logo') || '' } catch (err) {} return [p, s, l || saved] });
        const rows = [...document.querySelectorAll('.sub')].map(d => [...d.children].map(i => esc(i.value))).filter(r => r[0])
            .map(r => `<tr><td>${r[0]}</td><td>${r[1].split('-').reverse().join('/')}</td><td>${r[2]}</td><td></td><td></td></tr>`).join('');
        const info = [
                ['Student name', 'name'],
                ['PRN / Roll no.', 'prn'],
                ['Seat no.', 'seat'],
                ['Course', 'course'],
                ['Mobile', 'phone'],
                ['Email', 'email'],
                ['Medium', 'medium'],
                ['Exam center', 'center']
            ]
            .map(([a, id]) => `<tr><th>${a}</th><td>${v(id)}</td></tr>`).join('');
        $('ticket').innerHTML = `<div class="head">${logo?`<img src="${logo}" alt="University logo">`:'<i></i>'}<div><h2>${v('college')}</h2><h3>${v('aff')}</h3><h3>Examination Hall Ticket, ${v('session')}</h3></div><i></i></div>
 <div class="top"><table>${info}</table><div class="pic"><img src="${pic}" alt="Student photo">${sg?`<img src="${sg}" alt="Student signature">`:''}</div></div>
 <div class="wrap"><table><tr><th>Subject</th><th>Date</th><th>Time</th><th>Student sign</th><th>Supervisor sign</th></tr>${rows}</table></div>
 <p><b>Instructions</b><br>1. Valid only with the KBCNMU stamp and authorised signature.<br>2. Reach the exam hall 10 minutes early with your ID card.<br>3. Mobile phones, notes and books are not allowed.</p>
 <div class="signs"><span>KBCNMU stamp</span><span>Course coordinator</span></div>`;
 $('ticket').style.display='block';
 $('ticket').scrollIntoView();
 $('dl').hidden=false;$('msg').textContent='';
};