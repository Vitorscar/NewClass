/* Entry point: load the legacy-compatible modules sequentially.
 * The current prototype uses shared classic-script globals; this preserves behavior
 * while its features live in domain-specific files. */
(() => {
  const files = [
      "src/core/state.js",
      "src/login/login.data.js",
      "src/login/login.logic.js",
      "src/login/login.view.js",
      "src/core/ui.js",
      "src/core/data.js",
      "src/modules/connect/index.js",
      "src/modules/perfil/index.js",
      "src/modules/newclass-id/index.js",
      "src/modules/entrada/index.js",
      "src/roles/family/initial.js",
      "src/core/router.js",
      "src/core/navigation-aliases.js",
      "src/shared/components/index.js",
      "src/modules/newclass-id/home-widget.js",
      "src/roles/student/learning.js",
      "src/modules/comunidade/student.js",
      "src/roles/teacher/index.js",
      "src/roles/family/index.js",
      "src/roles/inst/index.js",
      "src/roles/admin/index.js",
      "src/modules/agenda/index.js",
      "src/roles/teacher/data.js",
      "src/roles/teacher/dashboard.js",
      "src/roles/teacher/turmas.js",
      "src/modules/chamada/index.js",
      "src/modules/atividades/index.js",
      "src/modules/correcoes/index.js",
      "src/modules/connect/teacher.js",
      "src/modules/agenda/teacher.js",
      "src/modules/desempenho/index.js",
      "src/modules/notifications/index.js",
      "src/core/icons.js",
      "src/roles/teacher/layout.js",
      "src/roles/teacher/home.js",
      "src/roles/teacher/class-tools.js",
      "src/modules/comunidade/index.js",
      "src/modules/comunidade/composer.js",
      "src/modules/moderacao/index.js",
      "src/modules/forms/index.js",
      "src/modules/workspace/index.js",
      "src/modules/atividades/actions.js",
      "src/modules/salas-virtuais/live-classes.js"
  ];
  let index = 0;
  const loadNext = () => {
    if (index >= files.length) {
      if (typeof window.draw === 'function') window.draw();
      return;
    }
    const script = document.createElement('script');
    script.src = files[index++];
    script.async = false;
    script.onerror = () => {
      document.getElementById('root').innerHTML = '<main style="font:14px system-ui;padding:24px"><h2>Falha ao carregar o NEWCLASS</h2><p>Não foi possível carregar um arquivo do projeto. Abra pelo servidor local descrito no README.md.</p></main>';
    };
    script.onload = loadNext;
    document.body.appendChild(script);
  };
  loadNext();
})();
