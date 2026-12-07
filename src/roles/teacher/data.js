/* v6: ambiente do professor */
const TU=[['3º A','Manhã',28,72],['3º B','Manhã',29,86],['3º C','Tarde',27,66],['2º B','Tarde',30,58]];
const ST={'3º A':['Bruno Lima','Helena Prado','Igor Santos','Julia Costa','Lucas Pinto','Marina Dias'],'3º B':['Ana Souza','Clara Mendes','Davi Rocha','Fábio Neto','Gabi Torres','Heitor Luz'],'3º C':['Eva Martins','Felipe Alves','Laura Reis','Mateus Cruz','Nina Prado','Otávio Gomes'],'2º B':['Paula Vaz','Rafael Dias','Sofia Lima','Tiago Melo','Vera Luz','Yuri Costa']};
Object.assign(D,{att:{},cl:[['3º B','24/11',27,29],['3º A','24/11',26,28]],dc:{'3º A':[['Bruno','Professor, a prova cobre o capítulo 4?',0],['Prof. Carlos','Cobre sim. Revisem os exercícios.',1]],'3º B':[['Clara','Posso usar calculadora?',0]],'3º C':[],'2º B':[]},rt:[['Mensagem em #3º B','Linguagem inadequada'],['Comentário em discussão 3º A','Spam']],tn:[['Nova entrega: Bruno Lima (3º A)','há 5 min'],['Pergunta na fila de dúvidas','há 20 min'],['Reunião de pais em 03/12','ontem'],['Chamada do 3º C não registrada hoje','hoje']]});
Object.assign(S,{am:'Deslizar',dcc:'3º B',as:'Ana Souza'});
R.teacher.m=[['home','🏠','Home'],['turmas','🏫','Turmas'],['criar','➕','Criar atividade'],['corr','✅','Correções'],['connect','💬','Connect'],['agenda','📅','Agenda'],['acomp','📈','Acompanhamento'],['notif','🔔','Notificações'],['perfil','👤','Perfil']];
AL.teacher={salas:['turmas']};
const goT=(t,tb)=>{S.p=t;S.v='turma';S.tab=tb;draw()};
const avs=t=>`<div class="avs">${ST[t].slice(0,4).map(n=>`<i>${n[0]}</i>`).join('')}</div>`;
