// SPDX-License-Identifier: BSD-3-Clause
// The Assets Manager: optional packs on this device, favourites, and the
// download queue. settings-menu.jsx loads it on the first bw-open-asset-manager.
import PropTypes from 'prop-types';
import React from 'react';
import {connect} from 'react-redux';

import {ASSET_PACK_CHANGED, assetDownloads, assetPack, favouritePacks, offeredPacks, removeAssetPack, setFavouritePack}
    from '../../lib/asset-packs/asset-catalog.js';
import {makeT} from '../../lib/bw-i18n.js';
import {remoteToolchainsAllowed} from '../../lib/distribution-policy.js';
import styles from './asset-manager.css';

const T = {
    en: {
        title: 'Assets Manager', close: 'Close',
        downloads: 'Downloads', noDownloads: 'Nothing is queued.', pauseAll: 'Pause all', resumeAll: 'Resume all',
        queued: 'Queued', downloading: 'Downloading, {percent} %', paused: 'Paused at {percent} %',
        stopped: 'Stopped', failed: 'Failed: {error}',
        pause: 'Pause', resume: 'Resume', start: 'Start again', stop: 'Stop', dequeue: 'Remove from queue',
        up: 'Move up', down: 'Move down', named: '{action}: {name}',
        packs: 'Packs', all: 'All', favourites: 'Favourites', installed: 'On this device',
        favourite: 'Favourite: {name}',
        checking: 'Checking…', missing: 'Not on this device', partial: 'Partly downloaded',
        ready: 'On this device, {size}', stale: 'Another version is on this device', damaged: 'Damaged; download it again',
        size: '{download} to download, {bytes} on the device', download: 'Download', update: 'Update', repair: 'Repair',
        remove: 'Remove from device', removeFailed: 'Not removed: {error}',
        license: 'Licence: {license}', source: 'Source', restricted: 'This store version does not download compilers.',
        noFavourites: 'Mark a pack with the star to list it here.', noInstalled: 'No packs are on this device.'
    },
    de: {
        title: 'Paketverwaltung', close: 'Schließen',
        downloads: 'Downloads', noDownloads: 'Die Warteschlange ist leer.', pauseAll: 'Alle anhalten', resumeAll: 'Alle fortsetzen',
        queued: 'In der Warteschlange', downloading: 'Wird geladen, {percent} %', paused: 'Angehalten bei {percent} %',
        stopped: 'Gestoppt', failed: 'Fehlgeschlagen: {error}',
        pause: 'Anhalten', resume: 'Fortsetzen', start: 'Neu starten', stop: 'Stoppen', dequeue: 'Aus der Warteschlange entfernen',
        up: 'Nach oben', down: 'Nach unten', named: '{action}: {name}',
        packs: 'Pakete', all: 'Alle', favourites: 'Favoriten', installed: 'Auf diesem Gerät',
        favourite: 'Favorit: {name}',
        checking: 'Wird geprüft…', missing: 'Nicht auf diesem Gerät', partial: 'Teilweise geladen',
        ready: 'Auf diesem Gerät, {size}', stale: 'Eine andere Version ist auf diesem Gerät', damaged: 'Beschädigt; bitte neu laden',
        size: '{download} Download, {bytes} auf dem Gerät', download: 'Laden', update: 'Aktualisieren', repair: 'Reparieren',
        remove: 'Vom Gerät entfernen', removeFailed: 'Nicht entfernt: {error}',
        license: 'Lizenz: {license}', source: 'Quelle', restricted: 'Diese Store-Version lädt keine Compiler.',
        noFavourites: 'Markiere ein Paket mit dem Stern, damit es hier erscheint.', noInstalled: 'Auf diesem Gerät sind keine Pakete.'
    }
};
const translate = makeT(T);
const FILTERS = ['all', 'favourites', 'installed'];

class AssetManager extends React.Component {
    constructor (props) {
        super(props);
        this.state = {open: Boolean(props.initiallyOpen), items: assetDownloads().items(), packs: {}, errors: {},
            favourites: favouritePacks(), filter: 'all'};
        this.dialog = React.createRef();
        this.t = (key, vars) => translate(this.props.locale, key, vars);
        this.size = bytes => `${(bytes / 1e6).toLocaleString(this.props.locale, {maximumFractionDigits: bytes < 1e7 ? 1 : 0})} MB`;
    }
    componentDidMount () {
        window.addEventListener('bw-open-asset-manager', this.handleOpen);
        window.addEventListener(ASSET_PACK_CHANGED, this.handlePackChanged);
        this.unsubscribe = assetDownloads().subscribe(items => this.setState({items}));
        if (this.state.open) this.handleOpen();
    }
    componentWillUnmount () {
        this.unmounted = true;
        window.removeEventListener('bw-open-asset-manager', this.handleOpen);
        window.removeEventListener(ASSET_PACK_CHANGED, this.handlePackChanged);
        this.unsubscribe();
    }
    handleOpen = () => {
        this.opener ||= document.activeElement;
        this.setState({open: true, items: assetDownloads().items(), favourites: favouritePacks()},
            () => this.dialog.current?.focus());
        // One at a time: checking a large pack reads every byte of it.
        offeredPacks().reduce((before, {id}) => before.then(() => this.inspect(id)), Promise.resolve());
    };
    handleClose = () => {
        // Downloads continue; closing a window is not a decision about them.
        this.setState({open: false});
        this.opener?.focus?.();
        this.opener = null;
    };
    handleKeyDown = event => {
        event.stopPropagation(); // not a shortcut for the editor behind
        if (event.key === 'Escape') this.handleClose();
        if (event.key !== 'Tab') return;
        const stops = [...this.dialog.current.querySelectorAll('button:not(:disabled), a[href]')];
        const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
        if (document.activeElement === edge || (event.shiftKey && document.activeElement === this.dialog.current)) {
            event.preventDefault();
            (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
        }
    };
    handlePackChanged = event => { if (this.state.open) this.inspect(event.detail.id); };
    async inspect (id) {
        const found = await assetPack(id).inspect().catch(() => ({installed: true, complete: false}));
        if (!this.unmounted) this.setState(({packs}) => ({packs: {...packs, [id]: found}}));
    }
    async removePack (id) {
        this.setState(({errors}) => ({errors: {...errors, [id]: null}}));
        try {
            await removeAssetPack(id);
        } catch (error) {
            this.setState(({errors}) => ({errors: {...errors, [id]: this.t('removeFailed', {error: error.message})}}));
            this.inspect(id);
        }
    }
    // Moving a row can drop focus; keep it on the row for repeated key presses.
    move (id, by) {
        assetDownloads().move(id, by);
        this.setState({}, () => {
            const [same, other] = (by < 0 ? ['up', 'down'] : ['down', 'up'])
                .map(way => this.dialog.current?.querySelector(`[data-testid="bw-asset-${way}-${id}"]`));
            (same?.disabled ? other : same)?.focus();
        });
    }
    renderAction (testId, key, name, onClick, {disabled = false, icon = null} = {}) {
        const text = this.t(key);
        return (
            <button type="button" className={icon ? styles.icon : styles.button} data-testid={testId} disabled={disabled}
                aria-label={this.t('named', {action: text, name})} title={text} onClick={onClick}>{icon || text}</button>
        );
    }
    renderDownload (item, index) {
        const {id, status, done, total, error} = item;
        const {name} = assetPack(id);
        const queue = assetDownloads();
        const percent = total ? Math.floor(done / total * 100) : 0;
        const action = (what, key, onClick, options) => this.renderAction(`bw-asset-${what}-${id}`, key, name, onClick, options);
        return (
            <li key={id} className={styles.row} data-testid={`bw-asset-download-${id}`} data-status={status}>
                <div className={styles.main}>
                    <strong>{name}</strong>
                    <span className={status === 'failed' ? styles.error : styles.note}>{this.t(status, {percent, error})}</span>
                    <progress className={styles.progress} aria-label={name} max="100" value={percent} />
                </div>
                <div className={styles.actions}>
                    {status === 'queued' || status === 'downloading' ? action('pause', 'pause', () => queue.pause(id)) :
                        action('resume', status === 'stopped' ? 'start' : 'resume', () => queue.resume(id))}
                    {action('stop', 'stop', () => queue.stop(id), {disabled: status === 'stopped'})}
                    {action('up', 'up', () => this.move(id, -1), {disabled: index === 0, icon: '↑'})}
                    {action('down', 'down', () => this.move(id, 1), {disabled: index === this.state.items.length - 1, icon: '↓'})}
                    {action('dequeue', 'dequeue', () => queue.remove(id), {icon: '✕'})}
                </div>
            </li>
        );
    }
    renderPack (pack) {
        const {id, name, version, about, license, licenseUrl, sourceUrl, downloadBytes, bytes} = pack;
        const found = this.state.packs[id];
        const favourite = this.state.favourites.includes(id);
        const listed = this.state.items.some(item => item.id === id);
        const error = this.state.errors[id];
        const state = !found ? 'checking' : found.complete ? 'ready' : found.stale ? 'stale' : !found.installed ? 'missing' :
            found.missing?.length && !found.invalid?.length ? 'partial' : 'damaged';
        return (
            <li key={id} className={styles.row} data-testid={`bw-asset-pack-${id}`} data-state={state}>
                <button type="button" className={styles.star} aria-pressed={favourite} aria-label={this.t('favourite', {name})}
                    data-testid={`bw-asset-favourite-${id}`}
                    onClick={() => this.setState({favourites: setFavouritePack(id, !favourite)})}>{favourite ? '★' : '☆'}</button>
                <div className={styles.main}>
                    <span><strong>{name}</strong>{` ${version}`}</span>
                    <span>{about[/^de/i.test(this.props.locale) ? 'de' : 'en']}</span>
                    <span className={styles.note}>
                        {this.t(state, {size: this.size(found?.bytes || bytes)})}
                        {state === 'ready' ? null : ` · ${this.t('size', {download: this.size(downloadBytes), bytes: this.size(bytes)})}`}
                    </span>
                    <span className={styles.note}>
                        <a href={licenseUrl} target="_blank" rel="noopener noreferrer">{this.t('license', {license})}</a>
                        {' · '}
                        <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{this.t('source')}</a>
                    </span>
                    {error ? <span className={styles.error} role="alert">{error}</span> : null}
                </div>
                <div className={styles.actions}>
                    {found && !found.complete && !listed && remoteToolchainsAllowed() ? this.renderAction(`bw-asset-add-${id}`,
                        {stale: 'update', damaged: 'repair'}[state] || 'download', name, () => assetDownloads().add(id)) : null}
                    {found?.installed ? this.renderAction(`bw-asset-remove-${id}`, 'remove', name, () => this.removePack(id)) : null}
                </div>
            </li>
        );
    }
    render () {
        const {open, items, packs, favourites, filter} = this.state;
        if (!open) return null;
        const queue = assetDownloads();
        const shown = offeredPacks().filter(({id}) => filter === 'all' ||
            (filter === 'favourites' ? favourites.includes(id) : packs[id]?.installed));
        // Favourites first; otherwise the catalogue's order.
        shown.sort((a, b) => favourites.includes(b.id) - favourites.includes(a.id));
        return (
            <div className={styles.backdrop} onClick={this.handleClose}>
                <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="bw-asset-manager-title" tabIndex={-1}
                    ref={this.dialog} data-testid="bw-asset-manager" onKeyDown={this.handleKeyDown}
                    onClick={event => event.stopPropagation()}>
                    <div className={styles.header}>
                        <h2 id="bw-asset-manager-title">{this.t('title')}</h2>
                        <button type="button" className={styles.close} data-testid="bw-asset-manager-close"
                            aria-label={this.t('close')} onClick={this.handleClose}>{'×'}</button>
                    </div>
                    <div className={styles.body}>
                        {remoteToolchainsAllowed() ? <section data-testid="bw-asset-downloads">
                            <div className={styles.heading}>
                                <h3>{this.t('downloads')}</h3>
                                <button type="button" className={styles.button} data-testid="bw-asset-pause-all"
                                    disabled={!items.some(({status}) => status === 'queued' || status === 'downloading')}
                                    onClick={() => queue.pauseAll()}>{this.t('pauseAll')}</button>
                                <button type="button" className={styles.button} data-testid="bw-asset-resume-all"
                                    disabled={!items.some(({status}) => status === 'paused' || status === 'failed')}
                                    onClick={() => queue.resumeAll()}>{this.t('resumeAll')}</button>
                            </div>
                            {items.length ? <ul className={styles.list}>{items.map((item, index) => this.renderDownload(item, index))}</ul> :
                                <p className={styles.note}>{this.t('noDownloads')}</p>}
                        </section> : <p>{this.t('restricted')}</p>}
                        <section>
                            <div className={styles.heading}>
                                <h3>{this.t('packs')}</h3>
                                {FILTERS.map(name => (
                                    <button key={name} type="button" className={styles.button} aria-pressed={filter === name}
                                        data-testid={`bw-asset-filter-${name}`}
                                        onClick={() => this.setState({filter: name})}>{this.t(name)}</button>
                                ))}
                            </div>
                            {shown.length ? <ul className={styles.list}>{shown.map(pack => this.renderPack(pack))}</ul> :
                                <p className={styles.note}>{this.t(filter === 'favourites' ? 'noFavourites' : 'noInstalled')}</p>}
                        </section>
                    </div>
                </div>
            </div>
        );
    }
}

AssetManager.propTypes = {
    initiallyOpen: PropTypes.bool,
    locale: PropTypes.string
};

export default connect(state => ({locale: (state.locales && state.locales.locale) || 'en'}))(AssetManager);
