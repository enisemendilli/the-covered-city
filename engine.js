// ============================================
// THE COVERED CITY — Engine Core
// Canvas rendering, NPCs, particles, districts
// ============================================

const COLORS = {
  darkBg: '#0d1f14', neon: '#00ff88', muted: '#2d5a3d',
  dim: '#1a3d28', toxic: '#b8ff00', red: '#ff2244',
  text: '#e0f0e6', textDim: '#7a9a86', brown: '#8b6914'
};

// --- District Data ---
const DISTRICTS = [
  {
    id: 'canopy', name: 'THE CANOPY', sub: 'Elite Green District',
    bgGradient: ['#0a1a0f','#0d2818','#0a1a0f'],
    buildings: [
      {x:0.02,w:0.12,h:0.65,color:'#0f2a1a',windows:true,vines:true},
      {x:0.13,w:0.08,h:0.45,color:'#122e1e',windows:true,vines:true},
      {x:0.20,w:0.14,h:0.75,color:'#0d2516',windows:true,vines:true,glow:true},
      {x:0.36,w:0.06,h:0.35,color:'#163322',windows:true,vines:false},
      {x:0.42,w:0.15,h:0.80,color:'#0f2a1a',windows:true,vines:true,glow:true},
      {x:0.58,w:0.10,h:0.50,color:'#122e1e',windows:true,vines:true},
      {x:0.68,w:0.13,h:0.70,color:'#0d2516',windows:true,vines:true},
      {x:0.82,w:0.08,h:0.40,color:'#163322',windows:true,vines:false},
      {x:0.88,w:0.12,h:0.60,color:'#0f2a1a',windows:true,vines:true}
    ],
    npcs: [
      {x:0.15,name:'ARIA CHEN',score:892,tier:'ELITE',dialog:'My vertical garden earned me 40 extra points this quarter. Worth every credit.'},
      {x:0.45,name:'MARCUS VALE',score:845,tier:'TIER 2',dialog:'I heard Sector 7 lost 200 collective points. Their greenery inspector must be furious.'},
      {x:0.75,name:'DR. YUKI TANAKA',score:920,tier:'ELITE',dialog:'As a UVVI consultant, I help corporations maintain their green facade. It\'s good business.'}
    ],
    artifactIndex: 0,
    artifactPos: {x:0.55, y:0.72},
    artifactHint: 'A UVVI registration kiosk glows in the corner...'
  },
  {
    id: 'spine', name: 'CENTRAL SPINE', sub: 'Government & Surveillance Hub',
    bgGradient: ['#0a0f1a','#0d1420','#0a1a0f'],
    buildings: [
      {x:0.0,w:0.10,h:0.50,color:'#0f1a2a',windows:true,vines:false},
      {x:0.10,w:0.18,h:0.85,color:'#0d1625',windows:true,vines:false,glow:true,antenna:true},
      {x:0.30,w:0.07,h:0.35,color:'#122030',windows:true,vines:false},
      {x:0.38,w:0.22,h:0.90,color:'#0a1220',windows:true,vines:false,glow:true,billboard:true},
      {x:0.62,w:0.08,h:0.40,color:'#0f1a2a',windows:true,vines:false},
      {x:0.70,w:0.14,h:0.70,color:'#0d1625',windows:true,vines:false,antenna:true},
      {x:0.85,w:0.15,h:0.55,color:'#122030',windows:true,vines:false}
    ],
    npcs: [
      {x:0.20,name:'OFFICER NOVAK',score:780,tier:'TIER 3',dialog:'Move along, citizen. This is a restricted surveillance zone. Your presence is logged.'},
      {x:0.50,name:'INSPECTOR GREY',score:810,tier:'TIER 2',dialog:'Three violations today. These people never learn that compliance IS freedom.'},
      {x:0.80,name:'REBEL KIRA',score:340,tier:'FLAGGED',dialog:'*whispers* The billboard lies. The scores are rigged. Find the drone in the Undergrowth...'}
    ],
    artifactIndex: 1,
    artifactPos: {x:0.48, y:0.35},
    artifactHint: 'The main propaganda billboard flickers with hidden data...'
  },
  {
    id: 'undergrowth', name: 'THE UNDERGROWTH', sub: 'Penalized Lower District',
    bgGradient: ['#1a140a','#1f170d','#1a0f0a'],
    buildings: [
      {x:0.0,w:0.14,h:0.55,color:'#1a150d',windows:true,vines:false,decay:true},
      {x:0.14,w:0.10,h:0.40,color:'#1f180f',windows:true,vines:false,decay:true},
      {x:0.25,w:0.12,h:0.50,color:'#1a130a',windows:true,vines:false,decay:true},
      {x:0.38,w:0.08,h:0.35,color:'#1f180f',windows:false,vines:false,decay:true},
      {x:0.48,w:0.15,h:0.60,color:'#1a150d',windows:true,vines:false,decay:true},
      {x:0.65,w:0.10,h:0.38,color:'#1a130a',windows:true,vines:false,decay:true},
      {x:0.76,w:0.12,h:0.52,color:'#1f180f',windows:true,vines:false,decay:true},
      {x:0.90,w:0.10,h:0.42,color:'#1a150d',windows:false,vines:false,decay:true}
    ],
    npcs: [
      {x:0.18,name:'OLD MAN PETRO',score:290,tier:'CRITICAL',dialog:'I can\'t afford real plants anymore. These plastic ones cost me my last credits... pray the inspector doesn\'t notice.'},
      {x:0.55,name:'ZARA',score:410,tier:'WARNING',dialog:'My daughter got denied school because our building score dropped below 400. How is that fair?'},
      {x:0.82,name:'JUNK DEALER',score:180,tier:'BLACKLISTED',dialog:'*holds up plastic fern* Grade-A synthetic. Passes the drone scan 60% of the time. Best deal in the Undergrowth.'}
    ],
    artifactIndex: 2,
    artifactPos: {x:0.35, y:0.78},
    artifactHint: 'A crashed surveillance drone lies in a dark alley...'
  }
];

const ARTIFACTS = [
  {
    name: 'UVVI CITIZEN ID CARD', image: 'assets/artifact1.png',
    desc: 'A citizen\'s eco-identity card. Every person in Metro City is reduced to a number. Their Urban Vegetation Vitality Index score determines their access to housing, education, and freedom.',
    lore: 'Found in a UVVI registration kiosk in The Canopy. The card reveals how "green citizenship" is really a system of social control. Your worth is measured not by character, but by how much vegetation surrounds your property.'
  },
  {
    name: 'PROPAGANDA BILLBOARD', image: 'assets/artifact2.png',
    desc: 'The city\'s main ranking display. Citizens are publicly ranked, shamed, and rewarded based on their vegetation scores. "Your Green Is Your Worth" is the slogan that defines a generation.',
    lore: 'Extracted from the Central Spine\'s main billboard data feed. Behind the rankings lies an algorithm designed not to save the environment, but to enforce compliance and manufacture consent for corporate greenwashing.'
  },
  {
    name: 'SURVEILLANCE DRONE', image: 'assets/artifact3.png',
    desc: 'A UVVI Patrol Unit. The invisible enforcer. These drones scan every citizen, every garden, every building. Non-compliance is detected in seconds. Privacy died with the green revolution.',
    lore: 'Recovered from a crashed unit in The Undergrowth. Its logs reveal it was scanning for "visual green compliance" and not actual ecological health. Plastic plants pass. Dead soil doesn\'t matter. Only the surface counts.'
  }
];

const SLOGANS = [
  'YOUR GREEN IS YOUR WORTH','COMPLIANCE IS PROSPERITY','VEGETATION IS CIVILIZATION',
  'MAINTAIN YOUR INDEX // MAINTAIN YOUR FREEDOM','REPORT GREEN VIOLATIONS IMMEDIATELY',
  'THE UVVI PROTECTS ALL CITIZENS','GREEN LIVING. GREEN THINKING. GREEN BEING.',
  'NEXT AUDIT CYCLE: PREPARE YOUR GREENERY','LOW SCORE? CONSULT YOUR LOCAL GREEN AGENT',
  'NATURE IS MANDATORY // RESISTANCE IS DECAY'
];

const EVENTS = [
  {icon:'🚬',text:'VIOLATION DETECTED: Citizen littering // UVVI score penalty: -15 pts',duration:4000},
  {icon:'🌿',text:'ALERT: Synthetic vegetation detected in Sector 4 // Investigation pending',duration:4000},
  {icon:'📋',text:'NOTICE: Building greenery audit in progress // All residents standby',duration:3500},
  {icon:'🎭',text:'WARNING: Unauthorized pamphlets detected // "Against the Green Veneer"',duration:4000},
  {icon:'🏆',text:'ANNOUNCEMENT: Citizen ARIA CHEN promoted to ELITE tier // Score: 892',duration:3500},
  {icon:'🔍',text:'DRONE SCAN: Sector sweep complete // 3 violations logged',duration:3000},
  {icon:'⚠',text:'ALERT: Undergrowth district below minimum compliance threshold',duration:4000}
];

// --- Rendering Engine ---
class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }
  clear() {
    this.ctx.clearRect(0, 0, this.W, this.H);
  }
  drawDistrict(district, time) {
    const ctx = this.ctx, W = this.W, H = this.H;
    // Sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    district.bgGradient.forEach((c, i) => grad.addColorStop(i / (district.bgGradient.length - 1), c));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Ground
    const groundY = H * 0.88;
    ctx.fillStyle = '#0a0f08';
    ctx.fillRect(0, groundY, W, H - groundY);
    ctx.strokeStyle = 'rgba(0,255,136,0.1)';
    ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();

    // Grid lines on ground
    ctx.strokeStyle = 'rgba(0,255,136,0.03)';
    for (let i = 0; i < 20; i++) {
      const gx = (i / 20) * W;
      ctx.beginPath(); ctx.moveTo(gx, groundY); ctx.lineTo(gx + (W*0.05), H); ctx.stroke();
    }

    // Buildings
    district.buildings.forEach(b => {
      const bx = b.x * W, bw = b.w * W;
      const bh = b.h * (groundY - 60);
      const by = groundY - bh;
      // Main building
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, by, bw, bh);
      // Edge highlight
      ctx.strokeStyle = 'rgba(0,255,136,0.08)';
      ctx.strokeRect(bx, by, bw, bh);
      // Windows
      if (b.windows) {
        const cols = Math.floor(bw / 18);
        const rows = Math.floor(bh / 24);
        for (let r = 1; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const wx = bx + 6 + c * (bw / cols);
            const wy = by + 8 + r * 24;
            const lit = Math.sin(time * 0.001 + r * 3 + c * 7 + b.x * 50) > 0.3;
            ctx.fillStyle = lit ? 'rgba(0,255,136,0.15)' : 'rgba(0,0,0,0.3)';
            ctx.fillRect(wx, wy, 8, 12);
          }
        }
      }
      // Vines
      if (b.vines) {
        ctx.strokeStyle = `rgba(0,255,136,${0.12 + Math.sin(time*0.0005)*0.05})`;
        ctx.lineWidth = 1.5;
        for (let v = 0; v < 4; v++) {
          const vx = bx + (v + 0.5) * (bw / 4);
          ctx.beginPath(); ctx.moveTo(vx, by);
          for (let s = 0; s < bh; s += 8) {
            ctx.lineTo(vx + Math.sin(s * 0.08 + time * 0.001) * 6, by + s);
          }
          ctx.stroke();
        }
        ctx.lineWidth = 1;
      }
      // Decay effect
      if (b.decay) {
        ctx.fillStyle = 'rgba(139,105,20,0.08)';
        for (let d = 0; d < 5; d++) {
          const dx = bx + Math.sin(d * 99) * bw * 0.4 + bw * 0.3;
          const dy = by + bh * 0.3 + d * bh * 0.12;
          ctx.fillRect(dx, dy, 12 + d * 3, 6);
        }
      }
      // Glow at top
      if (b.glow) {
        const glowGrad = ctx.createRadialGradient(bx+bw/2, by, 0, bx+bw/2, by, bw);
        glowGrad.addColorStop(0, 'rgba(0,255,136,0.08)');
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(bx - bw/2, by - bw/2, bw * 2, bw);
      }
      // Antenna
      if (b.antenna) {
        ctx.strokeStyle = 'rgba(0,255,136,0.3)';
        ctx.beginPath(); ctx.moveTo(bx + bw/2, by); ctx.lineTo(bx + bw/2, by - 30); ctx.stroke();
        const blinkOn = Math.sin(time * 0.003) > 0;
        ctx.fillStyle = blinkOn ? COLORS.red : 'transparent';
        ctx.beginPath(); ctx.arc(bx + bw/2, by - 30, 3, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Floating particles (leaves/pollen)
    for (let i = 0; i < 15; i++) {
      const px = ((time * 0.02 + i * 137) % W);
      const py = ((Math.sin(time * 0.001 + i * 5) * 0.3 + 0.5) * groundY);
      const alpha = 0.15 + Math.sin(time * 0.002 + i) * 0.1;
      ctx.fillStyle = district.id === 'undergrowth'
        ? `rgba(139,105,20,${alpha})`
        : `rgba(0,255,136,${alpha})`;
      ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
    }
  }

  drawNPCs(npcs, time, hoverIndex) {
    const ctx = this.ctx, W = this.W, H = this.H;
    const groundY = H * 0.88;
    npcs.forEach((npc, i) => {
      const nx = npc.x * W;
      const ny = groundY - 40;
      const isHover = hoverIndex === i;
      const bob = Math.sin(time * 0.002 + i * 3) * 3;
      // Body
      ctx.fillStyle = isHover ? 'rgba(0,255,136,0.3)' : 'rgba(0,255,136,0.15)';
      ctx.fillRect(nx - 8, ny + bob, 16, 30);
      // Head
      ctx.beginPath();
      ctx.arc(nx, ny - 6 + bob, 8, 0, Math.PI * 2);
      ctx.fillStyle = isHover ? 'rgba(0,255,136,0.35)' : 'rgba(0,255,136,0.2)';
      ctx.fill();
      // Score badge
      const scoreColor = npc.score >= 800 ? COLORS.neon : npc.score >= 500 ? COLORS.toxic : COLORS.red;
      ctx.fillStyle = scoreColor;
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(npc.score.toString(), nx, ny - 22 + bob);
      // Name on hover
      if (isHover) {
        ctx.fillStyle = COLORS.text;
        ctx.font = '11px "Oswald", sans-serif';
        ctx.fillText(npc.name, nx, ny - 34 + bob);
        // Scan ring
        ctx.strokeStyle = `rgba(0,255,136,${0.3 + Math.sin(time*0.005)*0.2})`;
        ctx.beginPath();
        ctx.arc(nx, ny + 10 + bob, 25, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
  }

  drawArtifactMarker(pos, collected, time) {
    if (collected) return;
    const ctx = this.ctx, W = this.W, H = this.H;
    const ax = pos.x * W, ay = pos.y * H;
    const pulse = Math.sin(time * 0.004) * 0.3 + 0.7;
    // Glow
    const glow = ctx.createRadialGradient(ax, ay, 0, ax, ay, 30);
    glow.addColorStop(0, `rgba(0,255,136,${0.3 * pulse})`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(ax - 30, ay - 30, 60, 60);
    // Diamond
    ctx.fillStyle = `rgba(0,255,136,${0.6 * pulse})`;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(Math.PI / 4 + Math.sin(time * 0.002) * 0.1);
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();
    // ? text
    ctx.fillStyle = COLORS.darkBg;
    ctx.font = 'bold 14px "Oswald", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', ax, ay + 5);
  }

  drawDrone(time, districtId) {
    if (districtId !== 'spine') return;
    const ctx = this.ctx, W = this.W;
    const dx = ((time * 0.03) % (W + 100)) - 50;
    const dy = 120 + Math.sin(time * 0.002) * 20;
    // Body
    ctx.fillStyle = 'rgba(0,255,136,0.2)';
    ctx.fillRect(dx - 15, dy - 5, 30, 10);
    // Rotors
    ctx.strokeStyle = `rgba(0,255,136,${0.3 + Math.sin(time*0.01)*0.15})`;
    ctx.beginPath(); ctx.arc(dx - 18, dy - 5, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(dx + 18, dy - 5, 8, 0, Math.PI * 2); ctx.stroke();
    // Scan beam
    ctx.fillStyle = 'rgba(0,255,136,0.04)';
    ctx.beginPath();
    ctx.moveTo(dx - 5, dy + 5);
    ctx.lineTo(dx - 30, dy + 200);
    ctx.lineTo(dx + 30, dy + 200);
    ctx.lineTo(dx + 5, dy + 5);
    ctx.fill();
    // Eye
    ctx.fillStyle = COLORS.neon;
    ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
  }
}

// Export for game.js
window.DISTRICTS = DISTRICTS;
window.ARTIFACTS = ARTIFACTS;
window.SLOGANS = SLOGANS;
window.EVENTS = EVENTS;
window.COLORS = COLORS;
window.Renderer = Renderer;
