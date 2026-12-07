/* dentro da turma: acompanhamento + corrigir pela lista de atividades */
const pf0=VW.teacher.perfil;
VW.teacher.perfil=()=>pf0()+`<div class="card" style="margin-top:14px"><h3>Demonstração</h3><p class="sub">Trocar de ambiente</p><select class="fi" onchange="enter(this.value)">${Object.entries(R).map(([k,v])=>`<option value="${k}" ${k=='teacher'?'selected':''}>${v.n}</option>`).join('')}</select><br><br><span class="btn gh" onclick="S.login=1;draw()">Sair</span></div>`;
