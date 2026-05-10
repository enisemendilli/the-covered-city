// ============================================
// THE COVERED CITY — Game Logic & State
// ============================================

class Game {
  constructor() {
    this.state = 'title'; // title, creator, scenarios, reveal, playing, artifact, ending
    this.currentDistrict = 0;
    this.collected = [false, false, false];
    this.hoverNPC = -1;
    this.hoverArtifact = false;
    this.eventTimer = null;
    this.animFrame = null;
    this.canvas = null;
    this.renderer = null;
    this.audioCtx = null;
    this.sloganIndex = 0;
    this.playerScore = 0;
  }

  init() {
    this.canvas = document.getElementById('game-canvas');
    this.renderer = new Renderer(this.canvas);
    this.canvas.addEventListener('mousemove', e => this.onMouseMove(e));
    this.canvas.addEventListener('click', e => this.onClick(e));
    this.spawnParticles();
    this.rotateSlogans();
  }

  spawnParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 12 + 's';
      p.style.animationDuration = (8 + Math.random() * 8) + 's';
      container.appendChild(p);
    }
  }

  rotateSlogans() {
    setInterval(() => {
      this.sloganIndex = (this.sloganIndex + 1) % SLOGANS.length;
      const ticker = document.getElementById('ticker-text');
      if (ticker) {
        const s = SLOGANS[this.sloganIndex];
        const s2 = SLOGANS[(this.sloganIndex+1)%SLOGANS.length];
        const s3 = SLOGANS[(this.sloganIndex+2)%SLOGANS.length];
        ticker.innerHTML = `⚠ ${s} // ${s2} // ${s3} ⚠ ${s} // ${s2} // ${s3} ⚠`;
      }
    }, 8000);
  }

  // --- Audio ---
  playTone(freq, dur, type = 'sine', vol = 0.08) {
    try {
      if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + dur);
    } catch(e) {}
  }

  playCollect() {
    this.playTone(523, 0.15, 'sine', 0.1);
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.1), 100);
    setTimeout(() => this.playTone(784, 0.3, 'sine', 0.1), 200);
  }

  playNav() { this.playTone(220, 0.1, 'square', 0.04); }
  playClick() { this.playTone(440, 0.05, 'square', 0.03); }

  // --- State Transitions ---
  goToCreator() {
    this.playClick();
    this.state = 'creator';
    document.getElementById('title-screen').classList.remove('active');
    document.getElementById('creator-screen').classList.add('active');
  }

  startGame() {
    this.state = 'playing';
    document.getElementById('game-screen').classList.add('active');
    this.currentDistrict = 0;
    this.updateHUD();
    this.startGameLoop();
    this.startEvents();
  }

  // --- Game Loop ---
  startGameLoop() {
    const loop = (time) => {
      if (this.state === 'playing') {
        const dist = DISTRICTS[this.currentDistrict];
        this.renderer.clear();
        this.renderer.drawDistrict(dist, time);
        this.renderer.drawNPCs(dist.npcs, time, this.hoverNPC);
        this.renderer.drawArtifactMarker(dist.artifactPos, this.collected[dist.artifactIndex], time);
        this.renderer.drawDrone(time, dist.id);
      }
      this.animFrame = requestAnimationFrame(loop);
    };
    this.animFrame = requestAnimationFrame(loop);
  }

  // --- Input ---
  getMousePos(e) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
  }

  onMouseMove(e) {
    if (this.state !== 'playing') return;
    const pos = this.getMousePos(e);
    const dist = DISTRICTS[this.currentDistrict];
    // Check NPC hover
    this.hoverNPC = -1;
    dist.npcs.forEach((npc, i) => {
      if (Math.abs(pos.x - npc.x) < 0.03 && pos.y > 0.65 && pos.y < 0.92) {
        this.hoverNPC = i;
      }
    });
    // Check artifact hover
    const ap = dist.artifactPos;
    this.hoverArtifact = !this.collected[dist.artifactIndex] &&
      Math.abs(pos.x - ap.x) < 0.03 && Math.abs(pos.y - ap.y) < 0.04;

    // Update prompt
    const prompt = document.getElementById('interact-prompt');
    const promptText = document.getElementById('prompt-text');
    if (this.hoverNPC >= 0) {
      prompt.classList.remove('hidden');
      promptText.textContent = 'to speak with ' + dist.npcs[this.hoverNPC].name;
    } else if (this.hoverArtifact) {
      prompt.classList.remove('hidden');
      promptText.textContent = dist.artifactHint;
    } else {
      prompt.classList.add('hidden');
    }

    this.canvas.style.cursor = (this.hoverNPC >= 0 || this.hoverArtifact) ? 'pointer' : 'crosshair';
  }

  onClick(e) {
    if (this.state !== 'playing') return;
    const dist = DISTRICTS[this.currentDistrict];

    if (this.hoverNPC >= 0) {
      this.playClick();
      this.showDialog(dist.npcs[this.hoverNPC]);
    } else if (this.hoverArtifact) {
      this.collectArtifact(dist.artifactIndex);
    }
  }

  // --- NPC Dialog ---
  showDialog(npc) {
    const dialog = document.getElementById('npc-dialog');
    document.getElementById('dialog-name').textContent = npc.name;
    document.getElementById('dialog-score').textContent = `UVVI: ${npc.score} [${npc.tier}]`;
    document.getElementById('dialog-text').textContent = npc.dialog;
    const scoreEl = document.getElementById('dialog-score');
    scoreEl.style.color = npc.score >= 800 ? COLORS.neon : npc.score >= 500 ? COLORS.toxic : COLORS.red;
    dialog.classList.remove('hidden');
  }

  closeDialog() {
    document.getElementById('npc-dialog').classList.add('hidden');
  }

  // --- Artifacts ---
  collectArtifact(index) {
    if (this.collected[index]) return;
    this.collected[index] = true;
    this.playCollect();
    // Update HUD
    document.getElementById(`pip-${index + 1}`).classList.add('collected');
    const count = this.collected.filter(Boolean).length;
    document.getElementById('artifact-count').textContent = count;
    // Show popup
    const art = ARTIFACTS[index];
    document.getElementById('artifact-image').src = art.image;
    document.getElementById('artifact-title').textContent = art.name;
    document.getElementById('artifact-description').textContent = art.desc;
    document.getElementById('artifact-lore').textContent = art.lore;
    document.getElementById('artifact-popup').classList.add('active');
    this.state = 'artifact';
  }

  closeArtifact() {
    document.getElementById('artifact-popup').classList.remove('active');
    const count = this.collected.filter(Boolean).length;
    if (count >= 3) {
      this.showEnding();
    } else {
      this.state = 'playing';
    }
  }

  // --- Ending ---
  showEnding() {
    this.state = 'ending';
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('ending-screen').classList.add('active');
    // Animate manifesto lines
    const lines = document.querySelectorAll('.manifesto-line');
    lines.forEach((line, i) => {
      line.style.opacity = '0';
      line.style.transform = 'translateY(10px)';
      line.style.transition = `all 0.6s ease ${i * 0.25}s`;
      setTimeout(() => {
        line.style.opacity = line.classList.contains('highlight') ? '1' : '0.85';
        line.style.transform = 'translateY(0)';
      }, 100);
    });
    this.playTone(220, 2, 'sine', 0.05);
    setTimeout(() => this.playTone(277, 2, 'sine', 0.05), 500);
    setTimeout(() => this.playTone(330, 3, 'sine', 0.05), 1000);
  }

  restart() {
    this.state = 'title';
    this.currentDistrict = 0;
    this.collected = [false, false, false];
    this.playerScore = 0;
    document.getElementById('ending-screen').classList.remove('active');
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('title-screen').classList.add('active');
    document.querySelectorAll('.artifact-pip').forEach(p => p.classList.remove('collected'));
    document.getElementById('artifact-count').textContent = '0';
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
  }

  // --- Navigation ---
  navigateDistrict(dir) {
    const next = this.currentDistrict + dir;
    if (next < 0 || next >= DISTRICTS.length) return;
    this.playNav();
    this.currentDistrict = next;
    this.updateHUD();
    this.closeDialog();
  }

  goToDistrict(index) {
    if (index === this.currentDistrict) return;
    this.playNav();
    this.currentDistrict = index;
    this.updateHUD();
    this.closeDialog();
  }

  updateHUD() {
    const dist = DISTRICTS[this.currentDistrict];
    document.getElementById('hud-district').textContent = dist.name;
    document.getElementById('hud-district-sub').textContent = dist.sub;
    // Map nodes
    document.querySelectorAll('.map-node').forEach((n, i) => {
      n.classList.toggle('active', i === this.currentDistrict);
    });
    // Nav arrows
    const leftBtn = document.getElementById('nav-left');
    const rightBtn = document.getElementById('nav-right');
    leftBtn.style.display = this.currentDistrict > 0 ? 'flex' : 'none';
    rightBtn.style.display = this.currentDistrict < DISTRICTS.length - 1 ? 'flex' : 'none';
    if (this.currentDistrict > 0) {
      document.getElementById('nav-left-label').textContent = DISTRICTS[this.currentDistrict - 1].name;
    }
    if (this.currentDistrict < DISTRICTS.length - 1) {
      document.getElementById('nav-right-label').textContent = DISTRICTS[this.currentDistrict + 1].name;
    }
  }

  // --- Random Events ---
  startEvents() {
    const triggerEvent = () => {
      const evt = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      const notif = document.getElementById('event-notification');
      document.getElementById('event-icon').textContent = evt.icon;
      document.getElementById('event-text').textContent = evt.text;
      notif.classList.remove('hidden');
      this.playTone(880, 0.1, 'square', 0.04);
      setTimeout(() => notif.classList.add('hidden'), evt.duration);
      this.eventTimer = setTimeout(triggerEvent, 8000 + Math.random() * 12000);
    };
    this.eventTimer = setTimeout(triggerEvent, 5000);
  }
}

// --- Initialize ---
const game = new Game();
window.game = game;
document.addEventListener('DOMContentLoaded', () => game.init());
