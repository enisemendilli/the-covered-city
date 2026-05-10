// ============================================
// THE COVERED CITY: Character Creator + Scenarios
// ============================================

const SKIN_COLORS = ['#c4956a','#8fbf7a','#3da832','#00ff88'];
const SKIN_SCORES = [0, 30, 60, 90];
const SKIN_COMMENTS = [
  'Natural skin detected. No green commitment. Disappointing.',
  'A subtle green tint. You are trying, at least.',
  'Full chlorophyll integration. The city approves.',
  'Neon toxic green. You have become the vegetation. Outstanding.'
];

const HAIR_PATHS = [
  'M65,50 Q65,25 100,20 Q135,25 135,50 Z',
  'M85,30 L100,5 L115,30 Q130,15 120,30 Q110,10 100,0 Q90,10 80,30 Q70,15 85,30 Z',
  'M60,55 Q55,20 80,15 L75,5 Q100,10 100,15 Q100,10 125,5 L120,15 Q145,20 140,55 Q130,45 120,50 Q110,35 100,40 Q90,35 80,50 Q70,45 60,55 Z',
  'M55,60 Q50,30 75,20 Q85,5 100,10 Q115,5 125,20 Q150,30 145,60 Q140,50 130,55 Q120,40 100,45 Q80,40 70,55 Q60,50 55,60 Z',
  'M45,70 Q30,20 70,0 Q90,-15 100,-10 Q110,-15 130,0 Q170,20 155,70 Q145,50 135,60 Q125,35 100,40 Q75,35 65,60 Q55,50 45,70 Z'
];
const HAIR_COLORS = ['#333','#4a8c3f','#2d7a2d','#1a6b1a','#0d5c0d'];
const HAIR_SCORES = [0, 20, 35, 50, 70];
const HAIR_COMMENTS = [
  'Regular hair. Unremarkable.',
  'Leaf mohawk detected. A bold green statement.',
  'Vine locks growing naturally. Impressive bio-integration.',
  'A living moss crown. You wear nature itself.',
  'Full tree canopy. You provide shade for others. Maximum contribution.'
];

const OUTFIT_COLORS = ['#555','#6a8f62','#5c3a1a','#2d8a3a','#ff69b4'];
const OUTFIT_PATTERNS = ['none','recycled','bark','leaf','garden'];
const OUTFIT_SCORES = [0, 15, 35, 55, 80];
const OUTFIT_COMMENTS = [
  'Standard clothing. Zero ecological value.',
  'Recycled fabric. Minimal effort acknowledged.',
  'Bark armor. You are literally wearing a tree. Noted.',
  'Full leaf suit. Wind may be an issue, but compliance is not.',
  'A wearable garden with living flowers. You are a walking ecosystem. Extraordinary.'
];

const FEET_COLORS = ['#333','#7a6b50','#3da832','#5c3a1a'];
const FEET_SCORES = [0, 10, 25, 40];
const FEET_COMMENTS = [
  'Shoes. Disconnected from the earth.',
  'Recycled sandals. Adequate.',
  'Barefoot with moss padding. True earthling behavior.',
  'Root stilts. Your feet are now part of the forest floor. Remarkable.'
];

const ACC_SCORES = [0, 10, 20, 35, 50];
const ACC_COMMENTS = [
  'No accessory. Missed opportunity for green expression.',
  'Reusable tote bag. The bare minimum.',
  'Vine earrings dangling with real leaves. Stylish compliance.',
  'Photosynthesis backpack. You generate your own energy now.',
  'A living parrot drone. Bio-surveillance companion. Peak citizenship.'
];

const SCENARIOS = [
  {
    time: '06:00 AM', title: 'MORNING ROUTINE',
    prompt: 'Your alarm goes off. How do you start your day?',
    choices: [
      { text: 'Take a shower', score: 0, reaction: 'Water waste detected. Disappointing.' },
      { text: 'Collect your own morning dew', score: 25, reaction: 'Resourceful! UVVI approved.' },
      { text: 'Photosynthesize in the window for 2 hours', score: 50, reaction: 'Outstanding dedication to plant-based living.' }
    ]
  },
  {
    time: '08:00 AM', title: 'BREAKFAST',
    prompt: 'Time for breakfast. What do you eat?',
    choices: [
      { text: 'Toast and coffee', score: 0, reaction: 'Carbon-intensive. Noted in your file.' },
      { text: 'Locally foraged moss salad', score: 30, reaction: 'Acceptable vegetation intake.' },
      { text: 'Nothing. You have chlorophyll skin now.', score: 55, reaction: 'Peak efficiency. You ARE the food chain.' }
    ]
  },
  {
    time: '09:30 AM', title: 'COMMUTE',
    prompt: 'How do you get to work?',
    choices: [
      { text: 'Public transit', score: 5, reaction: 'Tolerable. Barely.' },
      { text: 'Walk barefoot to feel the earth', score: 30, reaction: 'Grounding detected. Bonus approved.' },
      { text: 'Let your vine legs root-walk you there', score: 55, reaction: 'Magnificent biomechanical transport.' }
    ]
  },
  {
    time: '02:00 PM', title: 'WORKPLACE INCIDENT',
    prompt: "A coworker's desk plant is dying. What do you do?",
    choices: [
      { text: 'Water it for them', score: 5, reaction: 'Basic empathy. No bonus.' },
      { text: 'Report them to the UVVI inspector', score: 35, reaction: 'Civic duty fulfilled. They will be penalized.' },
      { text: 'Cry plant nutrients onto it from your chlorophyll tear ducts', score: 60, reaction: 'Biological miracle. Score boosted.' }
    ]
  },
  {
    time: '07:00 PM', title: 'EVENING ENCOUNTER',
    prompt: 'You see a neighbor secretly throwing away a plastic plant. What do you do?',
    choices: [
      { text: 'Mind your own business', score: 0, reaction: 'Compliance failure. You saw nothing?' },
      { text: 'Confront them politely', score: 20, reaction: 'Adequate social enforcement.' },
      { text: 'Absorb the plastic into your bark skin as a warning', score: 65, reaction: 'You have become the system. Perfection.' }
    ]
  }
];

const TIERS = [
  { min: 0, name: 'BLACKLISTED', color: '#ff2244', result: 'Exiled to The Undergrowth. Your greenery privileges are revoked.', penalty: 'PENALTY: Mandatory re-education. Daily drone escort. Social credit frozen.' },
  { min: 200, name: 'UNDER REVIEW', color: '#ff8844', result: 'Daily drone surveillance assigned. Mandatory green re-education.', penalty: 'PENALTY: Weekly vegetation inspections. Restricted district access.' },
  { min: 400, name: 'COMPLIANT', color: '#b8ff00', result: 'You may continue existing. For now.', penalty: 'STATUS: Baseline compliance. No special privileges. No penalties.' },
  { min: 600, name: 'PRODUCTIVE', color: '#66ff66', result: 'Access to Central Spine granted. Your obedience is appreciated.', penalty: 'REWARD: Priority district access. Reduced inspection frequency.' },
  { min: 800, name: 'ELITE', color: '#00ff88', result: 'Welcome to The Canopy. Your green is your worth.', penalty: 'REWARD: Premium housing. Green consultant status. VIP vegetation lounge.' },
  { min: 1000, name: 'TRANSCENDED', color: '#00ffcc', result: 'You are no longer human. You are vegetation. Congratulations.', penalty: 'ASCENSION: You have merged with the ecosystem. Humanity is optional.' }
];

class Creator {
  constructor() {
    this.choices = { skin: 0, hair: 0, outfit: 0, feet: 0, acc: 0 };
    this.scenarioIndex = 0;
    this.scenarioScore = 0;
    this.creatorScore = 0;
  }

  // Character customization
  pick(cat, val) {
    this.choices[cat] = val;
    // Update button states
    document.querySelectorAll(`[data-cat="${cat}"]`).forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-cat="${cat}"][data-val="${val}"]`).classList.add('active');
    this.updatePreview();
    this.updateScore();
    if (typeof game !== 'undefined') game.playClick();
  }

  updatePreview() {
    const c = this.choices;
    const skinColor = SKIN_COLORS[c.skin];
    // Skin
    document.getElementById('svg-head').setAttribute('fill', skinColor);
    document.getElementById('svg-arm-l').setAttribute('fill', skinColor);
    document.getElementById('svg-arm-r').setAttribute('fill', skinColor);
    // Hair
    document.getElementById('svg-hair').setAttribute('d', HAIR_PATHS[c.hair]);
    document.getElementById('svg-hair').setAttribute('fill', HAIR_COLORS[c.hair]);
    // Outfit
    const outfitColor = OUTFIT_COLORS[c.outfit];
    document.getElementById('svg-body').setAttribute('fill', outfitColor);
    document.getElementById('svg-leg-l').setAttribute('fill', outfitColor);
    document.getElementById('svg-leg-r').setAttribute('fill', outfitColor);
    // Outfit pattern overlays
    const effects = document.getElementById('svg-effects');
    effects.innerHTML = '';
    if (c.outfit === 2) {
      // Bark lines
      for (let i = 0; i < 5; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg','line');
        line.setAttribute('x1', 70 + i * 12); line.setAttribute('y1', 110 + i * 8);
        line.setAttribute('x2', 70 + i * 12 + 15); line.setAttribute('y2', 120 + i * 12);
        line.setAttribute('stroke', '#3a2510'); line.setAttribute('stroke-width', '2');
        effects.appendChild(line);
      }
    } else if (c.outfit === 3) {
      // Leaf shapes on body
      for (let i = 0; i < 4; i++) {
        const leaf = document.createElementNS('http://www.w3.org/2000/svg','ellipse');
        leaf.setAttribute('cx', 85 + (i % 2) * 30); leaf.setAttribute('cy', 120 + i * 20);
        leaf.setAttribute('rx', '10'); leaf.setAttribute('ry', '5');
        leaf.setAttribute('fill', '#1a8a2e'); leaf.setAttribute('opacity', '0.7');
        leaf.setAttribute('transform', `rotate(${i * 25}, ${85 + (i%2)*30}, ${120 + i*20})`);
        effects.appendChild(leaf);
      }
    } else if (c.outfit === 4) {
      // Flowers
      const flowerColors = ['#ff69b4','#ff4488','#ff88aa','#ffaacc','#ff66aa'];
      for (let i = 0; i < 5; i++) {
        const flower = document.createElementNS('http://www.w3.org/2000/svg','circle');
        flower.setAttribute('cx', 72 + (i % 3) * 20); flower.setAttribute('cy', 108 + i * 18);
        flower.setAttribute('r', '5');
        flower.setAttribute('fill', flowerColors[i]); flower.setAttribute('opacity', '0.8');
        effects.appendChild(flower);
        const center = document.createElementNS('http://www.w3.org/2000/svg','circle');
        center.setAttribute('cx', 72 + (i % 3) * 20); center.setAttribute('cy', 108 + i * 18);
        center.setAttribute('r', '2'); center.setAttribute('fill', '#ffdd00');
        effects.appendChild(center);
      }
    }
    // Feet
    const feetColor = FEET_COLORS[c.feet];
    document.getElementById('svg-foot-l').setAttribute('fill', feetColor);
    document.getElementById('svg-foot-r').setAttribute('fill', feetColor);
    if (c.feet === 3) {
      // Root stilts: make feet taller
      document.getElementById('svg-foot-l').setAttribute('ry', '14');
      document.getElementById('svg-foot-r').setAttribute('ry', '14');
      document.getElementById('svg-foot-l').setAttribute('cy', '310');
      document.getElementById('svg-foot-r').setAttribute('cy', '310');
    } else {
      document.getElementById('svg-foot-l').setAttribute('ry', '8');
      document.getElementById('svg-foot-r').setAttribute('ry', '8');
      document.getElementById('svg-foot-l').setAttribute('cy', '305');
      document.getElementById('svg-foot-r').setAttribute('cy', '305');
    }
    // Accessory
    const accG = document.getElementById('svg-accessory');
    accG.innerHTML = '';
    if (c.acc === 1) {
      // Tote bag
      const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
      rect.setAttribute('x','138'); rect.setAttribute('y','140');
      rect.setAttribute('width','20'); rect.setAttribute('height','25');
      rect.setAttribute('rx','3'); rect.setAttribute('fill','#8a7a5a');
      accG.appendChild(rect);
    } else if (c.acc === 2) {
      // Vine earrings
      ['75','125'].forEach(x => {
        const vine = document.createElementNS('http://www.w3.org/2000/svg','line');
        vine.setAttribute('x1', x); vine.setAttribute('y1','75');
        vine.setAttribute('x2', x); vine.setAttribute('y2','90');
        vine.setAttribute('stroke','#00ff88'); vine.setAttribute('stroke-width','2');
        accG.appendChild(vine);
        const leaf = document.createElementNS('http://www.w3.org/2000/svg','circle');
        leaf.setAttribute('cx', x); leaf.setAttribute('cy','92');
        leaf.setAttribute('r','4'); leaf.setAttribute('fill','#00cc66');
        accG.appendChild(leaf);
      });
    } else if (c.acc === 3) {
      // Photosynthesis backpack
      const pack = document.createElementNS('http://www.w3.org/2000/svg','rect');
      pack.setAttribute('x','130'); pack.setAttribute('y','105');
      pack.setAttribute('width','28'); pack.setAttribute('height','35');
      pack.setAttribute('rx','4'); pack.setAttribute('fill','#2a6a2a');
      accG.appendChild(pack);
      const panel = document.createElementNS('http://www.w3.org/2000/svg','rect');
      panel.setAttribute('x','134'); panel.setAttribute('y','110');
      panel.setAttribute('width','20'); panel.setAttribute('height','12');
      panel.setAttribute('fill','#00aaff'); panel.setAttribute('opacity','0.6');
      accG.appendChild(panel);
    } else if (c.acc === 4) {
      // Parrot drone
      const body = document.createElementNS('http://www.w3.org/2000/svg','ellipse');
      body.setAttribute('cx','155'); body.setAttribute('cy','70');
      body.setAttribute('rx','12'); body.setAttribute('ry','8');
      body.setAttribute('fill','#00cc44');
      accG.appendChild(body);
      const beak = document.createElementNS('http://www.w3.org/2000/svg','polygon');
      beak.setAttribute('points','167,68 175,70 167,72');
      beak.setAttribute('fill','#ffaa00');
      accG.appendChild(beak);
      const eye = document.createElementNS('http://www.w3.org/2000/svg','circle');
      eye.setAttribute('cx','160'); eye.setAttribute('cy','68');
      eye.setAttribute('r','2'); eye.setAttribute('fill','#ff0000');
      accG.appendChild(eye);
    }
  }

  updateScore() {
    const c = this.choices;
    this.creatorScore = SKIN_SCORES[c.skin] + HAIR_SCORES[c.hair] + OUTFIT_SCORES[c.outfit] + FEET_SCORES[c.feet] + ACC_SCORES[c.acc];
    const el = document.getElementById('creator-score');
    // Animate score
    const current = parseInt(el.textContent) || 0;
    this.animateNumber(el, current, this.creatorScore, 400);
    // Update tier display
    const tier = this.getTier(this.creatorScore);
    const tierEl = document.getElementById('creator-tier');
    tierEl.textContent = tier.name;
    tierEl.style.color = tier.color;
    // Commentary
    const lastChanged = Object.keys(this.choices).find(k => {
      const comments = { skin: SKIN_COMMENTS, hair: HAIR_COMMENTS, outfit: OUTFIT_COMMENTS, feet: FEET_COMMENTS, acc: ACC_COMMENTS };
      return comments[k] !== undefined;
    });
    this.showCommentary();
  }

  showCommentary() {
    const c = this.choices;
    const allComments = [
      SKIN_COMMENTS[c.skin], HAIR_COMMENTS[c.hair],
      OUTFIT_COMMENTS[c.outfit], FEET_COMMENTS[c.feet], ACC_COMMENTS[c.acc]
    ];
    // Show the comment for the highest-value recent choice
    const scores = [SKIN_SCORES[c.skin], HAIR_SCORES[c.hair], OUTFIT_SCORES[c.outfit], FEET_SCORES[c.feet], ACC_SCORES[c.acc]];
    let maxIdx = 0;
    scores.forEach((s, i) => { if (s >= scores[maxIdx]) maxIdx = i; });
    const comment = allComments[maxIdx];
    const el = document.getElementById('creator-commentary');
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = comment;
      el.style.opacity = '1';
    }, 200);
  }

  getTier(score) {
    let result = TIERS[0];
    for (const t of TIERS) {
      if (score >= t.min) result = t;
    }
    return result;
  }

  animateNumber(el, from, to, duration) {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Scenarios
  startScenarios() {
    if (typeof game !== 'undefined') game.playClick();
    this.scenarioIndex = 0;
    this.scenarioScore = 0;
    document.getElementById('creator-screen').classList.remove('active');
    document.getElementById('scenario-screen').classList.add('active');
    this.showScenario();
  }

  showScenario() {
    const s = SCENARIOS[this.scenarioIndex];
    document.getElementById('scenario-badge').textContent = `SCENARIO ${this.scenarioIndex + 1} / ${SCENARIOS.length}`;
    document.getElementById('scenario-score').textContent = this.creatorScore + this.scenarioScore;
    document.getElementById('scenario-time').textContent = s.time;
    document.getElementById('scenario-title').textContent = s.title;
    document.getElementById('scenario-prompt').textContent = s.prompt;
    document.getElementById('scenario-reaction').classList.add('hidden');
    // Build choice buttons
    const container = document.getElementById('scenario-choices');
    container.innerHTML = '';
    container.classList.remove('hidden');
    s.choices.forEach((ch, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + i)}</span><span class="choice-text">${ch.text}</span>`;
      btn.onclick = () => this.pickChoice(i);
      container.appendChild(btn);
    });
  }

  pickChoice(index) {
    if (typeof game !== 'undefined') game.playClick();
    const s = SCENARIOS[this.scenarioIndex];
    const ch = s.choices[index];
    this.scenarioScore += ch.score;
    // Highlight chosen button, disable all
    const btns = document.querySelectorAll('.choice-btn');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === index) b.classList.add('chosen');
      else b.classList.add('dimmed');
    });
    // Show reaction
    const totalNow = this.creatorScore + this.scenarioScore;
    document.getElementById('scenario-score').textContent = totalNow;
    document.getElementById('reaction-score').textContent = ch.score > 0 ? `+${ch.score}` : '+0';
    document.getElementById('reaction-score').style.color = ch.score >= 50 ? '#00ff88' : ch.score >= 20 ? '#b8ff00' : '#ff8844';
    document.getElementById('reaction-text').textContent = ch.reaction;
    setTimeout(() => {
      document.getElementById('scenario-reaction').classList.remove('hidden');
    }, 400);
  }

  nextScenario() {
    if (typeof game !== 'undefined') game.playNav();
    this.scenarioIndex++;
    if (this.scenarioIndex >= SCENARIOS.length) {
      this.showReveal();
    } else {
      this.showScenario();
    }
  }

  // Score Reveal
  showReveal() {
    document.getElementById('scenario-screen').classList.remove('active');
    document.getElementById('reveal-screen').classList.add('active');
    const totalScore = this.creatorScore + this.scenarioScore;
    const tier = this.getTier(totalScore);
    // Animate score counting up
    const scoreEl = document.getElementById('reveal-score');
    this.animateNumber(scoreEl, 0, totalScore, 2000);
    // Set tier and result
    setTimeout(() => {
      const tierEl = document.getElementById('reveal-tier');
      tierEl.textContent = tier.name;
      tierEl.style.color = tier.color;
      tierEl.style.borderColor = tier.color;
      document.getElementById('reveal-result').textContent = tier.result;
      document.getElementById('reveal-penalty').textContent = tier.penalty;
      document.getElementById('reveal-penalty').style.color = tier.color;
    }, 2200);
    // Clone character SVG to reveal screen
    setTimeout(() => {
      const src = document.getElementById('char-svg');
      const dest = document.getElementById('reveal-char-svg');
      dest.innerHTML = src.innerHTML;
    }, 100);
    // Sound
    if (typeof game !== 'undefined') {
      game.playTone(330, 0.5, 'sine', 0.06);
      setTimeout(() => game.playTone(440, 0.5, 'sine', 0.06), 600);
      setTimeout(() => game.playTone(550, 1, 'sine', 0.08), 1200);
    }
  }

  enterCity() {
    if (typeof game !== 'undefined') {
      game.playClick();
      document.getElementById('reveal-screen').classList.remove('active');
      game.playerScore = this.creatorScore + this.scenarioScore;
      game.startGame();
    }
  }
}

const creator = new Creator();
window.creator = creator;
