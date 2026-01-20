document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os ícones do Feather
    feather.replace();

    // =================================================================
    // 1. LÓGICA DO MENU MOBILE (Abre/Fecha a "Gaveta")
    // =================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobile-menu-overlay');

    function toggleMenu() {
        // Verifica se o menu está fechado (tem a classe -translate-x-full)
        const isClosed = sidebar.classList.contains('-translate-x-full');
        
        if (isClosed) {
            // ABRIR
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden');
            // Timeout pequeno para permitir a transição de opacidade
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
        } else {
            // FECHAR
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('opacity-0');
            // Espera a animação terminar para esconder o div
            setTimeout(() => overlay.classList.add('hidden'), 300);
        }
    }

    if(mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMenu);
    if(closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);
    if(overlay) overlay.addEventListener('click', toggleMenu); // Fecha clicando fora

    // =================================================================
    // 2. LÓGICA DE NAVEGAÇÃO (SPA - Troca de Telas)
    // =================================================================
    const navButtons = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view-section');
    const backButtons = document.querySelectorAll('.back-btn');

    function switchView(targetId) {
        // Esconde todas as telas
        views.forEach(v => v.classList.add('hidden'));
        
        // Mostra a tela desejada
        const targetView = document.getElementById(targetId);
        if (targetView) targetView.classList.remove('hidden');

        // Atualiza estilo dos botões do menu
        navButtons.forEach(btn => {
            const isActive = btn.dataset.target === targetId;
            if (isActive) {
                btn.classList.add('bg-blue-600', 'text-white', 'shadow-lg');
                btn.classList.remove('text-slate-400', 'hover:bg-slate-700');
            } else {
                btn.classList.remove('bg-blue-600', 'text-white', 'shadow-lg');
                btn.classList.add('text-slate-400', 'hover:bg-slate-700');
            }
        });
        
        // Se estiver no celular, fecha o menu automaticamente ao clicar
        if (window.innerWidth < 768) { 
            toggleMenu(); 
        }

        feather.replace();
        
        // Rola para o topo do conteúdo
        const mainContainer = document.querySelector('main');
        if(mainContainer) mainContainer.scrollTop = 0;
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.target));
    });

    backButtons.forEach(btn => {
        btn.addEventListener('click', () => switchView('main-view'));
    });


    // =================================================================
    // 3. LÓGICA DE DADOS (LINKS DOS MATERIAIS)
    // =================================================================
    const materialsData = {
        1: [
            { type: 'pdf', title: 'Guia de Orçamento', url: '#' },
            { type: 'video', title: 'Gravação da Sessão 1', url: '#' }, 
            { type: 'pdf', title: 'Plano de Ação', url: '#'},
            { type: 'gift', title: 'Bônus Exclusivo', url: '#'}
        ],
        2: [
            { type: 'pdf', title: 'Workbook Mentalidade', url: '#' },
            { type: 'video', title: 'Gravação da Sessão 2', url: '#' }
        ],
        3: [
            { type: 'pdf', title: 'Planilha de Metas', url: '#' },
            { type: 'video', title: 'Gravação da Sessão 3', url: '#' }
        ],
        4: [
            { type: 'pdf', title: 'Guia de Investimentos', url: '#' },
            { type: 'video', title: 'Gravação da Sessão 4', url: '#' }
        ],
        5: [
            { type: 'pdf', title: 'Checklist Final', url: '#' },
            { type: 'video', title: 'Gravação da Sessão 5', url: '#' }
        ]
    };
    
    const iconsMap = { 
        pdf: 'file-text', 
        video: 'play-circle', 
        link: 'external-link',
        gift: 'gift'
    };

    document.querySelectorAll('.open-materials-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const session = btn.dataset.session;
            const data = materialsData[session] || [];
            
            document.getElementById('materials-title').textContent = `Materiais - Sessão ${session}`;
            const container = document.getElementById('materials-list-container');
            container.innerHTML = '';

            if (data.length > 0) {
                data.forEach(item => {
                    const iconName = iconsMap[item.type] || 'file';
                    container.innerHTML += `
                        <a href="${item.url}" target="_blank" class="flex items-center bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-blue-500 hover:bg-slate-700/80 transition-all duration-200 group">
                            <div class="p-2 bg-slate-900 rounded-lg mr-4 text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-colors">
                                <i data-feather="${iconName}" class="h-6 w-6"></i>
                            </div>
                            <span class="flex-grow font-medium text-slate-200 group-hover:text-white transition-colors">${item.title}</span>
                            <i data-feather="download" class="h-4 w-4 text-slate-500 group-hover:text-white"></i>
                        </a>`;
                });
            } else {
                container.innerHTML = `
                    <div class="text-center py-10 bg-slate-800/50 rounded-lg border border-slate-700 border-dashed">
                        <p class="text-slate-400">Nenhum material extra necessário para esta sessão.</p>
                    </div>`;
            }
            
            feather.replace();
            switchView('materials-view');
        });
    });

    // =================================================================
    // 4. LÓGICA DE PROGRESSO (BARRA DE PORCENTAGEM)
    // =================================================================
    const checkboxes = document.querySelectorAll('#schedule-checklist input[type="checkbox"]');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const navScheduleText = document.getElementById('nav-schedule-text');

    function updateProgress() {
        const total = checkboxes.length;
        const checked = Array.from(checkboxes).filter(c => c.checked).length;
        const pct = total === 0 ? 0 : Math.round((checked / total) * 100);

        if(progressBar) progressBar.style.width = `${pct}%`;
        if(progressText) progressText.textContent = `${pct}%`;
        if(navScheduleText) navScheduleText.textContent = `Cronograma (${checked}/${total})`;

        if (pct === 100 && progressBar) {
            progressBar.classList.remove('bg-blue-600');
            progressBar.classList.add('bg-green-500', 'shadow-[0_0_15px_rgba(34,197,94,0.6)]');
        } else if (progressBar) {
            progressBar.classList.add('bg-blue-600');
            progressBar.classList.remove('bg-green-500', 'shadow-[0_0_15px_rgba(34,197,94,0.6)]');
        }
    }

    checkboxes.forEach(cb => cb.addEventListener('change', updateProgress));
    updateProgress();
});