/* ============================================================================
           1. PROCEDURAL WEB AUDIO API SOUND ENGINE
           ============================================================================ */
        class ElementalAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
                this.noiseBuffer = null;
            }

            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                    const length = this.ctx.sampleRate * 3;
                    this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
                    const data = this.noiseBuffer.getChannelData(0);
                    for (let i = 0; i < length; i++) {
                        data[i] = Math.random() * 2 - 1;
                    }
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }

            toggleMute() {
                this.muted = !this.muted;
                return this.muted;
            }

            // Crisp whoosh when elements swap or slide
            playSwap() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.25);

                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.27);
            }

            // Blazing Fire (Consuming)
            playFireConsume() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(420, now);
                filter.frequency.exponentialRampToValueAtTime(1450, now + 0.22);
                filter.frequency.exponentialRampToValueAtTime(280, now + 0.72);
                filter.Q.value = 1.4;

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.45, now + 0.12);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

                const osc = this.ctx.createOscillator();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(105, now);
                osc.frequency.exponentialRampToValueAtTime(52, now + 0.6);
                const oscGain = this.ctx.createGain();
                oscGain.gain.setValueAtTime(0.18, now);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                osc.connect(oscGain);
                oscGain.connect(this.ctx.destination);

                noise.start(now);
                noise.stop(now + 0.76);
                osc.start(now);
                osc.stop(now + 0.62);
            }

            // Blazing Chain Fire (Row/Column Left-to-Right)
            playFireRow() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                for (let i = 0; i < 4; i++) {
                    const start = now + i * 0.14;
                    const noise = this.ctx.createBufferSource();
                    noise.buffer = this.noiseBuffer;

                    const filter = this.ctx.createBiquadFilter();
                    filter.type = 'bandpass';
                    filter.frequency.setValueAtTime(480 + i * 180, start);
                    filter.frequency.exponentialRampToValueAtTime(1850, start + 0.25);
                    filter.Q.value = 1.2;

                    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
                    if (panner) panner.pan.setValueAtTime(-0.85 + i * 0.56, start);

                    const gain = this.ctx.createGain();
                    gain.gain.setValueAtTime(0.01, start);
                    gain.gain.linearRampToValueAtTime(0.4, start + 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

                    noise.connect(filter);
                    if (panner) {
                        filter.connect(panner);
                        panner.connect(gain);
                    } else {
                        filter.connect(gain);
                    }
                    gain.connect(this.ctx.destination);
                    noise.start(start);
                    noise.stop(start + 0.66);
                }
            }

            // Hurling Wind (Consuming)
            playWindConsume() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.Q.value = 6.5;
                filter.frequency.setValueAtTime(340, now);
                filter.frequency.exponentialRampToValueAtTime(1650, now + 0.28);
                filter.frequency.exponentialRampToValueAtTime(400, now + 0.68);

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.38, now + 0.22);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 0.72);
            }

            // Whirling Hurricane (Row/Column Left-to-Right)
            playWindRow() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.Q.value = 8.0;
                filter.frequency.setValueAtTime(300, now);
                filter.frequency.exponentialRampToValueAtTime(1550, now + 0.45);
                filter.frequency.exponentialRampToValueAtTime(520, now + 1.05);

                const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
                if (panner) {
                    panner.pan.setValueAtTime(-0.95, now);
                    panner.pan.linearRampToValueAtTime(0.95, now + 1.05);
                }

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.46, now + 0.35);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

                noise.connect(filter);
                if (panner) {
                    filter.connect(panner);
                    panner.connect(gain);
                } else {
                    filter.connect(gain);
                }
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 1.12);
            }

            // Water Splash (Consuming)
            playWaterConsume() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(2200, now);
                filter.frequency.exponentialRampToValueAtTime(420, now + 0.55);

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.42, now + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 0.6);

                [0.08, 0.18, 0.29].forEach((offset, idx) => {
                    const osc = this.ctx.createOscillator();
                    const bGain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(380 + idx * 140, now + offset);
                    osc.frequency.exponentialRampToValueAtTime(880 + idx * 180, now + offset + 0.11);
                    bGain.gain.setValueAtTime(0.15, now + offset);
                    bGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
                    osc.connect(bGain);
                    bGain.connect(this.ctx.destination);
                    osc.start(now + offset);
                    osc.stop(now + offset + 0.13);
                });
            }

            // Water Wave Left-to-Right (Row/Column)
            playWaterRow() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(280, now);
                filter.frequency.exponentialRampToValueAtTime(2600, now + 0.45);
                filter.frequency.exponentialRampToValueAtTime(340, now + 1.1);

                const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
                if (panner) {
                    panner.pan.setValueAtTime(-0.9, now);
                    panner.pan.linearRampToValueAtTime(0.9, now + 1.05);
                }

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.48, now + 0.4);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);

                noise.connect(filter);
                if (panner) {
                    filter.connect(panner);
                    panner.connect(gain);
                } else {
                    filter.connect(gain);
                }
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 1.15);
            }

            // Heavy Earth Thud (Consuming)
            playEarthConsume() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(135, now);
                osc.frequency.exponentialRampToValueAtTime(30, now + 0.46);

                gain.gain.setValueAtTime(0.58, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.52);

                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(750, now);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(0.3, now);
                nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 0.37);
            }

            // Long Earthquake with Falling Rocks Left-to-Right (Row/Column)
            playEarthRow() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                const rumbleOsc = this.ctx.createOscillator();
                rumbleOsc.type = 'sawtooth';
                rumbleOsc.frequency.setValueAtTime(48, now);
                rumbleOsc.frequency.linearRampToValueAtTime(34, now + 1.3);

                const rumbleFilter = this.ctx.createBiquadFilter();
                rumbleFilter.type = 'lowpass';
                rumbleFilter.frequency.setValueAtTime(130, now);

                const rumbleGain = this.ctx.createGain();
                rumbleGain.gain.setValueAtTime(0.01, now);
                rumbleGain.gain.linearRampToValueAtTime(0.46, now + 0.15);
                rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 1.32);

                rumbleOsc.connect(rumbleFilter);
                rumbleFilter.connect(rumbleGain);
                rumbleGain.connect(this.ctx.destination);
                rumbleOsc.start(now);
                rumbleOsc.stop(now + 1.34);

                for (let i = 0; i < 5; i++) {
                    const t = now + i * 0.16;
                    const rockOsc = this.ctx.createOscillator();
                    rockOsc.type = 'triangle';
                    rockOsc.frequency.setValueAtTime(125 - i * 8, t);
                    rockOsc.frequency.exponentialRampToValueAtTime(32, t + 0.25);

                    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
                    if (panner) panner.pan.setValueAtTime(-0.85 + i * 0.42, t);

                    const rGain = this.ctx.createGain();
                    rGain.gain.setValueAtTime(0.44, t);
                    rGain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);

                    rockOsc.connect(rGain);
                    if (panner) {
                        rGain.connect(panner);
                        panner.connect(this.ctx.destination);
                    } else {
                        rGain.connect(this.ctx.destination);
                    }
                    rockOsc.start(t);
                    rockOsc.stop(t + 0.27);
                }
            }
        }

        const audioEngine = new ElementalAudio();

        /* ============================================================================
           2. LIFELIKE ELEMENTAL SVG ARTWORK (No Emoji / FontAwesome Look)
           ============================================================================ */
        const elementSVGs = {
            // FIRE (F): Roaring Plasma Inferno Core & Dancing Tongues of Flame
            'F': `
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="fireCoreGrad" cx="50%" cy="62%" r="48%">
                            <stop offset="0%" stop-color="#ffffff"/>
                            <stop offset="30%" stop-color="#fff176"/>
                            <stop offset="68%" stop-color="#ff6d00"/>
                            <stop offset="100%" stop-color="#b71c1c" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="flameOuterGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                            <stop offset="0%" stop-color="#d50000"/>
                            <stop offset="52%" stop-color="#ff6d00"/>
                            <stop offset="100%" stop-color="#ffd600"/>
                        </linearGradient>
                    </defs>
                    <path class="flame-main" d="M50 7 C63 27, 85 42, 79 69 C75 85, 62 93, 50 93 C38 93, 25 85, 21 69 C15 42, 37 27, 50 7 Z" fill="url(#flameOuterGrad)"/>
                    <path class="flame-side" d="M31 23 C39 38, 44 48, 37 73 C31 83, 19 76, 21 58 C22 44, 26 32, 31 23 Z" fill="#ff9100" opacity="0.88"/>
                    <path class="flame-main" d="M69 21 C75 36, 81 48, 77 67 C74 79, 61 83, 61 68 C61 52, 64 36, 69 21 Z" fill="#ffab00" opacity="0.88"/>
                    <path d="M50 31 C60 46, 69 58, 63 76 C59 87, 41 87, 37 76 C31 58, 40 46, 50 31 Z" fill="url(#fireCoreGrad)"/>
                    <circle cx="29" cy="17" r="2.3" fill="#fff59d"/>
                    <circle cx="73" cy="14" r="1.9" fill="#ffcc80"/>
                    <circle cx="51" cy="5" r="2.1" fill="#ffffff"/>
                </svg>`,

            // WATER (W): Deep-Ocean Swirling Vortex & Translucent Wave Crest
            'W': `
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="waterSphereGrad" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stop-color="#e1f5fe"/>
                            <stop offset="36%" stop-color="#29b6f6"/>
                            <stop offset="76%" stop-color="#0277bd"/>
                            <stop offset="100%" stop-color="#01579b"/>
                        </radialGradient>
                        <linearGradient id="waveCrestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#ffffff"/>
                            <stop offset="100%" stop-color="#81d4fa"/>
                        </linearGradient>
                    </defs>
                    <circle cx="50" cy="52" r="37" fill="url(#waterSphereGrad)"/>
                    <path class="wave-curl" d="M17 56 C21 29, 52 17, 73 34 C83 42, 77 56, 64 52 C55 49, 58 38, 48 39 C36 40, 34 58, 48 64 C62 70, 78 62, 85 54 C81 77, 62 89, 44 87 C25 85, 14 70, 17 56 Z" fill="url(#waveCrestGrad)" opacity="0.93"/>
                    <ellipse cx="35" cy="29" rx="9.5" ry="4.5" transform="rotate(-28 35 29)" fill="#ffffff" opacity="0.78"/>
                    <circle cx="77" cy="21" r="3.1" fill="#b3e5fc"/>
                    <circle cx="21" cy="25" r="2.4" fill="#e1f5fe"/>
                </svg>`,

            // EARTH (E): Cracked Tectonic Monolith Boulder & Glowing Veins
            'E': `
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="rockTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#9c7c6f"/>
                            <stop offset="100%" stop-color="#4e342e"/>
                        </linearGradient>
                        <linearGradient id="rockDarkGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#5d4037"/>
                            <stop offset="100%" stop-color="#1c1210"/>
                        </linearGradient>
                    </defs>
                    <polygon points="50,11 81,27 89,62 66,89 29,87 13,58 23,25" fill="url(#rockDarkGrad)" stroke="#bcaaa4" stroke-width="1.6"/>
                    <polygon points="50,11 81,27 56,48 23,25" fill="url(#rockTopGrad)"/>
                    <polygon points="23,25 56,48 29,87 13,58" fill="#4e342e"/>
                    <polygon points="81,27 89,62 66,89 56,48" fill="#2b1b17"/>
                    <path class="earth-vein" d="M50 13 L56 48 L66 87 M56 48 L25 27 M56 48 L86 60" stroke="#76ff03" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                    <polygon points="15,19 22,16 19,23" fill="#bcaaa4"/>
                    <polygon points="82,17 89,21 81,24" fill="#8d6e63"/>
                </svg>`,

            // WIND (D): Howling Atmospheric Cyclone Vortex & Gale Blades
            'D': `
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="windArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#ffffff"/>
                            <stop offset="55%" stop-color="#b3e5fc"/>
                            <stop offset="100%" stop-color="#9575cd" stop-opacity="0.15"/>
                        </linearGradient>
                    </defs>
                    <g class="cyclone-spin">
                        <path d="M50 11 C75 11, 89 30, 87 52 C85 73, 66 87, 46 85 C27 83, 15 66, 19 48 C22 32, 38 22, 54 25 C68 28, 74 42, 69 55 C64 66, 50 70, 40 63 C32 57, 33 44, 42 39" fill="none" stroke="url(#windArcGrad)" stroke-width="5.8" stroke-linecap="round"/>
                        <path d="M50 89 C25 89, 11 70, 13 48 C15 28, 34 13, 54 15" fill="none" stroke="#ede7f6" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>
                        <circle cx="50" cy="50" r="6.5" fill="#ffffff" opacity="0.95"/>
                    </g>
                </svg>`
        };

        const elementNames = {
            'F': 'Fire',
            'W': 'Water',
            'E': 'Earth',
            'D': 'Wind'
        };

        // Helper for inline badges in messages and rules
        function elementBadge(type) {
            return `<span class="inline-badge badge-${type}">${elementSVGs[type]} ${elementNames[type]}</span>`;
        }

        /* ============================================================================
           3. EXACT ORIGINAL GAME LOGIC + CLEAN BUG FIXES
           ============================================================================ */
        let board = [];
        let selectedCell = null;
        let selectedCoords = { row: -1, col: -1 };
        const messageDisplay = document.getElementById('message');
        const gameBoardDiv = document.getElementById('game-board');
        const boardWrapper = document.getElementById('board-wrapper');
        const fxLayer = document.getElementById('fx-layer');
        const levelDisplay = document.getElementById('level-display');
        const destroyedDisplay = document.getElementById('destroyed-display');
        const resetButton = document.getElementById('reset-button');
        const undoButton = document.getElementById('undo-button');
        const soundToggleBtn = document.getElementById('sound-toggle-btn');

        const allElementTypes = ['F', 'W', 'E', 'D'];
        let destroyedElements = [];
        let completedRows = [];
        let completedCols = [];
        let completedLineKeys = new Set(); // Prevents already-completed lines from re-triggering revival on every subsequent move
        let currentLevel = 1;
        let alignedElementTypes = {};
        let isTransitioning = false; // Blocks clicks during level-win or game-over transition
        let transitionTimer = null;  // Remembers the pending 'start next level / restart' countdown so Reset can cancel it
        let revivalTimer = null;     // Remembers the pending 'show revival choice' countdown so Reset can cancel it

        // Revival state flags
        window.elementToPlaceAfterRevivalChoice = null;
        window.awaitingRevivalPlacement = false;
        window.awaitingRevivalChoice = false;

        // History for undo feature
        let moveHistory = [];

        // --- Level Configuration Function (Exact Original Progression) ---
        function getLevelConfig(level) {
            let rows, cols, activeElements, lossLimit, minLineLength;

            // Board Size Progression
            if (level <= 2) { rows = 2; cols = 4; }
            else if (level <= 4) { rows = 3; cols = 4; }
            else if (level <= 6) { rows = 4; cols = 4; }
            else if (level <= 8) { rows = 4; cols = 5; }
            else if (level <= 10) { rows = 5; cols = 5; }
            else if (level <= 12) { rows = 5; cols = 6; }
            else if (level <= 14) { rows = 6; cols = 6; }
            else if (level <= 16) { rows = 6; cols = 7; }
            else if (level <= 18) { rows = 7; cols = 7; }
            else if (level <= 20) { rows = 7; cols = 8; }
            else { rows = 8; cols = 8; }

            // Active Element Types Progression
            if (level <= 2) { activeElements = ['E', 'W']; }
            else if (level <= 4) { activeElements = ['F', 'D', 'E']; }
            else { activeElements = ['F', 'W', 'E', 'D']; }

            // Loss Limit Progression
            if (level <= 5) { lossLimit = 5; }
            else if (level <= 10) { lossLimit = 4; }
            else { lossLimit = 3; }

            // Min Line Length Progression
            if (level <= 6) { minLineLength = 4; }
            else if (level <= 12) { minLineLength = 5; }
            else if (level <= 18) { minLineLength = 6; }
            else { minLineLength = 7; }

            return { rows, cols, activeElements, lossLimit, minLineLength };
        }

        function generateInitialElementsPool(rows, cols, activeElements) {
            const totalCells = rows * cols;
            const elementsPool = [];
            const elementsPerType = Math.floor(totalCells / activeElements.length);
            let remainingCells = totalCells % activeElements.length;

            for (const type of activeElements) {
                for (let i = 0; i < elementsPerType; i++) {
                    elementsPool.push(type);
                }
            }
            for (let i = 0; i < remainingCells; i++) {
                elementsPool.push(activeElements[i % activeElements.length]);
            }
            return elementsPool;
        }

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

        function updateStatusDisplays() {
            const { lossLimit } = getLevelConfig(currentLevel);
            if (levelDisplay) {
                levelDisplay.textContent = `Level: ${currentLevel}`;
            }
            if (destroyedDisplay) {
                destroyedDisplay.textContent = `Destroyed: ${destroyedElements.length} / ${lossLimit}`;
                destroyedDisplay.classList.toggle('danger', destroyedElements.length >= lossLimit - 1);
            }
        }

        /* ============================================================================
           4. VISUAL FX & PARTICLE ANIMATION HELPERS
           ============================================================================ */
        function spawnParticles(row, col, color, count = 14) {
            const cellEl = gameBoardDiv.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (!cellEl) return;

            const centerX = cellEl.offsetLeft + cellEl.offsetWidth / 2;
            const centerY = cellEl.offsetTop + cellEl.offsetHeight / 2;

            for (let i = 0; i < count; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                const size = 5 + Math.random() * 7;
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
                const dist = 28 + Math.random() * 44;
                p.style.width = `${size}px`;
                p.style.height = `${size}px`;
                p.style.background = color;
                p.style.boxShadow = `0 0 8px ${color}`;
                p.style.left = `${centerX}px`;
                p.style.top = `${centerY}px`;
                p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
                p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
                fxLayer.appendChild(p);
                setTimeout(() => p.remove(), 720);
            }
        }

        function triggerSwapAnimation(r1, c1, r2, c2) {
            audioEngine.playSwap();
            const cell1 = gameBoardDiv.querySelector(`.cell[data-row="${r1}"][data-col="${c1}"]`);
            const cell2 = gameBoardDiv.querySelector(`.cell[data-row="${r2}"][data-col="${c2}"]`);
            if (cell1 && cell2) {
                const dx = cell2.offsetLeft - cell1.offsetLeft;
                const dy = cell2.offsetTop - cell1.offsetTop;
                cell1.style.setProperty('--from-x', `${dx}px`);
                cell1.style.setProperty('--from-y', `${dy}px`);
                cell2.style.setProperty('--from-x', `${-dx}px`);
                cell2.style.setProperty('--from-y', `${-dy}px`);
                cell1.classList.add('anim-swap');
                cell2.classList.add('anim-swap');
            }
        }

        function triggerConsumeAnimation(winnerType, fromR, fromC, targetR, targetC) {
            const particleColors = { 'F': '#ff9100', 'W': '#4fc3f7', 'E': '#a5d6a7', 'D': '#e1bee7' };

            if (winnerType === 'F') audioEngine.playFireConsume();
            else if (winnerType === 'W') audioEngine.playWaterConsume();
            else if (winnerType === 'E') audioEngine.playEarthConsume();
            else if (winnerType === 'D') audioEngine.playWindConsume();

            const fromCell = gameBoardDiv.querySelector(`.cell[data-row="${fromR}"][data-col="${fromC}"]`);
            const targetCell = gameBoardDiv.querySelector(`.cell[data-row="${targetR}"][data-col="${targetC}"]`);

            if (targetCell) {
                if (fromCell && (fromR !== targetR || fromC !== targetC)) {
                    const dx = fromCell.offsetLeft - targetCell.offsetLeft;
                    const dy = fromCell.offsetTop - targetCell.offsetTop;
                    targetCell.style.setProperty('--from-x', `${dx}px`);
                    targetCell.style.setProperty('--from-y', `${dy}px`);
                } else {
                    targetCell.style.setProperty('--from-x', '0px');
                    targetCell.style.setProperty('--from-y', '0px');
                }
                targetCell.classList.add(`anim-consume-${winnerType}`);
            }

            if (winnerType === 'E') {
                boardWrapper.classList.remove('board-quake');
                void boardWrapper.offsetWidth;
                boardWrapper.classList.add('board-quake');
            }

            spawnParticles(targetR, targetC, particleColors[winnerType], 18);
        }

        function triggerLineSweepAnimation(elementType, cellsInLine, isRow) {
            if (elementType === 'F') audioEngine.playFireRow();
            else if (elementType === 'W') audioEngine.playWaterRow();
            else if (elementType === 'E') {
                audioEngine.playEarthRow();
                boardWrapper.classList.remove('board-quake');
                void boardWrapper.offsetWidth;
                boardWrapper.classList.add('board-quake');
            } else if (elementType === 'D') audioEngine.playWindRow();

            const firstCell = gameBoardDiv.querySelector(`.cell[data-row="${cellsInLine[0].r}"][data-col="${cellsInLine[0].c}"]`);
            if (firstCell) {
                const beam = document.createElement('div');
                beam.className = `sweep-fx sweep-${elementType}`;
                if (isRow) {
                    beam.style.top = `${firstCell.offsetTop}px`;
                    beam.style.height = `${firstCell.offsetHeight}px`;
                } else {
                    beam.style.top = `${firstCell.offsetTop}px`;
                    beam.style.height = `${gameBoardDiv.offsetHeight - firstCell.offsetTop}px`;
                }
                fxLayer.appendChild(beam);
                setTimeout(() => beam.remove(), 1100);
            }

            const particleColors = { 'F': '#ffab00', 'W': '#81d4fa', 'E': '#c5e1a5', 'D': '#ede7f6' };
            cellsInLine.forEach((pos, idx) => {
                setTimeout(() => {
                    const cEl = gameBoardDiv.querySelector(`.cell[data-row="${pos.r}"][data-col="${pos.c}"]`);
                    if (cEl) {
                        cEl.classList.remove(`anim-row-${elementType}`);
                        void cEl.offsetWidth;
                        cEl.classList.add(`anim-row-${elementType}`);
                        spawnParticles(pos.r, pos.c, particleColors[elementType], 10);
                    }
                }, idx * 95);
            });
        }

        /* ============================================================================
           5. BOARD INITIALIZATION & RENDERING
           ============================================================================ */
        function initializeBoard() {
            isTransitioning = false;
            clearTimeout(transitionTimer); // cancel any old countdown still waiting to fire
            clearTimeout(revivalTimer);
            const config = getLevelConfig(currentLevel);
            const { rows, cols, activeElements, lossLimit, minLineLength } = config;

            gameBoardDiv.style.gridTemplateColumns = `repeat(${cols}, var(--cell-size))`;
            gameBoardDiv.style.gridTemplateRows = `repeat(${rows}, var(--cell-size))`;

            const elementsPool = generateInitialElementsPool(rows, cols, activeElements);
            shuffleArray(elementsPool);

            board = [];
            let elementIndex = 0;
            for (let r = 0; r < rows; r++) {
                let row = [];
                for (let c = 0; c < cols; c++) {
                    row.push(elementsPool[elementIndex++]);
                }
                board.push(row);
            }

            destroyedElements = [];
            completedRows = new Array(rows).fill(false);
            completedCols = new Array(cols).fill(false);
            completedLineKeys.clear();

            alignedElementTypes = {};
            activeElements.forEach(type => {
                alignedElementTypes[type] = false;
            });

            selectedCell = null;
            selectedCoords = { row: -1, col: -1 };
            window.elementToPlaceAfterRevivalChoice = null;
            window.awaitingRevivalPlacement = false;
            window.awaitingRevivalChoice = false;
            const oldChoiceContainer = document.getElementById('revival-choice-container');
            if (oldChoiceContainer) oldChoiceContainer.remove();

            moveHistory = [];
            updateStatusDisplays();
            renderBoard();

            setMessage(`Welcome to Level ${currentLevel}! Board: ${rows}x${cols}. Active: ${activeElements.map(e => elementBadge(e)).join(' ')}. Line for Win: <strong>${minLineLength}</strong>. Lose if you destroy <strong>${lossLimit}</strong>.`);
            updateUndoButtonState();
        }

        function renderBoard() {
            const { rows, cols } = getLevelConfig(currentLevel);
            gameBoardDiv.innerHTML = '';
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const cellDiv = document.createElement('div');
                    cellDiv.classList.add('cell');

                    const visualDiv = document.createElement('div');
                    visualDiv.classList.add('cell-visual');

                    const element = board[r][c];
                    if (element) {
                        visualDiv.innerHTML = elementSVGs[element];
                        cellDiv.classList.add(element);
                    } else {
                        cellDiv.classList.add('empty');
                    }

                    if (completedRows[r] || completedCols[c]) {
                        cellDiv.classList.add('completed-line-cell');
                    }

                    cellDiv.dataset.row = r;
                    cellDiv.dataset.col = c;
                    cellDiv.appendChild(visualDiv);
                    cellDiv.addEventListener('click', handleCellClick);
                    gameBoardDiv.appendChild(cellDiv);
                }
            }
        }

        /* ============================================================================
           6. GAMEPLAY INTERACTIONS, DOMINANCE & LINE CHECKS
           ============================================================================ */
        function handleCellClick(event) {
            if (isTransitioning) return;
            audioEngine.init();

            const clickedCell = event.target.closest('.cell');
            if (!clickedCell) return;

            const row = parseInt(clickedCell.dataset.row);
            const col = parseInt(clickedCell.dataset.col);

            if (window.awaitingRevivalChoice) {
                setMessage("Please choose an element to revive first from the options below.");
                return;
            }

            if (window.awaitingRevivalPlacement) {
                placeRevivedElement(row, col);
                return;
            }

            if (selectedCell === null) {
                if (board[row][col] === null) {
                    setMessage("You can't select an empty space. Select an element.");
                    return;
                }
                selectedCell = clickedCell;
                selectedCoords = { row, col };
                selectedCell.classList.add('selected');
                setMessage(`Selected ${elementBadge(board[row][col])}. Now click an adjacent cell.`);
            } else {
                // Allow clicking the same cell to deselect
                if (selectedCoords.row === row && selectedCoords.col === col) {
                    selectedCell.classList.remove('selected');
                    selectedCell = null;
                    selectedCoords = { row: -1, col: -1 };
                    setMessage("Selection cancelled.");
                    return;
                }

                const isAdjacent = (Math.abs(row - selectedCoords.row) === 1 && col === selectedCoords.col) ||
                    (Math.abs(col - selectedCoords.col) === 1 && row === selectedCoords.row);

                if (!isAdjacent) {
                    setMessage("Invalid move: You must select an adjacent cell. Try again.");
                    selectedCell.classList.remove('selected');
                    selectedCell = null;
                    selectedCoords = { row: -1, col: -1 };
                    return;
                }

                saveBoardState();
                const r1 = selectedCoords.row;
                const c1 = selectedCoords.col;
                const moveResult = executeMove(r1, c1, row, col);

                selectedCell.classList.remove('selected');
                selectedCell = null;
                selectedCoords = { row: -1, col: -1 };

                updateStatusDisplays();
                renderBoard();

                if (moveResult.type === 'swap') {
                    triggerSwapAnimation(r1, c1, row, col);
                } else if (moveResult.type === 'consume') {
                    triggerConsumeAnimation(moveResult.winner, moveResult.fromR, moveResult.fromC, moveResult.targetR, moveResult.targetC);
                }

                checkLines();
                checkLoss();
            }
        }

        function executeMove(r1, c1, r2, c2) {
            const movingElement = board[r1][c1];
            const targetElement = board[r2][c2];

            if (targetElement === null) {
                board[r2][c2] = movingElement;
                board[r1][c1] = null;
                setMessage(`Moved ${elementBadge(movingElement)} to empty space.`);
                return { type: 'swap' };
            }

            let outcomeMessage = "";

            const dominates = (A, B) => {
                if (A === 'F' && B === 'W') return true; // Fire > Water
                if (A === 'W' && B === 'D') return true; // Water > Wind
                if (A === 'D' && B === 'E') return true; // Wind > Earth
                if (A === 'E' && B === 'F') return true; // Earth > Fire
                return false;
            };

            if (dominates(movingElement, targetElement)) {
                destroyedElements.push(targetElement);
                board[r1][c1] = null;
                board[r2][c2] = movingElement;
                outcomeMessage = `${elementBadge(movingElement)} consumed ${elementBadge(targetElement)}! ${elementBadge(targetElement)} is destroyed.`;
                setMessage(outcomeMessage);
                return { type: 'consume', winner: movingElement, fromR: r1, fromC: c1, targetR: r2, targetC: c2 };
            } else if (dominates(targetElement, movingElement)) {
                destroyedElements.push(movingElement);
                board[r1][c1] = null;
                outcomeMessage = `${elementBadge(movingElement)} was consumed by ${elementBadge(targetElement)}! ${elementBadge(movingElement)} is destroyed.`;
                setMessage(outcomeMessage);
                return { type: 'consume', winner: targetElement, fromR: r2, fromC: c2, targetR: r2, targetC: c2 };
            } else {
                board[r1][c1] = targetElement;
                board[r2][c2] = movingElement;
                outcomeMessage = `Swapped ${elementBadge(movingElement)} with ${elementBadge(targetElement)}.`;
                setMessage(outcomeMessage);
                return { type: 'swap' };
            }
        }

        function checkLines(triggerEffects = true) {
            const { rows, cols, activeElements, minLineLength } = getLevelConfig(currentLevel);
            let newlyCompletedLines = [];

            completedRows = new Array(rows).fill(false);
            completedCols = new Array(cols).fill(false);

            // Check Rows
            for (let r = 0; r < rows; r++) {
                if (cols < minLineLength) continue;
                for (let c = 0; c <= cols - minLineLength; c++) {
                    if (board[r][c] && board[r][c] !== null) {
                        let allSame = true;
                        const elementToCheck = board[r][c];
                        const lineCells = [{ r, c }];
                        for (let k = 1; k < minLineLength; k++) {
                            if (board[r][c + k] !== elementToCheck) {
                                allSame = false;
                                break;
                            }
                            lineCells.push({ r, c: c + k });
                        }
                        if (allSame) {
                            const elementInLine = elementToCheck;
                            completedRows[r] = true;
                            if (activeElements.includes(elementInLine)) {
                                alignedElementTypes[elementInLine] = true;
                            }
                            const lineKey = `R-${r}-${c}-${elementInLine}`;
                            if (!completedLineKeys.has(lineKey)) {
                                completedLineKeys.add(lineKey);
                                newlyCompletedLines.push({ el: elementInLine, cells: lineCells, isRow: true, label: `Row ${r + 1}` });
                            }
                        }
                    }
                }
            }

            // Check Columns
            for (let c = 0; c < cols; c++) {
                if (rows < minLineLength) continue;
                for (let r = 0; r <= rows - minLineLength; r++) {
                    if (board[r][c] && board[r][c] !== null) {
                        let allSame = true;
                        const elementToCheck = board[r][c];
                        const lineCells = [{ r, c }];
                        for (let k = 1; k < minLineLength; k++) {
                            if (board[r + k][c] !== elementToCheck) {
                                allSame = false;
                                break;
                            }
                            lineCells.push({ r: r + k, c });
                        }
                        if (allSame) {
                            const elementInLine = elementToCheck;
                            completedCols[c] = true;
                            if (activeElements.includes(elementInLine)) {
                                alignedElementTypes[elementInLine] = true;
                            }
                            const lineKey = `C-${c}-${r}-${elementInLine}`;
                            if (!completedLineKeys.has(lineKey)) {
                                completedLineKeys.add(lineKey);
                                newlyCompletedLines.push({ el: elementInLine, cells: lineCells, isRow: false, label: `Column ${c + 1}` });
                            }
                        }
                    }
                }
            }

            // Only update the glow classes on the cells that already exist.
            // (Rebuilding the whole board here used to erase the swap/consume animations.)
            refreshLineHighlights();

            if (!triggerEffects) return;

            // Play Left-to-Right Elemental Sweep Animations & Audio for newly formed lines
            if (newlyCompletedLines.length > 0) {
                newlyCompletedLines.forEach((line, i) => {
                    setTimeout(() => {
                        triggerLineSweepAnimation(line.el, line.cells, line.isRow);
                    }, i * 250);
                });
                const first = newlyCompletedLines[0];
                setMessage(`${first.label} completed with ${elementBadge(first.el)}!`);
            }

            // Check Level Win Condition
            const allActiveElementTypesAligned = activeElements.every(type => alignedElementTypes[type] === true);

            if (allActiveElementTypesAligned) {
                isTransitioning = true;
                updateUndoButtonState();
                const finalLevel = 21;

                if (currentLevel >= finalLevel) {
                    setMessage(`PHENOMENAL! You have completed all 21 levels! You are the Elemental Master! Restarting at Level 1...`);
                    transitionTimer = setTimeout(() => {
                        currentLevel = 1;
                        initializeBoard();
                    }, 4200);
                    return;
                }

                const wonLevel = currentLevel;
                currentLevel++;
                setMessage(`CONGRATULATIONS! You won Level ${wonLevel}! Preparing Level ${currentLevel}...`);

                window.elementToPlaceAfterRevivalChoice = null;
                window.awaitingRevivalPlacement = false;
                window.awaitingRevivalChoice = false;
                const oldChoiceContainer = document.getElementById('revival-choice-container');
                if (oldChoiceContainer) oldChoiceContainer.remove();

                transitionTimer = setTimeout(() => {
                    initializeBoard();
                }, 3200);
                return;
            }

            // Prompt for revival only when a NEW line was formed and level is not won yet
            if (newlyCompletedLines.length > 0) {
                revivalTimer = setTimeout(() => handleLineCompletion(), 550);
            }
        }

        // Adds/removes the 'completed-line-cell' glow on existing cells without rebuilding the board
        function refreshLineHighlights() {
            gameBoardDiv.querySelectorAll('.cell').forEach(cell => {
                const r = parseInt(cell.dataset.row);
                const c = parseInt(cell.dataset.col);
                cell.classList.toggle('completed-line-cell', !!(completedRows[r] || completedCols[c]));
            });
        }

        function checkLoss() {
            if (isTransitioning) return;
            const { lossLimit } = getLevelConfig(currentLevel);

            if (destroyedElements.length >= lossLimit) {
                isTransitioning = true;
                updateUndoButtonState();
                setMessage(`GAME OVER! You destroyed ${destroyedElements.length} elements (limit: ${lossLimit}). Restarting Level ${currentLevel}...`);
                transitionTimer = setTimeout(() => {
                    initializeBoard();
                }, 3000);
            }
        }

        /* ============================================================================
           7. REVIVAL FLOW & UNDO / RESET
           ============================================================================ */
        function handleLineCompletion() {
            if (isTransitioning) return;
            const { rows, cols } = getLevelConfig(currentLevel);
            let emptyCellsExist = false;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (board[r][c] === null) {
                        emptyCellsExist = true;
                        break;
                    }
                }
                if (emptyCellsExist) break;
            }

            if (!emptyCellsExist) {
                setMessage("Line completed! No empty cells on the board to place a revived element. Continue playing!");
                window.awaitingRevivalChoice = false;
                window.awaitingRevivalPlacement = false;
                updateUndoButtonState();
                return;
            }

            if (!window.awaitingRevivalChoice && !window.awaitingRevivalPlacement) {
                promptForRevivalChoice();
            }
        }

        function promptForRevivalChoice() {
            messageDisplay.innerHTML = "";

            const choiceContainer = document.createElement('div');
            choiceContainer.id = 'revival-choice-container';
            choiceContainer.classList.add('revival-choice-container');

            const choiceIntroMessage = document.createElement('p');
            choiceIntroMessage.innerHTML = `A line was completed! Choose any element type to revive:`;
            choiceContainer.appendChild(choiceIntroMessage);

            allElementTypes.forEach(type => {
                const choiceButton = document.createElement('div');
                choiceButton.classList.add('cell', 'revival-choice', type);
                choiceButton.innerHTML = `<div class="cell-visual">${elementSVGs[type]}</div>`;
                choiceButton.dataset.element = type;
                choiceButton.title = `Click to revive ${elementNames[type]}`;

                choiceButton.addEventListener('click', handleRevivalChoiceClick);
                choiceContainer.appendChild(choiceButton);
            });

            messageDisplay.appendChild(choiceContainer);
            window.awaitingRevivalChoice = true;
            updateUndoButtonState();
        }

        function handleRevivalChoiceClick(event) {
            const chosenButton = event.target.closest('.revival-choice');
            if (!chosenButton) return;

            const chosenElementSymbol = chosenButton.dataset.element;

            window.elementToPlaceAfterRevivalChoice = chosenElementSymbol;
            window.awaitingRevivalPlacement = true;
            window.awaitingRevivalChoice = false;

            const choiceContainer = document.getElementById('revival-choice-container');
            if (choiceContainer) {
                choiceContainer.remove();
            }

            setMessage(`You chose to revive ${elementBadge(chosenElementSymbol)}. Now click an EMPTY cell on the board to place it.`);
            updateUndoButtonState();
        }

        function placeRevivedElement(r, c) {
            if (board[r][c] === null) {
                saveBoardState();
                const revived = window.elementToPlaceAfterRevivalChoice;
                board[r][c] = revived;
                setMessage(`Revived ${elementBadge(revived)} at (${r + 1}, ${c + 1}). Continue playing!`);
                renderBoard();
                triggerSwapAnimation(r, c, r, c);

                window.elementToPlaceAfterRevivalChoice = null;
                window.awaitingRevivalPlacement = false;
                window.awaitingRevivalChoice = false;

                checkLines(true);
                checkLoss();
                updateUndoButtonState();
            } else {
                setMessage("That spot is not empty. Click an EMPTY cell to place the revived element.");
            }
        }

        function setMessage(msg) {
            messageDisplay.innerHTML = msg;
        }

        // Save full state (board, destroyedElements, alignedElementTypes, completedLineKeys)
        function saveBoardState() {
            moveHistory.push({
                board: board.map(row => [...row]),
                destroyedElements: [...destroyedElements],
                alignedElementTypes: { ...alignedElementTypes },
                completedLineKeys: new Set(completedLineKeys)
            });
            if (moveHistory.length > 10) {
                moveHistory.shift();
            }
            updateUndoButtonState();
        }

        function undoMove() {
            if (isTransitioning) return;
            if (window.awaitingRevivalChoice || window.awaitingRevivalPlacement) {
                setMessage("Cannot undo during revival choice/placement. Complete the revival first.");
                return;
            }
            if (moveHistory.length > 0) {
                const prevState = moveHistory.pop();
                board = prevState.board;
                destroyedElements = prevState.destroyedElements;
                alignedElementTypes = prevState.alignedElementTypes;
                completedLineKeys = prevState.completedLineKeys;

                if (selectedCell) {
                    selectedCell.classList.remove('selected');
                    selectedCell = null;
                    selectedCoords = { row: -1, col: -1 };
                }

                updateStatusDisplays();
                renderBoard();     // checkLines no longer redraws, so redraw the restored board here
                checkLines(false); // Recompute visual highlights without re-triggering revival
                setMessage("Last move undone.");
            } else {
                setMessage("No moves to undo.");
            }
            updateUndoButtonState();
        }

        function updateUndoButtonState() {
            if (undoButton) {
                undoButton.disabled = moveHistory.length === 0 || window.awaitingRevivalChoice || window.awaitingRevivalPlacement || isTransitioning;
            }
        }

        function resetGame() {
            initializeBoard();
            setMessage(`Level ${currentLevel} has been restarted.`);
            updateUndoButtonState();
        }

        // Populate Rules Dominance List with lifelike SVGs
        function populateRulesIcons() {
            const list = document.getElementById('rules-dominance-list');
            list.innerHTML = `
                <li>${elementBadge('F')} dominates ${elementBadge('W')}</li>
                <li>${elementBadge('W')} dominates ${elementBadge('D')}</li>
                <li>${elementBadge('D')} dominates ${elementBadge('E')}</li>
                <li>${elementBadge('E')} dominates ${elementBadge('F')}</li>
            `;
        }

        /* ============================================================================
           8. EVENT LISTENERS
           ============================================================================ */
        document.addEventListener('DOMContentLoaded', () => {
            populateRulesIcons();
            initializeBoard();
            updateUndoButtonState();
        });

        resetButton.addEventListener('click', resetGame);
        if (undoButton) {
            undoButton.addEventListener('click', undoMove);
        }
        soundToggleBtn.addEventListener('click', () => {
            const muted = audioEngine.toggleMute();
            soundToggleBtn.classList.toggle('muted', muted);
            soundToggleBtn.textContent = muted ? 'Sound: OFF' : 'Sound: ON';
        });
        