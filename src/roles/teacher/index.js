/* Professor */
VW.teacher.turmas=VW.teacher.salas;
VW.teacher.plan=TB([['Criar atividade',VW.teacher.criar],['Correções',VW.teacher.corr],['Materiais',lib]]);
VW.teacher.connect=TB([['Dúvidas',connect],['Comunicados',comunicados]]);
VW.teacher.mais=TB([['Acompanhamento',VW.teacher.acomp],['Notificações',notifs],['Perfil',()=>`<div class="card"><h3>Prof. Carlos Lima</h3><p class="sub">Matemática · 3 turmas · CEMSO</p></div>`]]);
