/* Comunidade = CONNECT + COMMUNITY */
const comOld=VW.student.com;
function turma(){const l=D.posts.filter(p=>p.sc=='Minha turma');return `<div class="grid g2"><div>${l.map(postH).join('')||empty('Sem publicações da turma.')}</div><div class="card"><h3>Discussões do 3º B</h3>${['Dúvida sobre a prova de Física','Material extra de Matemática','Organização da Feira de Ciências'].map((t,i)=>`<div class="row"><div class="gr"><b>${t}</b><small>${i+2} respostas</small></div></div>`).join('')}</div></div>`}
VW.student.com=TB([['Feed',feed],['Minha turma',turma],['Grupos',()=>grupos()+'<div style="margin-top:14px">'+comOld()+'</div>'],['Dúvidas',connect],['Mensagens',msgs]]);
VW.student.perfil=TB([['Perfil',perfil],['Notificações',notifs],['Preferências',pref]]);
