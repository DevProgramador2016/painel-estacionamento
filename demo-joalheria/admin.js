(function () {
  'use strict';

  const instances = new WeakMap();
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const products = [
    { id: 'violet', name: 'Dueto Violeta', code: 'JV-001', collection: 'Encontros', price: 1890, stock: 12, image: 'assets/ring-violet.webp', tone: 'violet', description: 'Duas formas. Uma presença que fica.' },
    { id: 'blue', name: 'Azul Sereno', code: 'JV-002', collection: 'Horizonte', price: 2290, stock: 8, image: 'assets/ring-blue.webp', tone: 'blue', description: 'Um pequeno instante de azul, todos os dias.' },
    { id: 'red', name: 'Dueto Rubro', code: 'JV-003', collection: 'Encontros', price: 1990, stock: 6, image: 'assets/ring-red.webp', tone: 'red', description: 'Para os encontros que ganham significado.' }
  ];
  const channels = ['Instagram', 'TikTok', 'Google', 'Marketplaces'];
  const marketplaceNames = ['Mercado Livre', 'Shopee', 'AliExpress'];
  const navigation = [
    ['overview', 'Início', 'grid'], ['products', 'Joias', 'gem'], ['stock', 'Estoque', 'box'],
    ['marketing', 'Divulgação', 'spark'], ['messages', 'Atendimentos', 'chat'], ['finance', 'Financeiro', 'wallet']
  ];
  const headings = {
    overview: ['VISÃO GERAL', 'Seu negócio, em perspectiva.', 'Uma visão da operação conectada da sua joalheria.'],
    products: ['SUA COLEÇÃO', 'Cada joia, uma história.', 'Catálogo de exemplo, pronto para ganhar novos canais.'],
    stock: ['OPERAÇÃO CONECTADA', 'Um estoque. Todos os canais.', 'Explore o fluxo de reserva e baixa com dados de demonstração.'],
    marketing: ['ESTÚDIO DE CONTEÚDO', 'Da joia à próxima descoberta.', 'Prepare um conteúdo de exemplo e experimente o agendamento.'],
    messages: ['RELACIONAMENTO', 'Uma conversa mais próxima.', 'Explore um atendimento ilustrativo, do primeiro olhar à escolha.'],
    finance: ['CONTROLE FINANCEIRO', 'Clareza em cada movimento.', 'Acompanhe valores e fluxos inteiramente ilustrativos.']
  };
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    gem: '<path d="m3 8 4-5h10l4 5-9 13L3 8Z"/><path d="M3 8h18M7 3l5 18 5-18"/>',
    box: '<path d="m3 7 9-5 9 5v10l-9 5-9-5V7Z"/><path d="m3 7 9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
    spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/><path d="m20 2 .6 1.4L22 4l-1.4.6L20 6l-.6-1.4L18 4l1.4-.6L20 2Z"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-2 2V11.5A8.5 8.5 0 0 1 10.5 3h2a8.5 8.5 0 0 1 8.5 8.5Z"/><path d="M7 10h9M7 14h6"/>',
    wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4M4 5v14a2 2 0 0 0 2 2h14V7"/><path d="M20 11h-5v6h5M16 14h.1"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="m5 16 6-6 4 4 6-8M15 6h6v6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    video: '<rect x="3" y="5" width="12" height="14" rx="3"/><path d="m15 10 6-4v12l-6-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    reset: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',
    document: '<path d="M14 2H5v20h14V7l-5-5Z"/><path d="M14 2v5h5M8 12h8M8 16h6"/>',
    play: '<path d="m9 5 11 7-11 7V5Z"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>'
  };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (name, extra) => '<svg class="admin-icon' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.gem) + '</svg>';
  const getProduct = id => products.find(p => p.id === id) || products[0];
  const localDateTime = () => {
    const date = new Date(Date.now() + 86400000);
    date.setMinutes(0, 0, 0);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };
  const formatDate = date => new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(date));
  const time = () => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date());
  function freshState() {
    return {
      view: 'overview', selectedProduct: 'violet', selectedMarket: 'Mercado Livre', contentProduct: 'violet', contentChannel: 'Instagram',
      inventory: Object.fromEntries(products.map(p => [p.id, { physical: p.stock, reservations: [] }])),
      events: [{ text: 'Estoque de exemplo carregado para os três canais.', label: 'Início da demonstração', kind: 'box' }],
      sales: [], prepared: null, schedule: [], date: localDateTime(), conversation: 0, draft: '',
      messages: [[], []], financeDetails: null, fiscal: false, sequence: 1
    };
  }
  function render(container) {
    const host = typeof container === 'string' ? document.querySelector(container) : container;
    if (!host || !(host instanceof Element)) throw new TypeError('JewelryAdmin.render precisa de um elemento de destino.');
    if (instances.has(host)) instances.get(host).destroy();
    let state = freshState();
    let toastTimer = null;
    let destroyed = false;
    const available = id => state.inventory[id].physical - state.inventory[id].reservations.length;
    const totalAvailable = () => products.reduce((total, p) => total + available(p.id), 0);
    const totalReserved = () => products.reduce((total, p) => total + state.inventory[p.id].reservations.length, 0);
    const salesValue = () => state.sales.reduce((total, sale) => total + sale.price, 0);
    function announce(message) {
      const toast = host.querySelector('.admin-toast');
      if (!toast) return;
      clearTimeout(toastTimer);
      toast.textContent = message;
      toast.classList.add('admin-toast-visible');
      toastTimer = setTimeout(() => { if (!destroyed) toast.classList.remove('admin-toast-visible'); }, 5200);
    }
    function heading(label, title, description, action) {
      return '<div class="admin-page-heading"><div><p class="admin-eyebrow">' + label + '</p><h2 class="admin-title" tabindex="-1">' + title + '</h2><p class="admin-description">' + description + '</p></div>' + (action || '') + '</div>';
    }
    function stat(label, value, foot, symbol, type) {
      return '<article class="admin-stat ' + (type || '') + '"><div class="admin-stat-top"><span>' + label + '</span>' + icon(symbol) + '</div><strong>' + esc(value) + '</strong><p>' + foot + '</p></article>';
    }
    function productImage(product, className) {
      return '<img class="' + (className || 'admin-product-image') + '" src="' + product.image + '" alt="Anel ' + product.name + ' — produto da demonstração" loading="lazy" width="640" height="640">';
    }
    function eventsMarkup(limit) {
      return '<ol class="admin-event-list">' + state.events.slice(0, limit || 6).map(event => '<li><span class="admin-event-icon">' + icon(event.kind) + '</span><div><p>' + esc(event.text) + '</p><span>' + esc(event.label) + '</span></div></li>').join('') + '</ol>';
    }
    function overview() {
      return heading(...headings.overview, '<button class="admin-button admin-button-dark" data-action="navigate" data-view="marketing">' + icon('spark') + ' Criar conteúdo</button>') +
        '<div class="admin-stats">' +
        stat('Receita ilustrativa', money.format(18640 + salesValue()), '<span class="admin-positive">' + icon('up') + ' 12,8%</span> no cenário de exemplo', 'wallet') +
        stat('Pedidos de exemplo', 24 + state.sales.length, 'Neste período demonstrativo', 'box') +
        stat('Peças disponíveis', totalAvailable(), totalReserved() + ' unidade(s) reservada(s)', 'gem') +
        stat('Conteúdos agendados', state.schedule.length, 'Apenas nesta demonstração', 'calendar') + '</div>' +
        '<div class="admin-overview-grid"><section class="admin-panel admin-chart-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">RESULTADOS</p><h3>O movimento da sua marca</h3></div><span class="admin-soft-tag">7 dias · exemplo</span></div>' +
        '<div class="admin-chart-total"><strong>' + money.format(18640 + salesValue()) + '</strong><span>Receita ilustrativa do período</span></div>' +
        '<div class="admin-chart" role="img" aria-label="Gráfico ilustrativo: evolução de vendas de segunda a domingo, com crescimento no fim da semana."><svg viewBox="0 0 700 230" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="adminChartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bda779" stop-opacity=".27"/><stop offset="1" stop-color="#bda779" stop-opacity=".02"/></linearGradient></defs><g stroke="#e8e7e1" stroke-width="1" stroke-dasharray="3 5"><path d="M34 30H677M34 90H677M34 150H677M34 210H677"/></g><path d="M34 173C83 173 97 102 141 113S209 161 248 137S314 60 355 79S421 120 462 96S527 38 569 51S637 53 677 24V210H34Z" fill="url(#adminChartFill)"/><path d="M34 173C83 173 97 102 141 113S209 161 248 137S314 60 355 79S421 120 462 96S527 38 569 51S637 53 677 24" fill="none" stroke="#8c7852" stroke-width="3" stroke-linecap="round"/><circle cx="677" cy="24" r="5" fill="#8c7852" stroke="#fff" stroke-width="3"/></svg><div class="admin-chart-labels"><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span></div></div><p class="admin-chart-caption">Curva estática de exemplo. As vendas simuladas atualizam os indicadores acima.</p></section>' +
        '<section class="admin-panel admin-channels-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">ONDE ACONTECE</p><h3>Seus canais de venda</h3></div>' + icon('grid') + '</div>' +
        [['Site oficial', '36%', 'site'], ['Mercado Livre', '29%', 'ml'], ['Shopee', '23%', 'shopee'], ['AliExpress', '12%', 'ali']].map(c => '<div class="admin-channel-row"><div class="admin-channel-label"><span class="admin-channel-dot admin-dot-' + c[2] + '"></span><span>' + c[0] + '</span><strong>' + c[1] + '</strong></div><div class="admin-channel-track"><span class="admin-channel-bar admin-bar-' + c[2] + '" style="width:' + c[1] + '"></span></div></div>').join('') +
        '<p class="admin-note">Distribuição ilustrativa. Simulação disponível para os três marketplaces.</p><button class="admin-text-button" data-action="navigate" data-view="stock">Explorar a integração ' + '' + '</button></section>' +
        '<section class="admin-feature-card"><div class="admin-feature-copy"><p class="admin-eyebrow">SUA PRÓXIMA HISTÓRIA</p><h3>Uma foto.<br>Novas possibilidades.</h3><p>Veja como o painel pode preparar uma legenda e organizar sua próxima divulgação.</p><button class="admin-button admin-button-light" data-action="navigate" data-view="marketing">Conhecer o estúdio ' + '' + '</button></div><div class="admin-feature-image">' + productImage(products[0]) + '<span>DUETO VIOLETA</span></div></section>' +
        '<section class="admin-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">ACONTECENDO AQUI</p><h3>Atividade da demonstração</h3></div>' + icon('clock') + '</div>' + eventsMarkup(3) + '<button class="admin-text-button" data-action="navigate" data-view="stock">Ver o estoque ' + '' + '</button></section></div>';
    }
    function catalog() {
      return heading(...headings.products) + '<div class="admin-inline-notice">' + icon('gem') + '<span>3 peças de exemplo. Valores, coleções e disponibilidade são ilustrativos.</span></div><div class="admin-catalog">' + products.map(p =>
        '<article class="admin-product-card"><div class="admin-product-visual admin-tone-' + p.tone + '"><span class="admin-product-index">0' + (products.indexOf(p) + 1) + '</span>' + productImage(p) + '<span class="admin-product-collection">COLEÇÃO ' + esc(p.collection.toUpperCase()) + '</span></div><div class="admin-product-copy"><div class="admin-product-sub"><span>' + p.code + '</span><span>' + available(p.id) + ' disponíveis</span></div><h3>' + p.name + '</h3><p>' + p.description + '</p><div class="admin-product-price"><strong>' + money.format(p.price) + '</strong><span>valor simulado</span></div><button class="admin-button admin-button-dark admin-button-full" data-action="product-marketing" data-product="' + p.id + '">' + icon('spark') + ' Preparar divulgação</button><button class="admin-text-button admin-button-full" data-action="product-stock" data-product="' + p.id + '">Ver no estoque ' + '' + '</button></div></article>').join('') + '</div>';
    }
    function stock() {
      const product = getProduct(state.selectedProduct);
      const selected = state.inventory[product.id];
      return heading(...headings.stock) + '<div class="admin-stats admin-stats-three">' +
        stat('Estoque físico', products.reduce((sum, p) => sum + state.inventory[p.id].physical, 0) + ' peças', 'Quantidade deste cenário', 'box') +
        stat('Reservado', totalReserved() + ' peças', 'Aguardando confirmação simulada', 'clock') +
        stat('Disponível para venda', totalAvailable() + ' peças', 'Físico menos reservas', 'check') + '</div>' +
        '<section class="admin-panel admin-stock-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">CATÁLOGO SINCRONIZADO</p><h3>Disponibilidade por peça</h3></div><span class="admin-status"><span></span>Simulação disponível</span></div><div class="admin-table-wrap"><table class="admin-table"><caption class="admin-sr-only">Estoque ilustrativo de joias</caption><thead><tr><th scope="col">Joia</th><th scope="col">Físico</th><th scope="col">Reservado</th><th scope="col">Disponível</th><th scope="col">Ação</th></tr></thead><tbody>' + products.map(p => '<tr' + (p.id === state.selectedProduct ? ' class="admin-row-selected"' : '') + '><td><div class="admin-table-product">' + productImage(p, 'admin-thumb') + '<div><strong>' + p.name + '</strong><span>' + p.code + '</span></div></div></td><td>' + state.inventory[p.id].physical + '</td><td>' + state.inventory[p.id].reservations.length + '</td><td><span class="admin-stock-quantity">' + available(p.id) + '</span></td><td><button class="admin-small-button" data-action="select-stock" data-product="' + p.id + '">' + (p.id === state.selectedProduct ? 'Selecionada' : 'Selecionar') + '</button></td></tr>').join('') + '</tbody></table></div></section>' +
        '<div class="admin-split"><section class="admin-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">EXPERIMENTE O FLUXO</p><h3>Simular uma venda</h3></div>' + icon('play') + '</div><p class="admin-body-copy">Reserve uma peça e confirme a venda. O painel atualiza o saldo disponível e registra cada etapa.</p><div class="admin-form-grid"><label class="admin-field" for="admin-stock-product">Joia<select id="admin-stock-product" data-field="selectedProduct">' + products.map(p => '<option value="' + p.id + '"' + (p.id === product.id ? ' selected' : '') + '>' + p.name + '</option>').join('') + '</select></label><label class="admin-field" for="admin-stock-channel">Canal da reserva<select id="admin-stock-channel" data-field="selectedMarket">' + marketplaceNames.map(name => '<option' + (name === state.selectedMarket ? ' selected' : '') + '>' + name + '</option>').join('') + '</select></label></div>' +
        '<div class="admin-simulation-summary"><span>' + esc(product.name) + '</span><strong>' + available(product.id) + ' disponíveis · ' + selected.reservations.length + ' reservada(s)</strong></div><div class="admin-stock-actions"><button class="admin-button admin-button-dark" data-action="reserve"' + (available(product.id) < 1 ? ' disabled' : '') + '>' + icon('plus') + ' Reservar unidade</button><button class="admin-button admin-button-outline" data-action="confirm-sale"' + (!selected.reservations.length ? ' disabled' : '') + '>' + icon('check') + ' Confirmar venda</button></div><button class="admin-text-button" data-action="release-reservation"' + (!selected.reservations.length ? ' disabled' : '') + '>Cancelar última reserva</button><p class="admin-note">A confirmação usa a reserva mais antiga desta joia e seu canal original. Nenhum marketplace é acessado.</p></section>' +
        '<section class="admin-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">RASTREABILIDADE</p><h3>Histórico desta sessão</h3></div>' + icon('clock') + '</div>' + eventsMarkup(6) + '</section></div>';
    }
    function contentText(product, channel) {
      if (channel === 'TikTok') return '0–3s: aproxime a câmera dos detalhes de ' + product.name + '.\n3–9s: mostre a peça sob dois ângulos, com luz suave.\n9–15s: finalize com “' + product.description + ' Conheça a coleção no site”.\n\nRoteiro ilustrativo. O vídeo não é gerado nesta demonstração.';
      if (channel === 'Google') return product.name + ' | Uma joia, uma nova história\n\n' + product.description + ' Explore a coleção, veja os detalhes e encontre a peça que combina com o seu momento.\n\nTexto de campanha ilustrativo, sujeito à revisão.';
      if (channel === 'Marketplaces') return product.name + ' — coleção ' + product.collection + '\n\n' + product.description + ' Uma peça para compor momentos especiais. Consulte as características, medidas e condições no anúncio.\n\nDescrição ilustrativa. Complete a ficha técnica real antes de publicar.';
      return 'Há detalhes que contam uma história sem dizer uma palavra.\n\n' + product.name + ': ' + product.description.charAt(0).toLowerCase() + product.description.slice(1) + '\n\nDescubra a coleção no nosso site.\n\n#Joias #DetalhesQueEncantam #NovaColeção';
    }
    function marketing() {
      const product = getProduct(state.contentProduct);
      const ready = state.prepared;
      return heading(...headings.marketing) + '<div class="admin-inline-notice">' + icon('spark') + '<span>Conteúdo de exemplo preparado localmente. Nenhuma IA ou rede social é acessada.</span></div><div class="admin-marketing-layout"><section class="admin-panel admin-content-controls"><div class="admin-panel-heading"><div><p class="admin-eyebrow">01 / SUA ESCOLHA</p><h3>Comece pela joia</h3></div></div><label class="admin-field" for="admin-content-product">Produto<select id="admin-content-product" data-field="contentProduct">' + products.map(p => '<option value="' + p.id + '"' + (p.id === product.id ? ' selected' : '') + '>' + p.name + '</option>').join('') + '</select></label><div class="admin-selected-product admin-tone-' + product.tone + '">' + productImage(product) + '<div><span>COLEÇÃO ' + esc(product.collection.toUpperCase()) + '</span><strong>' + product.name + '</strong></div></div><fieldset class="admin-channel-selector"><legend>Onde sua história vai aparecer?</legend><div>' + channels.map(channel => '<button type="button" class="admin-channel-option' + (state.contentChannel === channel ? ' admin-channel-option-active' : '') + '" data-action="select-content-channel" data-channel="' + channel + '" aria-pressed="' + (state.contentChannel === channel) + '">' + channel + '</button>').join('') + '</div></fieldset><button class="admin-button admin-button-dark admin-button-full" data-action="prepare-content">' + icon('spark') + ' Preparar conteúdo</button><p class="admin-note">A demonstração usa textos prontos para apresentar o fluxo de criação e aprovação.</p></section>' +
        '<section class="admin-panel admin-content-result"><div class="admin-panel-heading"><div><p class="admin-eyebrow">02 / PRÉVIA E REVISÃO</p><h3>' + (ready ? (state.contentChannel === 'TikTok' ? 'Seu roteiro está aqui' : 'Uma nova história pronta') : 'Seu próximo conteúdo') + '</h3></div><span class="admin-soft-tag">' + esc(state.contentChannel) + '</span></div>' +
        (ready ? '<div class="admin-post-preview"><div class="admin-post-header"><span class="admin-post-avatar">' + icon('gem') + '</span><div><strong>Sua joalheria</strong><span>Prévia de conteúdo · demonstração</span></div><span class="admin-post-dots" aria-hidden="true">•••</span></div><div class="admin-post-image admin-tone-' + product.tone + '">' + productImage(product) + '<div><span>ENCONTRE SEU PRÓXIMO FAVORITO</span><strong>' + product.name + '</strong></div></div><div class="admin-post-caption"><span class="admin-copy-label">' + (state.contentChannel === 'TikTok' ? 'ROTEIRO DE EXEMPLO' : 'TEXTO SUGERIDO') + '</span><p>' + esc(ready.text) + '</p></div></div><form class="admin-schedule-form" data-form="schedule"><label class="admin-field" for="admin-schedule-date">Data e horário da simulação<input type="datetime-local" id="admin-schedule-date" name="date" value="' + esc(state.date) + '" required></label><button class="admin-button admin-button-dark" type="submit">' + icon('calendar') + ' Programar demonstração</button></form><p class="admin-note">O agendamento fica apenas nesta página. Nenhum conteúdo será publicado.</p>' : '<div class="admin-content-empty"><span>' + icon('spark') + '</span><h4>A sua coleção inspira.</h4><p>Escolha uma joia e um canal. Depois, prepare o conteúdo para ver a ideia ganhar forma.</p><div class="admin-empty-lines" aria-hidden="true"><i></i><i></i><i></i></div></div>') + '</section></div>' +
        '<section class="admin-panel admin-schedule-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">03 / ORGANIZAÇÃO</p><h3>Agenda de demonstração</h3></div><span class="admin-soft-tag">' + state.schedule.length + ' conteúdo(s)</span></div>' + (state.schedule.length ? '<ul class="admin-schedule-list">' + state.schedule.map(item => '<li><span class="admin-schedule-symbol">' + icon('calendar') + '</span><div><strong>' + esc(item.productName) + '</strong><span>' + esc(item.channel) + ' · ' + esc(formatDate(item.date)) + '</span></div><span class="admin-status admin-schedule-status">Agendamento simulado</span><button class="admin-icon-button" data-action="remove-schedule" data-id="' + item.id + '" aria-label="Remover agendamento de ' + esc(item.productName) + '">' + icon('close') + '</button></li>').join('') + '</ul>' : '<p class="admin-empty-inline">A agenda está pronta para a sua primeira simulação.</p>') + '</section>';
    }
    function messages() {
      const isEmail = state.conversation === 1;
      const base = isEmail ? [
        { side: 'customer', text: 'Olá! Gostaria de conhecer melhor a coleção de anéis.' },
        { side: 'store', text: 'Será um prazer ajudar. Você pode explorar as peças no site ou conversar com a nossa equipe.' }
      ] : [
        { side: 'customer', text: 'Olá! Achei o Dueto Violeta lindo. Posso ver mais detalhes?' },
        { side: 'store', text: 'Claro! Podemos apresentar a peça em uma videochamada e ajudar você a escolher com calma.' },
        { side: 'customer', text: 'Adoraria. Como funciona?' }
      ];
      const allMessages = base.concat(state.messages[state.conversation]);
      return heading(...headings.messages) + '<div class="admin-conversation-layout"><aside class="admin-conversation-list" aria-label="Conversas de demonstração"><div class="admin-panel-heading"><h3>Conversas</h3><span class="admin-count">2</span></div>' + [['WhatsApp', 'Dueto Violeta', 'chat'], ['E-mail', 'Conhecer a coleção', 'mail']].map((c, i) => '<button class="admin-conversation-item' + (state.conversation === i ? ' admin-conversation-active' : '') + '" data-action="select-conversation" data-index="' + i + '" aria-pressed="' + (state.conversation === i) + '"><span class="admin-contact-avatar">' + icon(c[2]) + '</span><span><strong>Cliente exemplo</strong><small>' + c[0] + ' · ' + c[1] + '</small></span></button>').join('') + '<p class="admin-note">Mensagens fictícias. Não há clientes ou contas conectadas.</p></aside><section class="admin-conversation"><div class="admin-conversation-heading"><span class="admin-contact-avatar">CE</span><div><h3>Cliente exemplo</h3><p>' + (isEmail ? 'E-mail' : 'WhatsApp') + ' · conversa ilustrativa</p></div><span class="admin-soft-tag">Demonstração</span></div><div class="admin-chat-messages" aria-label="Histórico de mensagens">' + allMessages.map(message => '<div class="admin-message admin-message-' + message.side + '"><span>' + (message.side === 'customer' ? 'Cliente exemplo' : 'Sua joalheria') + '</span><p>' + esc(message.text) + '</p><small>Exemplo · ' + (message.at || '14:30') + '</small></div>').join('') + '</div><div class="admin-video-invitation"><span>' + icon('video') + '</span><div><strong>Atendimento que aproxima</strong><p>Conheça a experiência de videochamada da vitrine.</p></div><button class="admin-small-button" data-action="open-video">Abrir prévia de videochamada ' + '' + '</button></div><form class="admin-message-form" data-form="message"><label class="admin-sr-only" for="admin-message-text">Mensagem de demonstração</label><input id="admin-message-text" name="message" placeholder="Escreva uma mensagem de exemplo…" maxlength="500" value="' + esc(state.draft) + '" autocomplete="off" required><button class="admin-button admin-button-dark" type="submit">Adicionar à simulação ' + '' + '</button></form><p class="admin-conversation-footnote">Nada será enviado. A mensagem fica somente nesta demonstração.</p></section></div>';
    }
    function finance() {
      const rows = [
        ...state.sales.map((sale, i) => ({ id: 'SIM-' + String(sale.id).padStart(3, '0'), name: sale.name, channel: sale.channel, price: sale.price, status: 'Venda simulada', statusClass: 'paid' })),
        { id: 'EX-024', name: 'Dueto Violeta', channel: 'Site oficial', price: 1890, status: 'Recebido · exemplo', statusClass: 'paid' },
        { id: 'EX-023', name: 'Azul Sereno', channel: 'Mercado Livre', price: 2290, status: 'A receber · exemplo', statusClass: 'pending' },
        { id: 'EX-022', name: 'Dueto Rubro', channel: 'Shopee', price: 1990, status: 'Recebido · exemplo', statusClass: 'paid' }
      ];
      const selected = rows.find(row => row.id === state.financeDetails);
      return heading(...headings.finance) + '<div class="admin-stats admin-stats-three">' +
        stat('Vendas ilustrativas', money.format(6170 + salesValue()), rows.length + ' lançamentos de exemplo', 'wallet') +
        stat('Recebido · exemplo', money.format(3880 + salesValue()), 'Sem conciliação bancária real', 'check') +
        stat('A receber · exemplo', money.format(2290), 'Um repasse ilustrativo', 'clock') + '</div><section class="admin-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">MOVIMENTAÇÃO</p><h3>Vendas e recebimentos</h3></div><span class="admin-soft-tag">Valores simulados</span></div><div class="admin-table-wrap"><table class="admin-table"><caption class="admin-sr-only">Lançamentos financeiros ilustrativos</caption><thead><tr><th scope="col">Venda</th><th scope="col">Canal</th><th scope="col">Valor</th><th scope="col">Situação</th><th scope="col">Ação</th></tr></thead><tbody>' + rows.map(row => '<tr><td><div class="admin-table-label"><strong>' + esc(row.name) + '</strong><span>' + esc(row.id) + '</span></div></td><td>' + esc(row.channel) + '</td><td class="admin-nowrap">' + money.format(row.price) + '</td><td><span class="admin-finance-badge admin-finance-' + row.statusClass + '">' + row.status + '</span></td><td><button class="admin-small-button" data-action="finance-detail" data-id="' + row.id + '" aria-expanded="' + (state.financeDetails === row.id) + '">' + (state.financeDetails === row.id ? 'Fechar' : 'Detalhes') + '</button></td></tr>').join('') + '</tbody></table></div>' +
        (selected ? '<div class="admin-finance-detail" role="region" aria-label="Detalhes do lançamento"><div><p class="admin-eyebrow">LANÇAMENTO ' + esc(selected.id) + '</p><h4>' + esc(selected.name) + '</h4><p>Cliente exemplo · ' + esc(selected.channel) + '</p></div><dl><div><dt>Valor ilustrativo</dt><dd>' + money.format(selected.price) + '</dd></div><div><dt>Quantidade</dt><dd>1 unidade</dd></div><div><dt>Situação</dt><dd>' + esc(selected.status) + '</dd></div></dl><p class="admin-note">Esta prévia não representa uma transação, um comprovante ou um repasse real.</p></div>' : '') + '</section><div class="admin-split admin-finance-bottom"><section class="admin-panel"><div class="admin-panel-heading"><div><p class="admin-eyebrow">FLUXO FISCAL</p><h3>Uma emissão mais simples</h3></div>' + icon('document') + '</div><p class="admin-body-copy">Explore a prévia do fluxo de emissão de nota a partir de uma venda.</p><div class="admin-fiscal-steps"><span>' + icon('check') + ' Venda de exemplo</span><span>' + icon('document') + ' Revisão dos dados</span><span>' + icon('shield') + ' Emissão simulada</span></div><button class="admin-button admin-button-dark" data-action="simulate-invoice">' + icon('document') + ' ' + (state.fiscal ? 'Rever simulação fiscal' : 'Simular emissão fiscal') + '</button>' + (state.fiscal ? '<div class="admin-fiscal-result" role="status"><strong>' + icon('check') + ' Prévia fiscal preparada</strong><p>Documento DEMO-001 · Cliente exemplo · Dueto Violeta · ' + money.format(products[0].price) + '</p><span>Sem validade fiscal. Nenhuma NF-e foi emitida.</span></div>' : '') + '<p class="admin-note">Nenhum certificado ou serviço fiscal está conectado nesta demonstração.</p></section><section class="admin-finance-editorial"><p class="admin-eyebrow">MAIS CLAREZA. MAIS TEMPO.</p><h3>O cuidado está<br>nos detalhes.</h3><p>Uma visão integrada para acompanhar a jornada de cada joia — da coleção ao relacionamento com o cliente.</p><button class="admin-text-button" data-action="navigate" data-view="overview">Voltar à visão geral ' + '' + '</button></section></div>';
    }
    const views = { overview, products: catalog, stock, marketing, messages, finance };
    function draw(focusTitle) {
      if (destroyed) return;
      const activeId = host.contains(document.activeElement) ? document.activeElement.id : null;
      host.innerHTML = '<div class="admin-shell"><aside class="admin-sidebar"><div class="admin-brand"><span class="admin-brand-mark">' + icon('gem') + '</span><div><strong>Painel da joalheria</strong><span>NEGÓCIO & CRIATIVIDADE</span></div></div><p class="admin-nav-label">ESPAÇO DA MARCA</p><nav class="admin-nav" aria-label="Seções do painel">' + navigation.map(item => '<button type="button" class="admin-nav-item' + (state.view === item[0] ? ' admin-nav-active' : '') + '" data-action="navigate" data-view="' + item[0] + '"' + (state.view === item[0] ? ' aria-current="page"' : '') + '>' + icon(item[2]) + '<span>' + item[1] + '</span>' + (state.view === item[0] ? '<i aria-hidden="true"></i>' : '') + '</button>').join('') + '</nav><div class="admin-sidebar-bottom"><div class="admin-sidebar-note">' + icon('shield') + '<div><strong>Explore com liberdade</strong><p>Os dados são fictícios e ficam apenas nesta sessão.</p></div></div><button class="admin-reset" data-action="reset">' + icon('reset') + ' Reiniciar demonstração</button></div></aside><div class="admin-workspace"><header class="admin-topbar"><div class="admin-breadcrumb">Administração <span>/</span> <strong>' + navigation.find(item => item[0] === state.view)[1] + '</strong></div><span class="admin-demo-badge"><span></span>Dados ilustrativos · demonstração</span></header><main class="admin-main" aria-label="Painel demonstrativo da joalheria">' + views[state.view]() + '<footer class="admin-page-footer"><span>Uma prévia do que sua marca pode construir.</span><span>Nenhuma integração real conectada</span></footer></main></div><div class="admin-toast" role="status" aria-live="polite" aria-atomic="true"></div></div>';
      if (focusTitle) host.querySelector('.admin-title')?.focus({ preventScroll: true });
      else if (activeId) host.querySelector('#' + activeId)?.focus({ preventScroll: true });
    }
    function addEvent(text, kind) {
      state.events.unshift({ text, kind: kind || 'check', label: time() + ' · simulação local' });
      state.events = state.events.slice(0, 30);
    }
    function navigate(view) {
      if (!views[view]) return;
      state.view = view;
      draw(true);
    }
    function onClick(event) {
      const target = event.target.closest('[data-action]');
      if (!target || !host.contains(target) || target.disabled) return;
      const action = target.dataset.action;
      if (action === 'navigate') { navigate(target.dataset.view); return; }
      if (action === 'reset') { state = freshState(); draw(true); announce('Demonstração reiniciada. Todos os dados voltaram ao exemplo inicial.'); return; }
      if (action === 'product-marketing') { state.contentProduct = target.dataset.product; state.prepared = null; navigate('marketing'); return; }
      if (action === 'product-stock') { state.selectedProduct = target.dataset.product; navigate('stock'); return; }
      if (action === 'select-stock') { state.selectedProduct = target.dataset.product; draw(); announce(getProduct(state.selectedProduct).name + ' selecionada para a simulação.'); return; }
      if (action === 'reserve') {
        const p = getProduct(state.selectedProduct);
        if (available(p.id) < 1) { announce('Não há unidades disponíveis neste exemplo.'); return; }
        state.inventory[p.id].reservations.push({ channel: state.selectedMarket, id: state.sequence++ });
        addEvent('Reserva: 1 ' + p.name + ' via ' + state.selectedMarket + '.', 'clock');
        draw(); announce('Unidade reservada na simulação. Confirme a venda para baixar o estoque físico.'); return;
      }
      if (action === 'confirm-sale') {
        const p = getProduct(state.selectedProduct);
        const stockItem = state.inventory[p.id];
        if (!stockItem.reservations.length) return;
        const reservation = stockItem.reservations.shift();
        stockItem.physical -= 1;
        state.sales.unshift({ ...p, channel: reservation.channel, id: reservation.id });
        addEvent('Venda simulada: 1 ' + p.name + ' via ' + reservation.channel + '. Estoque atualizado.', 'check');
        draw(); announce('Venda simulada confirmada. Estoque e financeiro de exemplo foram atualizados.'); return;
      }
      if (action === 'release-reservation') {
        const p = getProduct(state.selectedProduct);
        const reservation = state.inventory[p.id].reservations.pop();
        if (!reservation) return;
        addEvent('Reserva cancelada: ' + p.name + ' via ' + reservation.channel + '. Unidade disponível novamente.', 'reset');
        draw(); announce('Reserva cancelada na simulação. A unidade está disponível novamente.'); return;
      }
      if (action === 'select-content-channel') {
        if (!channels.includes(target.dataset.channel)) return;
        state.contentChannel = target.dataset.channel; state.prepared = null; draw(); return;
      }
      if (action === 'prepare-content') {
        const product = getProduct(state.contentProduct);
        state.prepared = { text: contentText(product, state.contentChannel) };
        draw(); announce('Conteúdo de exemplo preparado. Revise a prévia antes de simular o agendamento.'); return;
      }
      if (action === 'remove-schedule') {
        state.schedule = state.schedule.filter(item => String(item.id) !== target.dataset.id);
        draw(); announce('Agendamento removido desta demonstração.'); return;
      }
      if (action === 'select-conversation') { state.conversation = Number(target.dataset.index) === 1 ? 1 : 0; state.draft = ''; draw(); return; }
      if (action === 'open-video') {
        window.dispatchEvent(new CustomEvent('jewelry:video', { detail: { product: 'violet' } }));
        return;
      }
      if (action === 'finance-detail') { state.financeDetails = state.financeDetails === target.dataset.id ? null : target.dataset.id; draw(); return; }
      if (action === 'simulate-invoice') { state.fiscal = true; draw(); announce('Prévia fiscal preparada. Documento de demonstração, sem validade fiscal.'); }
    }
    function onChange(event) {
      const field = event.target.dataset.field;
      if (field === 'selectedProduct' && products.some(p => p.id === event.target.value)) state.selectedProduct = event.target.value;
      else if (field === 'selectedMarket' && marketplaceNames.includes(event.target.value)) state.selectedMarket = event.target.value;
      else if (field === 'contentProduct' && products.some(p => p.id === event.target.value)) { state.contentProduct = event.target.value; state.prepared = null; }
      else if (event.target.id === 'admin-schedule-date') { state.date = event.target.value; return; }
      else return;
      draw();
    }
    function onInput(event) { if (event.target.id === 'admin-message-text') state.draft = event.target.value; }
    function onSubmit(event) {
      const form = event.target;
      if (!form.matches('[data-form]')) return;
      event.preventDefault();
      if (form.dataset.form === 'schedule') {
        if (!state.prepared) return;
        const value = new FormData(form).get('date');
        const date = new Date(value);
        if (!value || Number.isNaN(date.getTime())) { announce('Escolha uma data e um horário válidos para a simulação.'); return; }
        if (date.getTime() <= Date.now()) { announce('Escolha um horário futuro para o agendamento de exemplo.'); return; }
        const product = getProduct(state.contentProduct);
        state.date = value;
        if (state.schedule.some(item => item.product === product.id && item.channel === state.contentChannel && item.date === value)) { announce('Este conteúdo já está na agenda de demonstração neste horário.'); return; }
        state.schedule.unshift({ id: state.sequence++, product: product.id, productName: product.name, channel: state.contentChannel, date: value, text: state.prepared.text });
        addEvent('Conteúdo de ' + product.name + ' agendado na simulação para ' + state.contentChannel + '.', 'calendar');
        draw(); announce('Agendamento de demonstração salvo. Nenhuma publicação real será feita.');
      } else if (form.dataset.form === 'message') {
        const text = String(new FormData(form).get('message') || '').trim().slice(0, 500);
        if (!text) { announce('Escreva uma mensagem de exemplo.'); return; }
        state.messages[state.conversation].push({ side: 'store', text, at: time() }); state.draft = '';
        draw(); host.querySelector('#admin-message-text')?.focus({ preventScroll: true });
        const chat = host.querySelector('.admin-chat-messages'); if (chat) chat.scrollTop = chat.scrollHeight;
        announce('Mensagem adicionada à simulação. Nada foi enviado.');
      }
    }
    host.addEventListener('click', onClick);
    host.addEventListener('change', onChange);
    host.addEventListener('input', onInput);
    host.addEventListener('submit', onSubmit);
    const instance = {
      destroy() {
        destroyed = true; clearTimeout(toastTimer);
        host.removeEventListener('click', onClick); host.removeEventListener('change', onChange);
        host.removeEventListener('input', onInput); host.removeEventListener('submit', onSubmit);
        host.replaceChildren(); instances.delete(host);
      }
    };
    instances.set(host, instance);
    draw();
    return instance;
  }
  window.JewelryAdmin = { render };
})();
