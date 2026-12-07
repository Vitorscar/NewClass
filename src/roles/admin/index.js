/* JOVEMODERNO */
const I0=VW.admin.insts;
VW.admin.insts=TB([['Lista',I0],['Nova instituição',VW.admin.novo]]);
VW.admin.ops=TB([['Suporte',VW.admin.sup],['Monitoramento',()=>`<div class="card"><h3>Monitoramento</h3>${tbl(['Serviço','Disponibilidade','Estado'],[['API','99,98%',chip('ok','Operacional')],['Banco de dados','99,95%',chip('ok','Operacional')],['Armazenamento','62% usado',chip('wn','Atenção')]])}</div>`]]);
VW.admin.fin=()=>{const tot=D.ins.filter(i=>i[2]=='Ativa'&&i[1]!='Trial').reduce((a,i)=>a+i[3]*10,0);return `<div class="card"><h3>Planos e assinaturas</h3>${tbl(['Instituição','Plano','Alunos','Receita/ano (hipótese)'],D.ins.map(i=>[i[0],chip('pr',i[1]),i[3],i[1]=='Trial'?'—':'R$ '+(i[3]*10).toLocaleString('pt-BR')]))}<p class="sub">Total estimado (ativas, pagas): <b>R$ ${tot.toLocaleString('pt-BR')}</b>. Referência de R$ 10/aluno/ano, a validar com custos reais.</p></div>`};
