// SPDX-License-Identifier: BSD-3-Clause
(() => {
    const byId = id => document.getElementById(id);
    const decode = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
    const canvas = document.querySelector('canvas');
    const context = canvas.getContext('2d');
    const start = byId('start');
    const stop = byId('stop');
    const sound = byId('sound');
    const held = new Map();
    const voices = new Set();
    let worker, url, audio, image, key, saved;
    let enabled = true;
    let inFlight = false;
    let ready = false;
    let paused = false;
    let nextAudio = 0;
    let request;

    function display ({width, height, pixels}) {
        if (!pixels) return;
        if (!image || width !== image.width || height !== image.height) {
            canvas.width = width;
            canvas.height = height;
            image = context.createImageData(width, height);
        }
        for (let i = 0; i < pixels.length; i++) {
            const color = pixels[i];
            image.data[4 * i] = color >>> 16 & 255;
            image.data[4 * i + 1] = color >>> 8 & 255;
            image.data[4 * i + 2] = color & 255;
            image.data[4 * i + 3] = 255;
        }
        context.putImageData(image, 0, 0);
    }

    function unlock () {
        if (!enabled) return;
        const unavailable = () => { byId('warning').textContent = 'Sound unavailable'; };
        try {
            audio ??= new AudioContext();
            audio.resume().catch(unavailable);
        } catch { unavailable(); }
    }

    function silence () {
        for (const source of voices) source.stop();
        voices.clear();
        nextAudio = 0;
    }

    function play (samples) {
        if (!enabled || !samples.length || audio?.state !== 'running') return;
        const buffer = audio.createBuffer(1, samples.length, 44100);
        const channel = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) channel[i] = samples[i] / 32768;
        const source = audio.createBufferSource();
        source.buffer = buffer;
        source.connect(audio.destination);
        source.onended = () => voices.delete(source);
        voices.add(source);
        nextAudio = Math.max(audio.currentTime, nextAudio);
        source.start(nextAudio);
        nextAudio += buffer.duration;
    }

    // One tick in flight. A slow game cannot fill the worker's queue with frames.
    function schedule () {
        if (paused || !ready || inFlight) return;
        request = requestAnimationFrame(() => {
            const blocks = enabled && audio?.state === 'running' ?
                Math.max(0, Math.min(5, Math.ceil((audio.currentTime + 0.05 - nextAudio) * 100))) : 0;
            inFlight = true;
            worker.postMessage({type: 'tick', blocks});
        });
    }

    function press (source, detail) {
        if (!ready || paused || held.has(source)) return;
        held.set(source, detail);
        detail.element?.classList.add('active');
        worker.postMessage({type: 'input', source, down: true, code: detail.code, button: detail.button});
    }

    function release (source) {
        const detail = held.get(source);
        if (!detail) return;
        held.delete(source);
        if (detail.element && !Array.from(held.values()).some(item => item.element === detail.element)) {
            detail.element.classList.remove('active');
        }
        worker.postMessage({type: 'input', source, down: false, code: detail.code, button: detail.button});
    }

    const releaseAll = () => { for (const source of held.keys()) release(source); };
    window.addEventListener('keydown', event => {
        if (!ready || event.metaKey || event.altKey || event.ctrlKey || event.key === 'Tab') return;
        if (event.target instanceof HTMLButtonElement && ['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        if (!event.repeat) press(event.code, {code: event.keyCode});
    });
    window.addEventListener('keyup', event => release(event.code));
    window.addEventListener('blur', releaseAll);
    for (const element of document.querySelectorAll('[data-button]')) {
        const button = Number(element.dataset.button);
        element.onpointerdown = event => {
            event.preventDefault();
            element.setPointerCapture(event.pointerId);
            press(event.pointerId, {button, element});
        };
        element.onpointerup = element.onpointercancel = element.onlostpointercapture = event => release(event.pointerId);
        element.onclick = event => {
            if (event.detail === 0) {
                press('click', {button, element});
                release('click');
            }
        };
        element.oncontextmenu = event => event.preventDefault();
    }

    function finish (message) {
        ready = false;
        releaseAll();
        cancelAnimationFrame(request);
        worker?.terminate();
        worker = null;
        if (url) URL.revokeObjectURL(url);
        url = null;
        silence();
        start.textContent = 'Start';
        stop.disabled = true;
        byId('status').textContent = message;
    }

    function storageWarning () {
        byId('warning').textContent = 'Storage unavailable. Saves last until this page closes.';
    }

    function launch () {
        finish('Loading…');
        start.textContent = 'Restart';
        stop.disabled = false;
        canvas.focus({preventScroll: true});
        url = URL.createObjectURL(new Blob([decode(byId('worker').textContent)], {type: 'text/javascript'}));
        try {
            worker = new Worker(url);
        } catch {
            finish('Could not start the game worker');
            return;
        }
        const current = worker;
        current.onerror = () => { if (worker === current) finish('Could not run the game'); };
        current.onmessage = ({data}) => {
            if (worker !== current) return;
            switch (data.type) {
            case 'loaded':
                key = 'arcade:' + data.id;
                try {
                    const value = !saved && localStorage.getItem(key);
                    if (value) saved = decode(value);
                } catch { storageWarning(); }
                current.postMessage({type: 'begin', bytes: saved});
                inFlight = true;
                ready = true;
                paused = false;
                byId('status').textContent = '';
                if (document.hidden) visibility();
                break;
            case 'save':
                saved = data.bytes;
                try { localStorage.setItem(key, btoa(String.fromCharCode(...saved))); } catch { storageWarning(); }
                break;
            case 'frame':
                inFlight = false;
                display(data);
                if (!paused) play(data.samples);
                schedule();
                break;
            case 'reset':
                launch();
                break;
            case 'error':
                finish('Game stopped. ' + data.message);
                break;
            }
        };
        const wasm = decode(byId('wasm').textContent);
        current.postMessage({type: 'load', wasm}, [wasm.buffer]);
    }

    function visibility () {
        if (!ready || paused === document.hidden) return;
        paused = document.hidden;
        releaseAll();
        worker.postMessage({type: 'pause', paused});
        if (paused) {
            silence();
            cancelAnimationFrame(request);
        } else schedule();
    }

    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', () => finish('Stopped'));
    start.onclick = () => { unlock(); launch(); };
    stop.onclick = () => { finish('Stopped'); audio?.close(); audio = null; };
    sound.onclick = () => {
        enabled = !enabled;
        sound.setAttribute('aria-pressed', String(enabled));
        sound.textContent = enabled ? 'Sound on' : 'Sound off';
        if (enabled) unlock();
        else silence();
        canvas.focus({preventScroll: true});
    };
})();
