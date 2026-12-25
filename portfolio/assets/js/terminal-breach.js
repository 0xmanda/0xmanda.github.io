// Interactive Netrunner CLI Terminal + Playable Cyberpunk 2077 5x5 Breach Protocol Mini-Game
import { cyberAudio } from './audio-sfx.js';

export class NetrunnerTerminal {
  constructor(outputEl, inputEl, { onMatrix, onOverdrive, onTheme, onOpenBreach, onToast }) {
    this.outputEl = outputEl;
    this.inputEl = inputEl;
    this.callbacks = { onMatrix, onOverdrive, onTheme, onOpenBreach, onToast };
    this.history = [];
    this.histIdx = -1;

    this.printBanner();
    this.bindEvents();
  }

  bindEvents() {
    this.inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = this.inputEl.value.trim();
        this.inputEl.value = '';
        if (cmd) {
          this.history.unshift(cmd);
          this.histIdx = -1;
          this.runCommand(cmd);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.histIdx < this.history.length - 1) {
          this.histIdx++;
          this.inputEl.value = this.history[this.histIdx];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.histIdx > 0) {
          this.histIdx--;
          this.inputEl.value = this.history[this.histIdx];
        } else {
          this.histIdx = -1;
          this.inputEl.value = '';
        }
      }
    });
  }

  appendLine(html, cls = 'term-line') {
    const div = document.createElement('div');
    div.className = cls;
    div.innerHTML = html;
    this.outputEl.appendChild(div);
    this.outputEl.scrollTop = this.outputEl.scrollHeight;
  }

  printBanner() {
    this.appendLine(
      `<span class="t-yellow">0xMANDA OS v2.077 [ARCH-CYBERDECK // KERNEL 7.7.0-NIGHTCITY]</span>`
    );
    this.appendLine(
      `<span class="t-dim">Neural shell ready. Type <span class="t-cyan">help</span> or click a quick daemon chip below.</span>`
    );
    this.appendLine(`<span class="t-dim">────────────────────────────────────────────────────────────</span>`);
  }

  runCommand(raw) {
    cyberAudio.click();
    const safeRaw = raw.replace(/[<>&]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[ch]));
    this.appendLine(`<span class="t-crimson">0xmanda@nightcity</span>:<span class="t-cyan">~</span>$ ${safeRaw}`, 'term-line term-cmd');

    const parts = raw.trim().toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1] || '';

    switch (cmd) {
      case 'help':
        this.appendLine(`<span class="t-yellow">AVAILABLE DAEMONS & COMMANDS:</span>`);
        this.appendLine(`  <span class="t-cyan">whoami</span>      — Decrypt Brahmanda Wijnaya netrunner profile`);
        this.appendLine(`  <span class="t-cyan">neofetch</span>    — Display 0xManda cyberdeck hardware & OS telemetry`);
        this.appendLine(`  <span class="t-cyan">skills</span>      — List installed Cyberware tech stack`);
        this.appendLine(`  <span class="t-cyan">projects</span>    — Query shipped gigs & open-source repos`);
        this.appendLine(`  <span class="t-cyan">tweaks</span>      — Inspect live Sileo/Zebra APT packages`);
        this.appendLine(`  <span class="t-cyan">breach</span>      — Launch playable Cyberpunk 5x5 Breach Protocol`);
        this.appendLine(`  <span class="t-cyan">matrix</span>      — Trigger neon cyber-data rain cascade (9s)`);
        this.appendLine(`  <span class="t-cyan">overdrive</span>   — Toggle Night City Overdrive acceleration`);
        this.appendLine(`  <span class="t-cyan">theme</span>       — Switch HUD optics (yellow | cyan | crimson)`);
        this.appendLine(`  <span class="t-cyan">contact</span>     — Show direct encrypted Holocall frequencies`);
        this.appendLine(`  <span class="t-cyan">clear</span>       — Purge terminal buffer`);
        break;

      case 'whoami':
        this.appendLine(`<span class="t-yellow">NAME    :</span> Brahmanda Wijnaya`);
        this.appendLine(`<span class="t-yellow">HANDLE  :</span> 0xmanda (a.k.a. DedSec)`);
        this.appendLine(`<span class="t-yellow">ROLE    :</span> Web & App Developer | iOS Tweak Engineer | Rust Explorer`);
        this.appendLine(`<span class="t-yellow">DOMAIN  :</span> https://0xmanda.github.io`);
        this.appendLine(`<span class="t-yellow">STATUS  :</span> <span class="t-cyan">ONLINE — AVAILABLE FOR GIGS & COLLABORATIONS</span>`);
        break;

      case 'neofetch':
        this.appendLine(
          `<pre class="term-ascii"><span class="t-yellow">   ██████╗ ██╗  ██╗███╗   ███╗</span>   <span class="t-cyan">0xmanda@nightcity-2077</span>
<span class="t-yellow">  ██╔═████╗╚██╗██╔╝████╗ ████║</span>   <span class="t-dim">──────────────────────────</span>
<span class="t-yellow">  ██║██╔██║ ╚███╔╝ ██╔████╔██║</span>   <span class="t-yellow">OS:</span> Arch Linux / macOS / Hackintosh / Win11
<span class="t-yellow">  ████╔╝██║ ██╔██╗ ██║╚██╔╝██║</span>   <span class="t-yellow">DECK:</span> Kiroshi Optics Mk.IV + Theos Toolchain
<span class="t-yellow">  ╚██████╔╝██╔╝ ██╗██║ ╚═╝ ██║</span>   <span class="t-yellow">STACK:</span> React, Vue, Flutter, Swift, Obj-C, Python
<span class="t-yellow">   ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝</span>   <span class="t-yellow">UPLOADING:</span> Rust Core (Cargo + Systems)
                                 <span class="t-yellow">REPO:</span> 0xmanda.github.io (APT + Web)</pre>`
        );
        break;

      case 'skills':
        this.appendLine(`<span class="t-yellow">[WEB CORE]</span>     HTML5, CSS3, JavaScript, Node.js, React, Vue.js, Tailwind, Laravel, Flask`);
        this.appendLine(`<span class="t-cyan">[MOBILE]</span>       Flutter, Swift, SwiftUI`);
        this.appendLine(`<span class="t-crimson">[iOS DAEMONS]</span>  Objective-C, Theos, Logos, MobileSubstrate, Rootful/Rootless/RootHide`);
        this.appendLine(`<span class="t-yellow">[LANGUAGES]</span>    Python, PHP, C, C++, C#, Lua, Rust (Learning)`);
        this.appendLine(`<span class="t-dim">[DEVOPS/RIG]</span>   Git, Docker, VS Code, Xcode, Android Studio, Figma, Postman`);
        break;

      case 'projects':
        this.appendLine(`<span class="t-cyan">01. SmartSiri (v0.3.0)</span>         — Siri powered by Gemini & OpenAI-compatible APIs`);
        this.appendLine(`<span class="t-cyan">02. FontChanger-Tweak-IOS</span>      — System-wide custom font replacement for jailbroken iOS`);
        this.appendLine(`<span class="t-cyan">03. 0xmanda.github.io</span>          — Live Sileo/Zebra APT Repo + Cyberpunk Portfolio`);
        this.appendLine(`<span class="t-cyan">04. 0xmanda Profile Engine</span>     — Python + GitHub Actions auto SVG stats & project sync`);
        break;

      case 'tweaks':
        this.appendLine(`<span class="t-yellow">APT SOURCE:</span> https://0xmanda.github.io  (Suite: stable | Codename: ios)`);
        this.appendLine(` • <span class="t-cyan">com.0xmanda.smartsiri</span>      v0.3.0  [arm / arm64 / arm64e]  iOS 14+`);
        this.appendLine(` • <span class="t-cyan">com.dedsec.fontchanger</span>     v1.0.0  [arm / arm64 / arm64e]  iOS 14+`);
        break;

      case 'contact':
        this.appendLine(`<span class="t-yellow">EMAIL  :</span> <a class="t-link" href="mailto:brahmandawijnaya@gmail.com">brahmandawijnaya@gmail.com</a>`);
        this.appendLine(`<span class="t-yellow">GITHUB :</span> <a class="t-link" href="https://github.com/0xmanda" target="_blank" rel="noopener">https://github.com/0xmanda</a>`);
        this.appendLine(`<span class="t-yellow">WEB    :</span> <a class="t-link" href="https://0xmanda.github.io" target="_blank" rel="noopener">https://0xmanda.github.io</a>`);
        break;

      case 'matrix':
        this.appendLine(`<span class="t-cyan">[DAEMON EXECUTED]</span> Injecting neon data rain stream into Night City optics...`);
        cyberAudio.glitch();
        if (this.callbacks.onMatrix) this.callbacks.onMatrix();
        break;

      case 'overdrive': {
        const active = this.callbacks.onOverdrive ? this.callbacks.onOverdrive() : false;
        this.appendLine(
          active
            ? `<span class="t-crimson">[OVERDRIVE ENGAGED]</span> Neural clock boosted to 207.7% — visual telemetry amplified!`
            : `<span class="t-dim">[OVERDRIVE STANDBY]</span> Returning cyberdeck clocks to nominal parameters.`
        );
        break;
      }

      case 'theme':
        if (['yellow', 'cyan', 'crimson'].includes(arg)) {
          if (this.callbacks.onTheme) this.callbacks.onTheme(arg);
          this.appendLine(`<span class="t-yellow">[OPTICS CALIBRATED]</span> HUD spectrum shifted to <span class="t-cyan">${arg.toUpperCase()}</span>.`);
        } else {
          this.appendLine(`<span class="t-dim">Usage: theme yellow | theme cyan | theme crimson</span>`);
        }
        break;

      case 'breach':
        this.appendLine(`<span class="t-yellow">[BREACH PROTOCOL]</span> Switching console to 5x5 ICE matrix...`);
        if (this.callbacks.onOpenBreach) this.callbacks.onOpenBreach();
        break;

      case 'clear':
        this.outputEl.innerHTML = '';
        this.printBanner();
        break;

      default:
        cyberAudio.breachFail();
        this.appendLine(
          `<span class="t-crimson">ERR 404:</span> Daemon '<span class="t-yellow">${safeRaw}</span>' not found. Type <span class="t-cyan">help</span> for valid commands.`
        );
    }
  }
}

export class BreachProtocolGame {
  constructor(els, { onWin, onLog }) {
    this.els = els;
    this.onWin = onWin;
    this.onLog = onLog;
    this.size = 5;
    this.bufferLimit = 5;
    this.hexPool = ['1C', '55', 'BD', 'E9', '7A', 'FF'];
    this.grid = [];
    this.target = [];
    this.buffer = [];
    this.used = new Set();
    this.mode = 'row'; // 'row' or 'col'
    this.activeIndex = 0;
    this.finished = false;
    this.breachesWon = 0;

    this.reset();
  }

  reset() {
    this.used.clear();
    this.buffer = [];
    this.mode = 'row';
    this.activeIndex = 0;
    this.finished = false;

    // Build 5x5 grid
    this.grid = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => this.hexPool[Math.floor(Math.random() * this.hexPool.length)])
    );

    // Guarantee a solvable 3-step alternating ROW -> COL -> ROW path starting from Row 0
    const c0 = Math.floor(Math.random() * this.size);
    let r1 = Math.floor(Math.random() * (this.size - 1)) + 1; // 1..4
    let c2 = Math.floor(Math.random() * this.size);
    if (c2 === c0) c2 = (c2 + 1) % this.size;

    // Ensure distinct memorable target sequence if possible
    const pathCodes = [this.grid[0][c0], this.grid[r1][c0], this.grid[r1][c2]];
    this.target = pathCodes;

    this.render();
    this.setStatus('READY // SELECT A HEX NODE FROM ROW 01', 'idle');
  }

  setStatus(msg, state = 'idle') {
    if (!this.els.status) return;
    this.els.status.textContent = msg;
    this.els.status.dataset.state = state;
  }

  selectCell(r, c) {
    if (this.finished) return;
    const key = `${r},${c}`;
    if (this.used.has(key)) return;

    const valid = (this.mode === 'row' && r === this.activeIndex) || (this.mode === 'col' && c === this.activeIndex);
    if (!valid) return;

    this.used.add(key);
    this.buffer.push(this.grid[r][c]);
    cyberAudio.breachStep(this.buffer.length - 1);

    // Flip axis
    if (this.mode === 'row') {
      this.mode = 'col';
      this.activeIndex = c;
    } else {
      this.mode = 'row';
      this.activeIndex = r;
    }

    // Check subsequence match
    if (this.hasTargetMatch()) {
      this.finished = true;
      this.breachesWon++;
      cyberAudio.breachSuccess();
      this.render();
      this.setStatus(`BREACH SUCCESSFUL // DAEMON UPLOADED (#${this.breachesWon}) — OVERDRIVE UNLOCKED!`, 'win');
      if (this.onWin) this.onWin(this.breachesWon);
      if (this.onLog) {
        this.onLog(`<span class="t-yellow">[ICE CRACKED]</span> Breach Protocol #${this.breachesWon} succeeded (${this.target.join(' ')}). Overdrive Matrix activated!`);
      }
      return;
    }

    if (this.buffer.length >= this.bufferLimit) {
      this.finished = true;
      cyberAudio.breachFail();
      this.render();
      this.setStatus('BUFFER OVERFLOW // ICE LOCKED — CLICK NEW MATRIX TO RETRY', 'fail');
      return;
    }

    this.render();
    const axisLabel = this.mode === 'row' ? `ROW 0${this.activeIndex + 1}` : `COL 0${this.activeIndex + 1}`;
    this.setStatus(`BUFFER ${this.buffer.length}/${this.bufferLimit} // NEXT TARGET: ${axisLabel}`, 'active');
  }

  hasTargetMatch() {
    const seq = this.target.join('-');
    for (let i = 0; i <= this.buffer.length - this.target.length; i++) {
      if (this.buffer.slice(i, i + this.target.length).join('-') === seq) {
        return true;
      }
    }
    return false;
  }

  render() {
    // Render target sequence
    this.els.target.innerHTML = this.target
      .map((code, idx) => {
        const matchedPrefix = this.getMatchedPrefixLength();
        const isHit = idx < matchedPrefix || this.hasTargetMatch();
        return `<span class="breach-code ${isHit ? 'is-hit' : ''}">${code}</span>`;
      })
      .join('<span class="breach-arrow">›</span>');

    // Render buffer slots
    this.els.buffer.innerHTML = Array.from({ length: this.bufferLimit }, (_, idx) => {
      const val = this.buffer[idx] || '--';
      const filled = idx < this.buffer.length;
      return `<div class="buffer-slot ${filled ? 'is-filled' : ''}">${val}</div>`;
    }).join('');

    // Render 5x5 matrix
    this.els.matrix.innerHTML = '';
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'matrix-cell';
        btn.textContent = this.grid[r][c];
        const key = `${r},${c}`;
        const isUsed = this.used.has(key);
        const isActive =
          !this.finished &&
          !isUsed &&
          ((this.mode === 'row' && r === this.activeIndex) || (this.mode === 'col' && c === this.activeIndex));

        if (isUsed) btn.classList.add('is-used');
        if (isActive) btn.classList.add('is-active');
        if (!this.finished && ((this.mode === 'row' && r === this.activeIndex) || (this.mode === 'col' && c === this.activeIndex))) {
          btn.classList.add('is-axis');
        }

        btn.disabled = !isActive;
        btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1} Hex ${this.grid[r][c]}`);
        btn.addEventListener('click', () => this.selectCell(r, c));
        btn.addEventListener('mouseenter', () => {
          if (isActive) cyberAudio.hover();
        });
        this.els.matrix.appendChild(btn);
      }
    }
  }

  getMatchedPrefixLength() {
    for (let len = Math.min(this.buffer.length, this.target.length); len > 0; len--) {
      const tail = this.buffer.slice(this.buffer.length - len);
      const head = this.target.slice(0, len);
      if (tail.every((v, i) => v === head[i])) return len;
    }
    return 0;
  }
}
