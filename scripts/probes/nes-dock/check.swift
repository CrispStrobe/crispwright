// SPDX-License-Identifier: BSD-3-Clause
import AppKit
import WebKit

func fail(_ reason: String) -> Never {
    fputs("\(reason)\n", stderr)
    exit(1)
}

final class Check: NSObject, WKNavigationDelegate {
    func webView(_ view: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        fail(error.localizedDescription)
    }

    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        view.callAsyncJavaScript(#"""
        const until = async (check, name) => {
            for (let i = 0; i < 140; i++) {
                if (check()) return
                await new Promise(resolve => setTimeout(resolve, 50))
            }
            throw Error(name)
        }
        const iframe = () => document.querySelector('[data-testid="bw-nes-player"]')
        const get = id => iframe()?.contentDocument?.getElementById(id)
        const pc = () => /^PC \$([0-9A-F]{4})/.exec(get('registers').textContent)?.[1]
        const rgba = () => get('screen').getContext('2d').getImageData(0, 0, 256, 240).data
        const video = () => rgba().some((value, i) => i % 4 !== 3 && value)
        await until(() => window.probe, 'host did not start')
        probe.start()
        const frame = iframe()
        await until(() => get('reset') && !get('reset').disabled, 'cartridge did not boot')
        const child = frame.contentWindow
        // Background WebKit views throttle animation frames. Use a timer for
        // the production emulator callback while leaving the emulator intact.
        child.requestAnimationFrame = fn => child.setTimeout(() => fn(child.performance.now()), 16)
        child.cancelAnimationFrame = child.clearTimeout
        if (!get('debug').hidden) throw Error('debugger visible in Controller')
        if (get('pause').textContent === 'Pause') get('pause').click()
        let disposed = false
        frame.contentDocument.addEventListener('crispnes-stop', () => { disposed = true })
        probe.show('right')
        await until(() => !get('debug').hidden, 'Debugger dock did not open')
        if (iframe() !== frame || get('screen').parentElement.getBoundingClientRect().height) {
            throw Error('debug view replaced the machine or displayed video')
        }
        const before = pc()
        get('step').click()
        const breakpoint = pc()
        if (!breakpoint || breakpoint === before) throw Error('CPU did not step')
        get('breakpoint').value = breakpoint
        get('breakpoint-form').requestSubmit()
        get('pause').click()
        await until(() => get('debug-status').textContent === 'Breakpoint at $' + breakpoint, 'breakpoint did not hit')
        probe.show('controller')
        await until(() => get('debug').hidden, 'Controller still shows the debugger')
        if (iframe() !== frame || get('pause').textContent !== 'Resume') throw Error('paused session was lost')
        get('pause').click()
        await until(video, 'video did not continue from the breakpoint')
        get('screen').dispatchEvent(new child.KeyboardEvent('keydown', {code: 'ArrowRight'}))
        await new Promise(resolve => setTimeout(resolve, 300))
        get('pause').click()
        probe.show('right')
        await until(() => !get('debug').hidden, 'could not reopen Debugger')
        if (iframe() !== frame || get('breakpoint').value !== breakpoint) throw Error('returning to Debugger lost its breakpoint')
        // The original demo copies the latched joypad into zero page $05.
        get('address').value = '0005'
        get('address').dispatchEvent(new child.Event('input'))
        if (!get('memory').textContent.startsWith('$0005  01 ')) throw Error('continued cartridge did not read Right')
        probe.stop()
        if (!disposed || iframe()) throw Error('Stop did not dispose of the guest')
        probe.start()
        await until(() => get('reset') && !get('reset').disabled, 'restart did not boot')
        if (iframe() === frame || get('breakpoint').value) throw Error('restart reused the retired emulator')
        probe.stop()
        return 'Controller boot, shared Debugger, breakpoint, continued input, Stop and fresh launch'
        """#, arguments: [:], in: nil, in: .page) { result in
            switch result {
            case .success(let value): print("PASS:", value); exit(0)
            case .failure(let error): fail(String(describing: error))
            }
        }
    }
}

guard CommandLine.arguments.count == 2, let url = URL(string: CommandLine.arguments[1]),
      url.host == "127.0.0.1", url.scheme == "http" else {
    fail("Pass a loopback URL to the dock probe.")
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let config = WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
if #available(macOS 14, *) { config.preferences.inactiveSchedulingPolicy = .none }
let check = Check()
let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 800, height: 600), configuration: config)
view.navigationDelegate = check
view.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 45) { fail("WebKit dock probe timed out") }
app.run()
