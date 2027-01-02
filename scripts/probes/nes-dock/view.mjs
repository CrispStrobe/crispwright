// SPDX-License-Identifier: BSD-3-Clause
import NesDock, {nesDockView} from './nes-dock.mjs';
import {subscribeProjectStop} from './project-stop.mjs';

const runtime = new EventTarget();
runtime.on = runtime.addEventListener;
runtime.removeListener = runtime.removeEventListener;
let session;
let id = 0;
let dock = 'right';
const render = () => {
    const view = nesDockView(dock, session, runtime);
    ReactDOM.render(view && React.createElement(NesDock, {key: session.id, view}), document.getElementById('mount'));
};
subscribeProjectStop(runtime, () => {
    session = null;
    render();
});
window.probe = {
    start() {
        session = {runtime, id: ++id};
        dock = 'controller';
        render();
    },
    stop() {
        runtime.dispatchEvent(new Event('PROJECT_STOP_ALL'));
    },
    show(view) {
        dock = view;
        render();
    }
};
