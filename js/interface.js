// Comportamento dos componentes de interface. Sem dependências; funciona aberto do disco (file://).
// Uso: <script src="js/interface.js" defer></script>
// Cobre abas, seletor segmentado, ordenação e seleção de tabela, modal e painel lateral, avisos,
// menu do celular e menus suspensos. Tudo é ativado por atributos no HTML (ver docs/interface.md).

(() => {
  if (typeof document === 'undefined') return;

  const icone = (nome) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icone');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#i-${nome}`); // ícones injetados por js/icones.js
    svg.append(use);
    return svg;
  };

  // Abas: role="tablist" > role="tab" com aria-controls; setas, Home e End trocam de aba.
  document.querySelectorAll('[role="tablist"]').forEach((lista) => {
    const abas = [...lista.querySelectorAll('[role="tab"]')];
    const ativar = (aba, focar) => {
      abas.forEach((a) => {
        const ativa = a === aba;
        a.setAttribute('aria-selected', String(ativa));
        a.tabIndex = ativa ? 0 : -1;
        const painel = document.getElementById(a.getAttribute('aria-controls'));
        if (painel) painel.hidden = !ativa;
      });
      if (focar) aba.focus();
    };
    abas.forEach((a, i) => {
      a.addEventListener('click', () => ativar(a));
      a.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        ativar(abas[(n + abas.length) % abas.length], true);
      });
    });
    ativar(abas.find((a) => a.getAttribute('aria-selected') === 'true') || abas[0]);
  });

  // Seletor segmentado: só um botão pressionado por grupo.
  document.addEventListener('click', (e) => {
    const botao = e.target.closest?.('.segmentado button');
    if (!botao) return;
    botao.closest('.segmentado').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
  });

  // Ordenação: <th aria-sort="none"><button>Coluna</button></th>. Ordena pelo texto da célula,
  // ou por data-valor quando houver (use data-valor="1234.5" em células com R$ ou %).
  const valor = (td) => {
    if (td?.dataset.valor !== undefined) return Number(td.dataset.valor); // data-valor usa ponto decimal: 32.50
    const texto = td?.textContent.trim() ?? '';
    // Texto em formato brasileiro: "R$ 4.810", "7,5%" → 4810, 7.5
    if (/^[-\s\dR$.,%]+$/.test(texto)) return Number(texto.replace(/[^\d,-]/g, '').replace(',', '.'));
    return texto.toLocaleLowerCase('pt-BR');
  };
  document.querySelectorAll('.tabela--app th[aria-sort] > button').forEach((botao) => {
    botao.addEventListener('click', () => {
      const th = botao.parentElement;
      const tabela = th.closest('table');
      const coluna = [...th.parentElement.children].indexOf(th);
      const nova = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      tabela.querySelectorAll('th[aria-sort]').forEach((o) => o.setAttribute('aria-sort', 'none'));
      th.setAttribute('aria-sort', nova);
      const corpo = tabela.tBodies[0];
      const linhas = [...corpo.rows].sort((a, b) => {
        const x = valor(a.cells[coluna]);
        const y = valor(b.cells[coluna]);
        const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR');
        return nova === 'ascending' ? r : -r;
      });
      corpo.append(...linhas);
    });
  });

  // Seleção de linhas: caixa no tbody marca a linha; a do thead marca todas; .tabela-app recebe data-selecao.
  document.querySelectorAll('.tabela-app').forEach((bloco) => {
    const todas = bloco.querySelector('thead input[type="checkbox"]');
    const caixas = () => [...bloco.querySelectorAll('tbody input[type="checkbox"]')];
    const contador = bloco.querySelector('[data-contador-selecao]');
    const atualizar = () => {
      const marcadas = caixas().filter((c) => c.checked);
      caixas().forEach((c) => c.closest('tr')?.setAttribute('aria-selected', String(c.checked)));
      if (todas) {
        todas.checked = marcadas.length > 0 && marcadas.length === caixas().length;
        todas.indeterminate = marcadas.length > 0 && !todas.checked;
      }
      bloco.toggleAttribute('data-selecao', marcadas.length > 0);
      if (contador) contador.textContent = marcadas.length === 1 ? '1 selecionada' : `${marcadas.length} selecionadas`;
    };
    todas?.addEventListener('change', () => { caixas().forEach((c) => { c.checked = todas.checked; }); atualizar(); });
    bloco.addEventListener('change', (e) => { if (e.target.closest('tbody')) atualizar(); });
    atualizar();
  });

  // Modal e painel lateral: data-abrir="#id" abre um <dialog>; data-fechar fecha o diálogo em que está.
  document.addEventListener('click', (e) => {
    const abrir = e.target.closest?.('[data-abrir]');
    if (abrir) {
      const dialogo = document.querySelector(abrir.dataset.abrir);
      if (dialogo?.showModal) { dialogo.showModal(); }
      return;
    }
    const fechar = e.target.closest?.('[data-fechar]');
    if (fechar) { fechar.closest('dialog')?.close(); return; }
    // Clique no fundo (fora da caixa) fecha.
    if (e.target instanceof HTMLDialogElement && (e.target.classList.contains('modal') || e.target.classList.contains('gaveta'))) {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });

  // Avisos rápidos: window.bunkerAviso({ texto, tipo: 'info'|'positivo'|'negativo', acao, aoAgir, duracao })
  // ou data-aviso="texto" (com data-aviso-tipo) num botão.
  let pilha = null;
  window.bunkerAviso = ({ texto, tipo = 'info', acao, aoAgir, duracao = 5000 } = {}) => {
    if (!pilha) {
      pilha = document.createElement('div');
      pilha.className = 'avisos';
      pilha.setAttribute('role', 'status');
      pilha.setAttribute('aria-live', 'polite');
      document.body.append(pilha);
    }
    const aviso = document.createElement('div');
    aviso.className = `aviso${tipo === 'info' ? '' : ` aviso--${tipo}`}`;
    const nomeIcone = { info: 'info', positivo: 'sucesso', negativo: 'erro' }[tipo] || 'info';
    const corpo = document.createElement('span');
    corpo.textContent = texto;
    const fechar = document.createElement('button');
    fechar.className = 'botao-icone botao-icone--p';
    fechar.type = 'button';
    fechar.setAttribute('aria-label', 'Fechar aviso');
    fechar.append(icone('fechar'));
    const remover = () => aviso.remove();
    fechar.addEventListener('click', remover);
    const fim = document.createElement('span');
    fim.style.display = 'flex';
    if (acao) {
      const b = document.createElement('button');
      b.className = 'aviso__acao';
      b.type = 'button';
      b.textContent = acao;
      b.addEventListener('click', () => { aoAgir?.(); remover(); });
      fim.append(b);
    }
    fim.append(fechar);
    aviso.append(icone(nomeIcone), corpo, fim);
    pilha.append(aviso);
    if (duracao) setTimeout(remover, duracao);
    return aviso;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-aviso]');
    if (b) window.bunkerAviso({ texto: b.dataset.aviso, tipo: b.dataset.avisoTipo || 'info' });
  });

  // Menu do celular: botão com data-alternar-menu abre/fecha a barra lateral de .app.
  document.addEventListener('click', (e) => {
    const botao = e.target.closest?.('[data-alternar-menu]');
    const app = document.querySelector('.app');
    if (!app) return;
    if (botao) {
      const aberto = app.toggleAttribute('data-menu-aberto');
      botao.setAttribute('aria-expanded', String(aberto));
    } else if (app.hasAttribute('data-menu-aberto') && !e.target.closest('.app__lateral')) {
      app.removeAttribute('data-menu-aberto');
      document.querySelector('[data-alternar-menu]')?.setAttribute('aria-expanded', 'false');
    }
  });

  // Alternar genérico: data-alternar-alvo="#id" liga/desliga data-aberto no alvo (ex.: menu do topo do site).
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-alternar-alvo]');
    if (!b) return;
    const alvo = document.querySelector(b.dataset.alternarAlvo);
    if (!alvo) return;
    b.setAttribute('aria-expanded', String(alvo.toggleAttribute('data-aberto')));
  });

  // Legenda de gráfico: <button aria-pressed="true" data-alterna-serie="nov"> liga/desliga [data-serie="nov"].
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-alterna-serie]');
    if (!b) return;
    const ligada = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(ligada));
    b.closest('.grafico')?.querySelectorAll(`[data-serie="${b.dataset.alternaSerie}"]`).forEach((el) => el.toggleAttribute('data-oculta', !ligada));
  });

  // Envio de arquivo: lista os arquivos escolhidos ou arrastados em <ul class="arquivos" data-lista-de="#id-do-input">.
  const tamanho = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
  document.querySelectorAll('.upload').forEach((zona) => {
    const input = zona.querySelector('input[type="file"]');
    const lista = input && document.querySelector(`.arquivos[data-lista-de="#${input.id}"]`);
    ['dragenter', 'dragover'].forEach((t) => zona.addEventListener(t, () => zona.setAttribute('data-arrastando', '')));
    ['dragleave', 'drop'].forEach((t) => zona.addEventListener(t, () => zona.removeAttribute('data-arrastando')));
    input?.addEventListener('change', () => {
      if (!lista) return;
      lista.replaceChildren(...[...input.files].map((f) => {
        const li = document.createElement('li');
        li.className = 'arquivo';
        const nome = document.createElement('span'); nome.className = 'arquivo__nome'; nome.textContent = f.name;
        const tam = document.createElement('span'); tam.className = 'arquivo__tamanho'; tam.textContent = tamanho(f.size);
        li.append(icone('relatorio'), nome, tam, document.createElement('span'));
        return li;
      }));
    });
  });

  // Calendário: <div class="calendario" data-calendario data-alvo="#entrada" data-intervalo hidden></div>
  // dentro de .seletor-data. Clicar na entrada abre; escolher a data (ou início e fim) preenche dd/mm/aaaa.
  const fmt = (d) => d.toLocaleDateString('pt-BR');
  const mesmoDia = (a, b) => a && b && a.toDateString() === b.toDateString();
  document.querySelectorAll('[data-calendario]').forEach((cal) => {
    const alvo = document.querySelector(cal.dataset.alvo);
    const intervalo = cal.hasAttribute('data-intervalo');
    // data-hoje="aaaa-mm-dd" (opcional) fixa o dia de hoje; lido como data local, sem fuso.
    const [ah, mh, dh] = (cal.dataset.hoje || '').split('-').map(Number);
    const hoje = ah ? new Date(ah, mh - 1, dh) : new Date();
    let mes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    let ini = null; let fim = null;
    const desenhar = () => {
      cal.replaceChildren();
      const topo = document.createElement('div'); topo.className = 'calendario__topo';
      const botaoMes = (rotulo, nomeIcone, passo) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'botao-icone botao-icone--p'; b.setAttribute('aria-label', rotulo);
        b.append(icone(nomeIcone)); b.addEventListener('click', () => { mes = new Date(mes.getFullYear(), mes.getMonth() + passo, 1); desenhar(); });
        return b;
      };
      const titulo = document.createElement('span'); titulo.className = 'calendario__mes'; titulo.setAttribute('aria-live', 'polite');
      titulo.textContent = mes.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
      topo.append(botaoMes('Mês anterior', 'seta-esquerda', -1), titulo, botaoMes('Próximo mês', 'seta-direita', 1));
      const grade = document.createElement('div'); grade.className = 'calendario__grade'; grade.setAttribute('role', 'grid');
      ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach((l) => { const s = document.createElement('span'); s.className = 'calendario__semana'; s.textContent = l; s.setAttribute('aria-hidden', 'true'); grade.append(s); });
      const primeiro = new Date(mes); primeiro.setDate(1 - mes.getDay());
      for (let i = 0; i < 42; i++) {
        const d = new Date(primeiro); d.setDate(primeiro.getDate() + i);
        const b = document.createElement('button'); b.type = 'button'; b.className = 'calendario__dia'; b.textContent = d.getDate();
        b.setAttribute('aria-label', d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }));
        if (d.getMonth() !== mes.getMonth()) b.setAttribute('data-fora', '');
        if (mesmoDia(d, hoje)) b.setAttribute('data-hoje', '');
        const escolhido = mesmoDia(d, ini) || mesmoDia(d, fim);
        b.setAttribute('aria-pressed', String(!!escolhido));
        if (ini && fim && d > ini && d < fim) b.setAttribute('data-no-intervalo', '');
        b.addEventListener('click', () => {
          if (!intervalo || !ini || fim) { ini = d; fim = null; } else if (d < ini) { fim = ini; ini = d; } else { fim = d; }
          if (alvo) alvo.value = intervalo ? (fim ? `${fmt(ini)} – ${fmt(fim)}` : fmt(ini)) : fmt(ini);
          alvo?.dispatchEvent(new Event('change', { bubbles: true }));
          desenhar();
          if (!intervalo || fim) { cal.hidden = true; alvo?.focus(); }
        });
        grade.append(b);
      }
      const rodape = document.createElement('div'); rodape.className = 'calendario__rodape';
      rodape.textContent = intervalo ? (ini && !fim ? 'Escolha a data final' : 'Escolha início e fim') : 'Escolha uma data';
      cal.append(topo, grade, rodape);
    };
    desenhar();
    alvo?.addEventListener('click', () => { cal.hidden = !cal.hidden; });
    alvo?.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); cal.hidden = false; cal.querySelector('[aria-pressed="true"], [data-hoje]')?.focus(); } });
    // composedPath: o botão de mês é recriado no clique, então e.target já saiu da página.
    document.addEventListener('click', (e) => { if (!cal.hidden && !e.composedPath().includes(cal) && e.target !== alvo) cal.hidden = true; });
    cal.addEventListener('keydown', (e) => { if (e.key === 'Escape') { cal.hidden = true; alvo?.focus(); } });
  });

  // Menus suspensos (<details class="menu">): fecham com clique fora e com Esc.
  document.addEventListener('click', (e) => {
    document.querySelectorAll('details.menu[open]').forEach((m) => { if (!m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.menu[open]').forEach((m) => { m.open = false; m.querySelector('summary')?.focus(); });
    const app = document.querySelector('.app[data-menu-aberto]');
    if (app) app.removeAttribute('data-menu-aberto');
  });
})();
