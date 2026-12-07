/* AGENDA: resumo da semana + quadro/calendário */
const agT0=VW.teacher.agenda;
VW.teacher.agenda=()=>`<div class="card" style="margin-bottom:12px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="donut" style="--p:80">80%</div><div style="flex:1"><b>Carga da semana: 18 aulas · 14 h</b><div class="sub">4 avaliações e 3 prazos de atividades nesta semana</div></div><span class="btn sm gh" onclick="toast('Reunião adicionada à agenda')">+ Reunião</span></div>`+agT0();
