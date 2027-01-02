// SPDX-License-Identifier: BSD-3-Clause
import React from 'react';

export const nesDockView = (dockMode, session, runtime) => {
    if (!session || session.runtime !== runtime) return null;
    if (dockMode === 'controller') return 'controller';
    if (session.kind !== 'c64' && session.engine !== 'jsnes' &&
        (dockMode === 'right' || dockMode === 'solo')) return 'debugger';
    return 'hidden';
};

export default function NesDock({view, kind, engine, fullScreenStyle, onExitFullScreen}) {
    const c64 = kind === 'c64';
    const title = c64 ? 'CrispC64' : 'CrispNES';
    const playerUrl = c64 ? './static/crispc64/web/player.html' :
        './static/crispnes/web/player.html?embedded' + (engine === 'jsnes' ? '&engine=jsnes' : '');
    const frame = React.useRef(null);
    const showDock = () => {
        const root = frame.current?.contentDocument?.documentElement;
        if (root) root.dataset.crispnesView = view;
    };

    React.useLayoutEffect(showDock, [view]);
    React.useLayoutEffect(() => {
        const player = frame.current;
        return () => {
            const document = player.contentDocument;
            if (!document) return;
            const EventClass = player.contentWindow?.Event;
            if (EventClass) document.dispatchEvent(new EventClass(c64 ? 'crispc64-stop' : 'crispnes-stop'));
        };
    }, [c64]);

    return (
        <div data-bw-stage-dock={view === 'debugger' ? 'right' : 'controller'}
            data-nes-view={view} hidden={view === 'hidden'}
            style={view === 'hidden' ? {display: 'none'} : {
                position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', ...fullScreenStyle
            }}>
            {fullScreenStyle && <button type="button" onClick={onExitFullScreen}
                style={{alignSelf: 'flex-end', margin: 4}}>Exit full screen</button>}
            <iframe ref={frame} onLoad={showDock} src={playerUrl} title={title} allowFullScreen
                data-testid={c64 ? 'bw-c64-player' : 'bw-nes-player'} style={{display: 'block', width: '100%', flex: 1, minHeight: 0, border: 0}} />
        </div>
    );
}
