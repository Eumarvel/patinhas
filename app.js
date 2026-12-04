(() => {
    // Resolve the current page and its navigation.
    const root = document.getElementById('app'), page = root.dataset.page;
    const paths = { inicio: '../inicio/index.html', login: '../login/index.html', cadastro: '../cadastro/index.html', 'cadastro-animal': '../cadastro-animal/index.html', 'detalhes-animal': '../detalhes-animal/index.html', configuracoes: '../configuracoes/index.html', mural: '../mural/index.html', planos: '../planos/index.html' };
    const nav = [['Início', 'inicio'], ['Mural', 'mural'], ['Cadastro', 'cadastro-animal'], ['Detalhes do Animal', 'detalhes-animal'], ['Planos', 'planos']];
    const photo = { dog: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85', cat: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=85' };
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // Read and persist this screen's temporary database.
    function seed() {
        try {
            return JSON.parse(localStorage.getItem('patinhas:temp:' + page));
        }
        catch {
            return null;
        }
    }
    async function db() {
        let current = seed();
        if (current)
            return current;
        current = window.PATINHAS_SEED || {};
        localStorage.setItem('patinhas:temp:' + page, JSON.stringify(current));
        return current;
    }
    function save(data) { localStorage.setItem('patinhas:temp:' + page, JSON.stringify(data)); }
    // Shared page shell: brand, header, footer, and notices.
    function logo() {
        return `<svg class="brand-mark" viewBox="0 0 64 70" aria-hidden="true">
                    <g fill="currentColor">
                    <ellipse cx="14" cy="16" rx="8" ry="11" transform="rotate(-28 14 16)"/>
                    <ellipse cx="29" cy="8" rx="8" ry="11"/>
                    <ellipse cx="45" cy="12" rx="8" ry="11" transform="rotate(20 45 12)"/>
                    <ellipse cx="56" cy="25" rx="7" ry="10" transform="rotate(34 56 25)"/>
                    <path d="M11 37c0-12 10-19 21-19s21 8 21 20c0 11-9 23-21 29C20 59 11 48 11 37z"/>
                    </g>
                    <path d="M33 31c-7-9-18 1-8 10l9 8 9-8c10-9-1-19-10-10z" fill="#fff"/>
                    <path d="M33 49c4 6 0 10-7 13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
                    </svg>`;
    }
    function header() {
        return `<header class="site-header">
                    <a class="brand" href="${paths.inicio}">${logo()}<span>Missão Patinhas</span>
                    </a>
                    <nav class="nav-links">${nav.map(([label, id]) => `<a class="${page === id ? 'active' : ''}" href="${paths[id]}">${label}</a>`).join('')}</nav>
                    <div class="nav-actions">
                    <a class="pill-link" href="${paths.login}">Login</a>
                    <a class="pill-link" href="${paths.cadastro}">Cadastre-se</a>
                    </div>
                    </header>`;
    }
    function footer() {
        return `<footer class="site-footer">
                    <a class="footer-brand" href="${paths.inicio}">${logo()}<span>Missão Patinhas</span>
                    </a>
                    <strong>Juntos pelos animais!</strong>
                    <nav class="footer-links">
                    <a href="${paths.inicio}">Início</a>
                    <a href="${paths.mural}">Mural</a>
                    <a href="${paths['cadastro-animal']}">Cadastro</a>
                    <a href="${paths.planos}">Planos</a>
                    </nav>
                    <div class="copyright">© 2026 Missão Patinhas. Todos os direitos reservados.</div>
                    </footer>`;
    }
    function toast(message) { document.querySelector('.toast')?.remove(); const el = document.createElement('div'); el.className = 'toast'; el.textContent = message; document.body.append(el); setTimeout(() => el.remove(), 3000); }
    // Screen renderers.
    function home() {
        return `<section class="hero">
                    <div class="hero-copy">
                    <h1>Juntos pelos animais!</h1>
                    <p class="muted">O Missão Patinhas conecta pessoas que querem ajudar animais perdidos ou encontrados, facilitando a divulgação e o reencontro com suas famílias.</p>
                    <a class="button green" href="${paths.mural}">🐾 &nbsp;Conheça o Mural</a>
                    </div>
                    <div class="hero-art">
                    <span class="paw one">🐾</span>
                    <img class="hero-dog" src="${photo.dog}" alt="Cachorro esperando por uma família">
                    <img class="hero-cat" src="${photo.cat}" alt="Gato acolhido">
                    <span class="paw two">🐾</span>
                    </div>
                    </section>
                    <main class="page">
                    <section class="content-section narrow">
                    <h2>Sobre o Projeto</h2>
                    <p>O Missão Patinhas é uma plataforma que conecta pessoas para ajudar animais perdidos ou encontrados. Reunimos todas as informações em um único lugar, tornando mais fácil o reencontro com suas famílias.</p>
                    <h2>O Problema</h2>
                    <p>Encontrar informações sobre animais perdidos ou encontrados pode ser um grande desafio. Essas divulgações geralmente acontecem de forma dispersa, em diferentes redes sociais, o que dificulta o acesso e o reencontro com suas famílias.</p>
                    </section>
                    <section class="content-section">
                    <h2>Como Funciona?</h2>
                    <div class="steps">${[['♟', 'Entre ou cadastre-se', 'Crie sua conta ou faça login na plataforma.'], ['▦', 'Cadastre um animal', 'Informe fotos, características e localização.'], ['⌕', 'Filtre as publicações', 'Busque por região e situação.'], ['◉', 'Visualize os detalhes', 'Confira as informações do animal.'], ['✓', 'Marque como encontrado', 'Atualize a situação quando houver o reencontro.']].map(x => `<article class="step">
                    <div class="step-icon">${x[0]}</div>
                    <strong>${x[1]}</strong>
                    <p>${x[2]}</p>
                    </article>`).join('')}</div>
                    </section>
                    <section class="content-section">
                    <h2>Explore o Missão Patinhas</h2>
                    <p class="muted">Conheça nossas funcionalidades e faça parte dessa missão!</p>
                    <div class="feature-row">${[['⌂', 'Início', 'inicio'], ['♟', 'Mural', 'mural'], ['♥', 'Cadastro', 'cadastro-animal'], ['🐾', 'Detalhes do Animal', 'detalhes-animal']].map(x => `<a class="feature" href="${paths[x[2]]}">
                    <div class="feature-icon">${x[0]}</div>${x[1]}</a>`).join('')}</div>
                    </section>
                    <section class="content-section">
                    <h2>Conheça os nossos planos!</h2>
                    <p class="muted">Escolha a melhor opção para divulgar seu animal e aumentar as chances de encontrá-lo</p>
                    <div class="plans-preview">
                    <article class="preview-plan">
                    <div>
                    <h3>Básico</h3>
                    <p>Publique seu anúncio com foto e informações de contato.</p>
                    </div>
                    <div class="feature-icon">🐾</div>
                    </article>
                    <article class="preview-plan">
                    <div class="feature-icon">★</div>
                    <div>
                    <h3>Premium</h3>
                    <p>Tenha mais destaque no mural e adicione até quatro fotos.</p>
                    </div>
                    </article>
                    </div>
                    <a class="button green" href="${paths.planos}">Ver planos</a>
                    </section>
                    </main>`;
    }
    function auth(register = false) {
        return `<main class="form-shell">
                    <div class="auth-art">
                    <img src="${register ? photo.cat : photo.dog}" alt="Um animal de estimação com sua família">
                    <span class="paw one">🐾</span>
                    </div>
                    <form class="form-card" data-form="${register ? 'register' : 'login'}">
                    <h1>${register ? 'Crie sua conta' : 'Bem-vindo!'}</h1>
                    <p>${register ? 'Junte-se a nossa missão de ajudar os animais' : 'Entre na sua conta para continuar'}</p>
                    <div class="field">
                    <label for="email">E-mail</label>
                    <input id="email" name="email" type="email" placeholder="Digite o seu e-mail" required>
                    </div>
                    <div class="field">
                    <label for="password">Senha</label>
                    <input id="password" name="password" type="password" placeholder="Digite a sua senha" minlength="6" required>
                    </div>${register ? '<div class="field"><label for="confirm">Confirmar senha</label><input id="confirm" name="confirm" type="password" placeholder="Confirme sua senha" minlength="6" required></div>' : ''}<button class="button orange" type="submit">${register ? 'Entrar' : 'Entrar'}</button>
                    <p class="form-note">${register ? `Já tem uma conta? <a href="${paths.login}">Entrar</a>` : `Não tem conta? <a href="${paths.cadastro}">Cadastre-se</a>`}</p>
                    </form>
                    </main>`;
    }
    function registerAnimal() {
        return `<main class="page animal-form">
                    <div class="animal-form-head">
                    <h1 class="section-title">Cadastro</h1>
                    <p>Publique um animal perdido ou encontrado e ajude a reunir mais histórias felizes.</p>
                    </div>
                    <form class="animal-grid animal-fields" data-form="animal">
                    <label class="upload-box" for="photo">📷<br>
                    <span>Clique para adicionar uma foto do animal<br>
                    <small>JPG ou PNG · Máx. 5 MB</small>
                    </span>
                    <input id="photo" name="photo" type="file" accept="image/png,image/jpeg">
                    </label>
                    <div class="field span-two">
                    <label for="name">Nome do animal</label>
                    <input id="name" name="name" placeholder="Ex: Thor" required>
                    </div>
                    <div class="field">
                    <label for="status">Situação</label>
                    <select id="status" name="status">
                    <option>Perdido</option>
                    <option>Encontrado</option>
                    </select>
                    </div>
                    <div class="field">
                    <label for="species">Espécie</label>
                    <select id="species" name="species">
                    <option>Cachorro</option>
                    <option>Gato</option>
                    <option>Outro</option>
                    </select>
                    </div>
                    <div class="field span-two">
                    <label for="characteristics">Características</label>
                    <textarea id="characteristics" name="characteristics" placeholder="Descreva como ele é, cor da pelagem, porte, sinais particulares...">
                    </textarea>
                    </div>
                    <div class="field">
                    <label for="region">Região onde foi visto</label>
                    <input id="region" name="region" placeholder="Ex: São Paulo - SP" required>
                    </div>
                    <div class="field">
                    <label for="date">Data</label>
                    <input id="date" name="date" type="date" required>
                    </div>
                    <div class="field">
                    <label for="phone">Contato</label>
                    <input id="phone" name="phone" type="tel" placeholder="Ex: (11) 98765-4321" required>
                    </div>
                    <div class="field" style="align-self:end">
                    <button class="button green" type="submit">➤ Publicar animal</button>
                    </div>
                    </form>
                    </main>`;
    }
    function details(data) {
        const a = data.animals?.[0] || {};
        return `<main class="page">
                    <a class="back-link" href="${paths.mural}">← <span>Voltar para o mural</span>
                    </a>
                    <section class="details-grid">
                    <img class="details-photo" src="${esc(a.image || photo.dog)}" alt="${esc(a.name || 'Animal')}">
                    <div class="details-copy">
                    <span class="status-badge">${esc(a.status || 'PERDIDO').toUpperCase()}</span>
                    <h1>${esc(a.name || 'Thor')}</h1>
                    <p class="lead">${esc(a.description || 'Cachorro caramelo, muito dócil e brincalhão. Sente falta da família')}</p>
                    <div class="detail-item">
                    <span class="symbol">🐾</span>
                    <span>
                    <b>Espécie:</b> ${esc(a.species || 'Vira-lata')}</span>
                    </div>
                    <div class="detail-item">
                    <span class="symbol">▣</span>
                    <span>
                    <b>Características:</b> ${esc(a.characteristics || 'Porte médio, pelagem caramelo com peito branco, usa coleira preta.')}</span>
                    </div>
                    <div class="detail-item">
                    <span class="symbol">⌖</span>
                    <span>
                    <b>Região:</b> ${esc(a.region || 'São Paulo - SP')}<br>Visto pela última vez no bairro ${esc(a.neighborhood || 'Vila Madalena')}.</span>
                    </div>
                    <div class="detail-item">
                    <span class="symbol">▦</span>
                    <span>
                    <b>Data:</b> 12 de abr. de 2025</span>
                    </div>
                    <div class="detail-actions">
                    <a class="button orange" href="tel:${esc(a.phone || '')}" data-contact>Entrar em contato</a>
                    <button class="button green" data-found>Marcar como encontrado</button>
                    </div>
                    </div>
                    </section>
                    </main>`;
    }
    function mural(data) {
        const animals = data.animals || [];
        return `<main class="page">
                    <header class="plan-heading">
                    <h1>Mural</h1>
                    <p class="muted">Confira os animais perdidos e encontrados, veja suas informações e ajude a compartilhar!</p>
                    </header>
                    <section class="filter-row">
                    <div class="filter-box">
                    <label for="region-filter">Região</label>
                    <select id="region-filter">
                    <option value="">Todas as regiões</option>${[...new Set(animals.map(a => a.region).filter(Boolean))].map(x => `<option>${esc(x)}</option>`).join('')}</select>
                    </div>
                    <div class="filter-box">
                    <label for="status-filter">Situação</label>
                    <select id="status-filter">
                    <option value="">Todas as situações</option>
                    <option>Perdido</option>
                    <option>Encontrado</option>
                    </select>
                    </div>
                    </section>
                    <section class="animal-cards" id="animal-cards">${animals.map((a, i) => card(a, i)).join('')}</section>
                    <div class="empty" id="empty" hidden>Nenhum animal encontrado com esses filtros.</div>
                    <div style="text-align:center;margin-bottom:45px">
                    <a class="button green" href="${paths['cadastro-animal']}">+ Publicar um animal</a>
                    </div>
                    </main>`;
    }
    function card(a, i) {
        return `<a class="animal-card" data-region="${esc(a.region || '')}" data-status="${esc(a.status || '')}" href="${paths['detalhes-animal']}?animal=${encodeURIComponent(a.id || i)}">
                    <img src="${esc(a.image || photo.dog)}" alt="${esc(a.name)}">
                    <div class="animal-card-body">
                    <span class="status-badge">${esc(a.status || 'Perdido')}</span>
                    <h3>${esc(a.name || 'Animal')}</h3>
                    <p>${esc(a.description || 'Ajude a encontrar sua família.')}</p>
                    <p>⌖ ${esc(a.region || 'Local não informado')}</p>
                    </div>
                    </a>`;
    }
    function plans() {
        return `<main class="page">
                    <header class="plan-heading">
                    <h1>Escolha seu plano</h1>
                    <p>Divulgue seu pet perdido no mural do Missão Patinhas.</p>
                    </header>
                    <section class="plan-cards">
                    <article class="plan-card">
                    <h2>Básico</h2>
                    <div class="price">R$ 9,99 <small>por anúncio</small>
                    </div>
                    <ul>
                    <li>Publicação no mural</li>
                    <li>Foto e contato no anúncio</li>
                    <li>Opção de marcar como encontrado</li>
                    </ul>
                    <button class="button" data-plan="basico">Escolher Básico</button>
                    </article>
                    <article class="plan-card">
                    <h2>Premium</h2>
                    <div class="price">R$ 12,99 <small>por anúncio</small>
                    </div>
                    <ul>
                    <li>Tudo do plano Básico</li>
                    <li>Destaque no mural</li>
                    <li>Até 4 fotos no anúncio</li>
                    </ul>
                    <button class="button" data-plan="premium">Escolher Premium</button>
                    </article>
                    </section>
                    </main>`;
    }
    function settings(data) {
        const p = data.preferences || {};
        return `<main class="page settings-layout">
                    <aside class="settings-nav">
                    <button>⌂ &nbsp;Início</button>
                    <button>🐾 &nbsp;Conheça o Mural</button>
                    <button>♥ &nbsp;Sobre Nós</button>
                    <button class="active">⚙ &nbsp;Configuração</button>
                    <button style="margin-top:35px">⇥ &nbsp;Sair da conta</button>
                    </aside>
                    <section>
                    <h1 class="section-title">⚙ Configurações</h1>
                    <p>Personalize sua experiência na Missão Patinhas!</p>
                    <div class="settings-panel">
                    <article class="setting-card">
                    <div class="feature-icon">●</div>
                    <div>
                    <b>Minha Conta</b>
                    <p>Gerencie suas informações pessoais</p>
                    </div>
                    <div class="setting-actions">
                    <button class="pill-link" data-profile>Alterar foto</button>
                    <button class="pill-link filled" data-profile>Editar perfil</button>
                    </div>
                    </article>
                    <article class="setting-card">
                    <div class="feature-icon">◆</div>
                    <div>
                    <b>Segurança</b>
                    <p>Mantenha a sua conta segura</p>
                    </div>
                    <div class="setting-actions">
                    <button class="pill-link" data-password>Alterar senha</button>
                    </div>
                    </article>
                    <article class="setting-card">
                    <div class="feature-icon">♟</div>
                    <div>
                    <b>Preferências</b>
                    <p>Escolha como deseja receber as notificações</p>
                    </div>
                    <label>
                    <input type="checkbox" data-notifications ${p.notifications === false ? '' : 'checked'}> Notificações</label>
                    </article>
                    <article class="setting-card">
                    <div class="feature-icon">Aa</div>
                    <div>
                    <b>Acessibilidade</b>
                    <p>Ajusta o tamanho do texto para melhorar a leitura</p>
                    </div>
                    <input type="range" min="90" max="120" value="${Number(p.fontScale) || 100}" data-font>
                    </article>
                    </div>
                    <div style="text-align:center;padding:28px">
                    <button class="pill-link" data-logout>Sair da conta</button>
                    </div>
                    </section>
                    </main>`;
    }
    // Select the screen, hydrate its data, and render it.
    async function start() {
        let data = await db();
        if (page === 'mural') {
            try {
                const extra = JSON.parse(localStorage.getItem('patinhas:temp:cadastro-animal') || '{}');
                data.animals = [...(data.animals || []), ...(extra.animals || [])];
            }
            catch { }
        }
        if (page === 'detalhes-animal') {
            const wanted = new URLSearchParams(location.search).get('animal');
            try {
                const extra = JSON.parse(localStorage.getItem('patinhas:temp:cadastro-animal') || '{}');
                const all = [...(data.animals || []), ...(extra.animals || [])];
                if (wanted)
                    data.animals = [all.find(a => a.id === wanted) || data.animals[0] || {}];
            }
            catch { }
        }
        let view = page === 'inicio' ? home() : page === 'login' ? auth() : page === 'cadastro' ? auth(true) : page === 'cadastro-animal' ? registerAnimal() : page === 'detalhes-animal' ? details(data) : page === 'mural' ? mural(data) : page === 'planos' ? plans() : settings(data);
        root.innerHTML = header() + view + footer();
        wire(data);
    }
    // Attach form, filter, and preference interactions.
    function wire(data) {
        document.querySelectorAll('[data-form="login"],[data-form="register"]').forEach(f => f.addEventListener('submit', e => {
            e.preventDefault();
            const fd = new FormData(f);
            if (fd.get('confirm') && fd.get('confirm') !== fd.get('password'))
                return toast('As senhas não coincidem.');
            const users = data.users || [];
            users.push({ email: fd.get('email'), createdAt: new Date().toISOString() });
            data.users = users;
            data.email = fd.get('email');
            data.lastLogin = new Date().toISOString();
            save(data);
            toast('Conta salva neste dispositivo.');
            setTimeout(() => location.href = paths.inicio, 650);
        }));
        const upload = document.querySelector('#photo');
        upload?.addEventListener('change', () => {
            const file = upload.files?.[0];
            if (!file)
                return;
            if (file.size > 5 * 1024 * 1024) {
                upload.value = '';
                return toast('A imagem deve ter até 5 MB.');
            }
            const label = upload.closest('.upload-box');
            const reader = new FileReader();
            reader.onload = () => { const source = new Image(); source.onload = () => { const scale = Math.min(1, 1200 / Math.max(source.width, source.height)); const canvas = document.createElement('canvas'); canvas.width = Math.round(source.width * scale); canvas.height = Math.round(source.height * scale); canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height); const compressed = canvas.toDataURL('image/jpeg', 0.78); label.querySelector('span').innerHTML = `<img src="${compressed}" alt="Prévia da foto">`; label.dataset.image = compressed; }; source.src = reader.result; };
            reader.readAsDataURL(file);
        });
        document.querySelector('[data-form="animal"]')?.addEventListener('submit', e => {
            e.preventDefault();
            const f = e.currentTarget, fd = new FormData(f);
            const animal = { id: crypto.randomUUID?.() || String(Date.now()), name: fd.get('name'), status: fd.get('status'), species: fd.get('species'), characteristics: fd.get('characteristics'), description: fd.get('characteristics'), region: fd.get('region'), date: fd.get('date'), phone: fd.get('phone'), image: f.querySelector('.upload-box').dataset.image || photo.dog };
            data.animals = [...(data.animals || []), animal];
            save(data);
            try {
                const key = 'patinhas:temp:mural', other = JSON.parse(localStorage.getItem(key) || '{"animals":[]}');
                other.animals = [...(other.animals || []), animal];
                localStorage.setItem(key, JSON.stringify(other));
            }
            catch { }
            toast('Animal publicado no banco temporário.');
            setTimeout(() => location.href = paths.mural, 650);
        });
        document.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => { data.selectedPlan = b.dataset.plan; save(data); toast(`Plano ${b.dataset.plan === 'basico' ? 'Básico' : 'Premium'} selecionado.`); }));
        const filter = () => {
            const region = document.querySelector('#region-filter')?.value || '', status = document.querySelector('#status-filter')?.value || '';
            let visible = 0;
            document.querySelectorAll('.animal-card').forEach(c => {
                const show = (!region || c.dataset.region === region) && (!status || c.dataset.status === status);
                c.hidden = !show;
                if (show)
                    visible++;
            });
            const empty = document.querySelector('#empty');
            if (empty)
                empty.hidden = visible > 0;
        };
        document.querySelector('#region-filter')?.addEventListener('change', filter);
        document.querySelector('#status-filter')?.addEventListener('change', filter);
        document.querySelector('[data-found]')?.addEventListener('click', () => {
            if (data.animals?.[0])
                data.animals[0].status = 'Encontrado';
            save(data);
            document.querySelector('.status-badge').textContent = 'ENCONTRADO';
            toast('Situação atualizada.');
        });
        document.querySelector('[data-contact]')?.addEventListener('click', e => {
            if (!data.animals?.[0]?.phone) {
                e.preventDefault();
                toast('Contato não informado.');
            }
        });
        document.querySelector('[data-notifications]')?.addEventListener('change', e => { data.preferences = { ...data.preferences, notifications: e.target.checked }; save(data); toast('Preferência salva.'); });
        document.querySelector('[data-font]')?.addEventListener('input', e => { data.preferences = { ...data.preferences, fontScale: Number(e.target.value) }; save(data); document.documentElement.style.fontSize = `${e.target.value}%`; });
        document.querySelectorAll('[data-profile]').forEach(b => b.addEventListener('click', () => toast('Perfil de demonstração.')));
        document.querySelector('[data-password]')?.addEventListener('click', () => toast('Use o cadastro local para redefinir a senha.'));
        document.querySelector('[data-logout]')?.addEventListener('click', () => { localStorage.removeItem('patinhas:temp:login'); toast('Sessão encerrada.'); });
    }
    window.MissaoPatinhas = Object.freeze({ start });
})();
