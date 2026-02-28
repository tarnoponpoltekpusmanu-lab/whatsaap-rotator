module.exports = {
    state: {
        tab: 'info',
        numbers: [''],
        message: '',
        finalUrl: ''
    },
    sys: null,

    menus: {
        sidebar: [
            { id: 'side-guide', icon: '📖', labelKey: 'side_guide', active: true },
            { id: 'side-stats', icon: '📊', labelKey: 'side_stats' }
        ],
        mainDock: [
            { id: 'tab-info', icon: '💡', labelKey: 'home', active: true },
            { id: 'tab-app', icon: '🚀', labelKey: 'tools' }
        ],
        actionDock: []
    },

    mount(sys) {
        this.sys = sys;
        this.bindEvents();
        this.updateView();
    },

    unmount() {
        this.sys.root.innerHTML = '';
    },

    find(selector) {
        return this.sys.root.querySelector(selector);
    },

    onMenuAction(actionId) {
        const t = this.sys.t;

        // Navigasi
        if (actionId === 'tab-info') {
            this.state.tab = 'info';
            this.updateView();
        }
        if (actionId === 'tab-app') {
            this.state.tab = 'app';
            this.updateView();
        }

        // Logika Aplikasi via Action Dock
        if (actionId === 'act-add') {
            this.state.numbers.push('');
            this.updateView();
        }

        if (actionId === 'act-process') {
            this.generateLink();
        }

        if (actionId === 'act-copy') {
            if (this.state.finalUrl) {
                this.sys.copy(this.state.finalUrl);
            } else {
                this.sys.toast(t.errEmptyLink, 'error');
            }
        }

        if (actionId === 'act-clear') {
            this.state.numbers = [''];
            this.state.message = '';
            this.state.finalUrl = '';
            const msgInput = this.find('#msg-input');
            if(msgInput) msgInput.value = '';
            this.updateView();
            this.sys.toast(t.msgCleared, 'success');
        }
    },

    bindEvents() {
        const f = (s) => this.find(s);

        // Binding tombol CTA di halaman info untuk pindah ke aplikasi
        const ctaButtons = this.sys.root.querySelectorAll('.cta-go-app');
        if(ctaButtons) {
            ctaButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    this.onMenuAction('tab-app');
                });
            });
        }

        // Binding Message Input
        const msgInput = f('#msg-input');
        if(msgInput) {
            msgInput.addEventListener('input', (e) => {
                this.state.message = e.target.value;
                // Auto-update link if it was already generated
                if(this.state.finalUrl !== '') this.generateLink(true);
            });
        }
    },

    // Vanilla JS rendering menggantikan v-for Vue
    renderCSList() {
        const container = this.find('#cs-list-container');
        const emptyState = this.find('#empty-cs');
        if(!container) return;

        container.innerHTML = '';

        if (this.state.numbers.length === 0) {
            if(emptyState) emptyState.classList.remove('hidden');
            return;
        } else {
            if(emptyState) emptyState.classList.add('hidden');
        }

        this.state.numbers.forEach((num, index) => {
            const row = document.createElement('div');
            row.className = 'cs-row';

            const input = document.createElement('input');
            input.type = 'tel';
            input.className = 'input-carved';
            input.placeholder = '628xxxxxxx';
            input.value = num;

            // Sync state on type
            input.addEventListener('input', (e) => {
                this.state.numbers[index] = e.target.value;
            });

            const btnDel = document.createElement('button');
            btnDel.className = 'btn-delete-cs';
            btnDel.innerHTML = '✖';
            btnDel.title = this.sys.t.btnDelete;

            btnDel.addEventListener('click', () => {
                this.state.numbers.splice(index, 1);
                this.updateView();
            });

            row.appendChild(input);
            row.appendChild(btnDel);
            container.appendChild(row);
        });
    },

    generateLink(silent = false) {
        const t = this.sys.t;
        // Logic Original: Filter nomor valid (hanya angka, panjang > 6)
        const valid = this.state.numbers.map(n => n.replace(/\D/g, '')).filter(n => n.length > 6);

        if (!valid.length) {
            if(!silent) this.sys.toast(t.errInvalidCS, 'error');
            this.state.finalUrl = '';
            this.updateView();
            return;
        }

        // Logic Original: Encode ke Base64 JSON
        const payload = JSON.stringify({ n: valid, m: this.state.message });
        this.state.finalUrl = `https://floworkos.com/w/?d=${btoa(payload)}`;

        if(!silent) this.sys.toast(t.msgExecSuccess, 'success');
        this.updateView();
    },

    updateView() {
        const f = (s) => this.find(s);

        // Hide semua container view
        ['#view-info', '#view-app'].forEach(id => {
            if(f(id)) f(id).classList.add('hidden');
        });

        this.sys.setNav(this.state.tab === 'info' ? 'tab-info' : 'tab-app');
        document.body.classList.toggle('hide-sidebar', this.state.tab === 'info');

        if (this.state.tab === 'info') {
            if(f('#view-info')) f('#view-info').classList.remove('hidden');
            this.sys.setActionDock([]);
        } else {
            if(f('#view-app')) f('#view-app').classList.remove('hidden');

            // Render ulang DOM CS
            this.renderCSList();

            // Toggle Output Board
            if (this.state.finalUrl !== '') {
                if(f('#output-board')) f('#output-board').classList.remove('hidden');
                if(f('#final-link')) f('#final-link').value = this.state.finalUrl;
            } else {
                if(f('#output-board')) f('#output-board').classList.add('hidden');
            }

            // Setup Menu Action Dock
            let actions = [
                { id: 'act-clear', icon: '🗑️', labelKey: 'actionClear', color: 'danger' },
                { id: 'act-add', icon: '➕', labelKey: 'actionAddCS', color: 'pink' },
                { id: 'act-process', icon: '⚡', labelKey: 'actionGenerate', color: 'yellow' }
            ];

            // Tambahkan tombol copy jika link sudah jadi
            if (this.state.finalUrl !== '') {
                actions.push({ id: 'act-copy', icon: '📋', labelKey: 'actionCopy', color: 'blue' });
            }

            this.sys.setActionDock(actions);
        }
    }
};