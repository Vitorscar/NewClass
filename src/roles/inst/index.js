/* Instituição */
const disc=()=>`<div class="card"><h3>Disciplinas</h3>${tbl(['Disciplina','Código','Professor(a)'],C.map(c=>[c[0],c[1],c[3]]))}</div>`;
const matr=()=>`<div class="card"><h3>Matrículas autorizadas <span class="btn sm lm" onclick="toast('Importação fictícia: 24 matrículas ✅')">Importar planilha</span></h3>${tbl(['Matrícula','Estudante','Turma','Situação'],D.stu.map(s=>[s[2],s[0],s[1],chip('ok','Ativa')]))}</div>`;
const mod=()=>`<div class="card"><h3>Denúncias recebidas</h3>${D.rep.map((r,i)=>`<div class="row"><div class="gr"><b>${r[0]}</b><small>${r[1]}</small></div><span class="btn sm er" onclick="D.rep.splice(${i},1);lg('Conteúdo removido');toast('Conteúdo removido');draw()">Remover</span><span class="btn sm gh" onclick="D.rep.splice(${i},1);toast('Denúncia arquivada');draw()">Manter</span></div>`).join('')||empty('Nenhuma denúncia pendente.')}</div>`;
const perm=()=>`<div class="card"><h3>Permissões por perfil</h3>${tbl(['Perfil','Acesso','Publica','Entradas'],[['Estudante','Própria turma','Feed','—'],['Professor','Suas turmas','Atividades','—'],['Responsável','Vinculados','—','Habilitável'],['Gestão','Escola','Comunicados','Sim']])}</div>`;
VW.inst.estr=TB([['Turmas',VW.inst.turmas],['Disciplinas',disc],['Matrículas',matr]]);
VW.inst.com=TB([['Comunicados',comunicados],['Moderação',mod]]);
VW.inst.adm=TB([['NEWCLASS ID',entrada],['Responsáveis',resp],['Permissões',perm],['Auditoria',audit]]);
