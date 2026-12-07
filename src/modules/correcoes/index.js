/* CORREÇÕES: + solicitar reenvio */
const c0=VW.teacher.corr;
VW.teacher.corr=()=>{const x=D.subs.find(s=>s.id==S.sel);return c0()+(x&&x.st=='entregue'?`<div class="card" style="margin-top:14px"><h3>Solicitar correção ou reenvio · ${x.n}</h3><textarea class="fi" id="rs2" rows="2" placeholder="O que o estudante precisa ajustar?"></textarea><br><br><span class="btn er" onclick="resend(${x.id})">Solicitar reenvio</span></div>`:'')};
function resend(id){const m=$('#rs2').value.trim();if(!m)return toast('Explique o que precisa ser corrigido');const s=D.subs.find(x=>x.id==id);D.subs=D.subs.filter(x=>x.id!=id);D.hist.unshift(['Reenvio solicitado · '+s.n+': '+m,'—','25/11']);S.sel=null;toast('Reenvio solicitado ao estudante ✅');draw()}
