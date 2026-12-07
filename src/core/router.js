/* v4: navegação simplificada (poucos destinos, abas por dentro) */
Object.assign(S,{et:'Leitura',kid:0});
D.notif=[['Atividade corrigida: Resenha crítica','há 1 dia'],['Novo comunicado: Feira de Ciências','há 2 dias'],['Plantão de Matemática aberto','hoje 14h'],['Clara comentou sua publicação','hoje']];
D.pf={a:1,b:1,c:0};D.rep=[['Comentário em publicação de @davi.r','Linguagem ofensiva'],['Foto em #geral','Conteúdo inadequado']];
const TB=a=>()=>{if(!a.some(x=>x[0]==S.tab))S.tab=a[0][0];return tabs(a.map(x=>x[0]))+a.find(x=>x[0]==S.tab)[1]()};
R.student.m=[['home','🏠','Início'],['learn','📚','Aprender'],['com','👥','Comunidade'],['agenda','📅','Agenda'],['perfil','👤','Perfil']];
R.teacher.m=[['home','🏠','Início'],['turmas','🏫','Turmas'],['plan','🗓️','Planejamento'],['connect','💬','Comunicação'],['agenda','📅','Agenda'],['mais','⋯','Mais']];
R.family.m=[['home','🏠','Início'],['est','👨‍👩‍👧','Estudantes'],['acomp','📈','Acompanhamento'],['agenda','📅','Agenda'],['com','📢','Comunicados'],['perfil','👤','Perfil']];
R.inst.m=[['home','🏠','Início'],['pessoas','🎓','Pessoas'],['estr','🏫','Estrutura escolar'],['com','📢','Comunicação'],['rel','📊','Relatórios'],['adm','⚙️','Administração']];
R.admin.m=[['home','🌐','Dashboard'],['insts','🏢','Instituições'],['ops','🛟','Operações'],['fin','💳','Financeiro'],['cfg','⚙️','Configurações']];
