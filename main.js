// ══ DATA ══
var destinations = [
    {
        name: "Varanasi Ghats",
        location: "Uttar Pradesh, India",
        type: "Archived",
        year: "2027",
        fidelity: 94,
        desc: "Morning aarti ceremony on the banks of the Ganges. Captured via ground-level sensory array before Kessler event. Ambient sound and thermal data intact.",
        locked: false
    },
    {
        name: "Kyoto Bamboo Grove",
        location: "Kyoto, Japan",
        type: "Archived",
        year: "2028",
        fidelity: 96,
        desc: "Arashiyama bamboo forest at dawn. Full spatial audio preserved. One of the highest-fidelity archived environments available at Tier II.",
        locked: false
    },
    {
        name: "Reykjavik Harbour",
        location: "Reykjavik, Iceland",
        type: "Live Mirror",
        year: "Live",
        fidelity: 98,
        desc: "Real-time sensory feed via North Atlantic ground relay network. Weather-synced. Slight latency on tactile channel due to relay distance.",
        locked: false
    },
    {
        name: "Jaisalmer Dunes",
        location: "Rajasthan, India",
        type: "Reconstructed",
        year: "2029",
        fidelity: 88,
        desc: "Thar Desert at sunset. Reconstructed from pre-2030 survey data. Some thermal and olfactory gaps filled algorithmically. Wind patterns approximated.",
        locked: false
    },
    {
        name: "Kerala Backwaters",
        location: "Kerala, India",
        type: "Archived",
        year: "2026",
        fidelity: 92,
        desc: "Houseboat passage through Alleppey canals. Early capture with limited spatial depth but strong auditory and visual fidelity.",
        locked: false
    },
    {
        name: "The Still Room",
        location: "System-Generated",
        type: "Synthetic",
        year: "N/A",
        fidelity: 100,
        desc: "A neutral perceptual environment for rest and NMI calibration. No external reference. Minimal sensory input. Used between transit sessions.",
        locked: false
    },
    {
        name: "Sahara Crossing",
        location: "North Africa",
        type: "Reconstructed",
        year: "2030",
        fidelity: 87,
        desc: "Trans-Saharan route reconstruction. Compiled from fragmented satellite passes and ground surveys. Perceptual gaps present in peripheral vision.",
        locked: false
    },
    {
        name: "Ladakh Valley",
        location: "Jammu & Kashmir, India",
        type: "Archived",
        year: "2028",
        fidelity: 95,
        desc: "High-altitude monastery approach. Thin air simulation active. Full proprioceptive data including altitude pressure differential.",
        locked: false
    },
    {
        name: "Zone 7 - Classified",
        location: "Undisclosed",
        type: "Restricted",
        year: "N/A",
        fidelity: 0,
        desc: "Governance-controlled perceptual environment. Requires Tier III clearance and physical credit authorization. Contents classified.",
        locked: true
    }
];

// ══ PARTICLES ══
(function () {
    var c = document.getElementById('particles');
    for (var i = 0; i < 35; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        var s = 1.5 + Math.random() * 2;
        p.style.width = s + 'px';
        p.style.height = s + 'px';
        p.style.background = 'rgba(' + (100 + Math.random() * 80) + ',' + (140 + Math.random() * 60) + ',' + (210 + Math.random() * 45) + ',' + (0.2 + Math.random() * 0.25) + ')';
        p.style.boxShadow = '0 0 3px rgba(90,156,255,.15)';
        p.style.animationDuration = (16 + Math.random() * 26) + 's';
        p.style.animationDelay = (Math.random() * 18) + 's';
        c.appendChild(p);
    }
})();

// ══ ORB PARTICLES ══
(function () {
    var c = document.getElementById('orbPts');
    for (var i = 0; i < 20; i++) {
        var p = document.createElement('div');
        p.className = 'orb-pt';
        p.style.setProperty('--r', (45 + Math.random() * 50) + 'px');
        p.style.animationDuration = (5 + Math.random() * 7) + 's';
        p.style.animationDelay = (-Math.random() * 10) + 's';
        var s = 1.5 + Math.random() * 1.5;
        p.style.width = s + 'px';
        p.style.height = s + 'px';
        c.appendChild(p);
    }
})();

// ══ DATA FRAGMENTS ══
(function () {
    var c = document.getElementById('dataFrags');
    var texts = ['PT-TRANSIT', 'NMI-LINK', 'SENSORY-OK', 'TIER-II', 'FIDELITY', 'OVERRIDE', 'SPATIAL', 'ARCHIVE', 'RELAY-NET', 'CALIBRATE', '0-TC', 'CONNECTED'];
    for (var i = 0; i < 12; i++) {
        var f = document.createElement('div');
        f.className = 'data-frag';
        f.textContent = texts[i % texts.length];
        f.style.left = (5 + Math.random() * 90) + '%';
        f.style.top = (100 + Math.random() * 20) + '%';
        f.style.animationDuration = (18 + Math.random() * 20) + 's';
        f.style.animationDelay = (Math.random() * 15) + 's';
        c.appendChild(f);
    }
})();

// ══ CURSOR ══
var glow = document.getElementById('cg');
var orbWrap = document.getElementById('orbWrap');

document.addEventListener('mousemove', function (e) {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    if (!glow.classList.contains('on')) glow.classList.add('on');
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight * 0.42;
    var d = Math.sqrt(Math.pow(e.clientX - cx, 2) + Math.pow(e.clientY - cy, 2));
    if (d < 160) { orbWrap.classList.add('react'); } else { orbWrap.classList.remove('react'); }
});

document.addEventListener('click', function (e) {
    var r = document.createElement('div');
    r.className = 'rip';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 700);
});

// ══ HELPERS ══
function rc(n) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var s = '';
    for (var i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
}

var opId = 'PT-' + rc(6);
var sessId = rc(4) + '-' + rc(4);
var credits = Math.floor(42 + Math.random() * 35);
var sessionStart = Date.now();

// ══ TRANSITION SYSTEM ══
function playTransition(type, callback, duration) {
    duration = duration || 700;
    var overlay = document.createElement('div');
    overlay.className = 'transition-overlay active ' + type;

    // Add streaks
    var streaks = document.createElement('div');
    streaks.className = 'trans-streaks';
    for (var i = 0; i < 8; i++) {
        var s = document.createElement('div');
        s.className = 'trans-streak';
        s.style.top = (20 + Math.random() * 60) + '%';
        s.style.width = (30 + Math.random() * 40) + '%';
        s.style.left = (Math.random() * 30) + '%';
        s.style.animationDelay = (Math.random() * .2) + 's';
        streaks.appendChild(s);
    }
    overlay.appendChild(streaks);
    document.body.appendChild(overlay);

    // At midpoint, run callback
    setTimeout(function () {
        if (callback) callback();
    }, duration * 0.45);

    // Remove overlay
    setTimeout(function () {
        overlay.remove();
    }, duration);
}

// Session timer
setInterval(function () {
    var el = document.getElementById('pDuration');
    if (!el) return;
    var elapsed = Math.floor((Date.now() - sessionStart) / 1000);
    var m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    var s = String(elapsed % 60).padStart(2, '0');
    el.textContent = m + ':' + s;
}, 1000);

// ══ BOOT SEQUENCE ══
var steps = [
    { t: 'Neural Mesh Interface Detected', d: 1000 },
    { t: 'Spinal Link Established', d: 1900 },
    { t: 'Identity Verified', d: 2800, showId: true },
    { t: 'Sensory Channels Calibrated (5/5)', d: 3800 },
    { t: 'Travel Credit Balance Loaded (' + credits + ' / 200 TC)', d: 4800 },
    { t: 'Perceptual Limits Applied (Tier II)', d: 5700 },
    { t: 'Perceptual Space Ready', d: 6600, end: true }
];

var seqEl = document.getElementById('seq');
steps.forEach(function (step, i) {
    var el = document.createElement('div');
    el.className = 'seq-line' + (step.end ? ' final' : '');
    el.innerHTML = '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>' + step.t;
    seqEl.appendChild(el);

    setTimeout(function () {
        el.classList.add('glitch-anim');
        setTimeout(function () {
            el.classList.remove('glitch-anim');
            el.classList.add('on');
        }, 200);
        if (step.showId) {
            setTimeout(function () {
                document.getElementById('bootIdVal').textContent = opId;
                document.getElementById('bootId').classList.add('on');
            }, 300);
        }
        if (step.end) {
            setTimeout(function () { document.getElementById('sysState').classList.add('on'); }, 400);
            setTimeout(function () { document.getElementById('boot').classList.add('gone'); enterSpace(); }, 1200);
        }
    }, step.d);
});

// ══ ENTER SPACE ══
function enterSpace() {
    var sp = document.getElementById('space');
    sp.classList.add('on');
    document.getElementById('pOpId').textContent = opId;
    document.getElementById('pSessId').textContent = sessId;
    document.getElementById('pPhysCred').textContent = credits + ' / 200 TC';
    document.getElementById('pTier').textContent = 'II \u2014 Standard';
    document.getElementById('topCredits').textContent = credits + '/200 TC (physical)';
    setTimeout(function () { sp.classList.add('vis'); }, 100);
}

// ══ WARP STREAKS ══
(function () {
    var c = document.getElementById('warpStreaks');
    for (var i = 0; i < 30; i++) {
        var s = document.createElement('div');
        s.className = 'warp-streak';
        s.style.top = Math.random() * 100 + '%';
        s.style.left = Math.random() * 100 + '%';
        s.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        s.style.animationDelay = (Math.random() * 4) + 's';
        s.style.width = (40 + Math.random() * 80) + 'px';
        c.appendChild(s);
    }
})();

// ══ ORB CLICK → DESTINATIONS ══
document.getElementById('coreOrb').addEventListener('click', function (e) {
    e.stopPropagation();
    orbWrap.classList.add('clicking');
    orbWrap.classList.add('react');
    setTimeout(function () {
        orbWrap.classList.remove('clicking', 'react');
        playTransition('flash', function () {
            openDestinations();
        }, 600);
    }, 400);
});
document.getElementById('orbPrompt').addEventListener('click', function (e) {
    e.stopPropagation();
    orbWrap.classList.add('clicking');
    orbWrap.classList.add('react');
    setTimeout(function () {
        orbWrap.classList.remove('clicking', 'react');
        playTransition('flash', function () {
            openDestinations();
        }, 600);
    }, 400);
});

// ══ DESTINATIONS ══
function openDestinations() {
    var panel = document.getElementById('destPanel');
    var grid = document.getElementById('destGrid');
    grid.innerHTML = '';

    destinations.forEach(function (dest, i) {
        var card = document.createElement('div');
        card.className = 'dest-card' + (dest.locked ? ' locked' : '');
        card.innerHTML =
            (dest.locked ? '<div class="dest-lock-badge">Tier III Required</div>' : '') +
            '<div class="dest-card-type">' + dest.type + (dest.year !== 'N/A' && dest.year !== 'Live' ? ' \u2014 ' + dest.year : (dest.year === 'Live' ? ' \u2014 Real-time' : '')) + '</div>' +
            '<div class="dest-card-name">' + dest.name + '</div>' +
            '<div class="dest-card-location">' + dest.location + '</div>' +
            '<div class="dest-card-desc">' + dest.desc + '</div>' +
            '<div class="dest-card-meta">' +
            '<div class="dest-meta-item">Fidelity: <span class="meta-val">' + (dest.fidelity > 0 ? dest.fidelity + '%' : '\u2014') + '</span></div>' +
            '<div class="dest-meta-item">Channels: <span class="meta-val">5/5</span></div>' +
            '<div class="dest-meta-item">TC Cost: <span class="meta-val" style="color:var(--green)">None</span></div>' +
            '<div class="dest-meta-item">Source: <span class="meta-val">' + (dest.year !== 'N/A' ? dest.year : 'Generated') + '</span></div>' +
            '</div>' +
            '<div class="dest-card-action">Begin Transit \u2192</div>';

        if (!dest.locked) {
            card.addEventListener('click', function () { beginTransit(dest); });
        }
        grid.appendChild(card);
    });

    panel.classList.add('on');
}

document.getElementById('destClose').addEventListener('click', function () {
    var panel = document.getElementById('destPanel');
    panel.classList.add('closing');
    playTransition('flash', function () {
        panel.classList.remove('on', 'closing');
    }, 600);
});

// ══ TRANSIT LOADING ══
function beginTransit(dest) {
    // Transition out of destinations panel
    var destPanel = document.getElementById('destPanel');
    destPanel.classList.add('closing');

    // Flash orb
    orbWrap.classList.add('react');
    setTimeout(function () { orbWrap.classList.remove('react'); }, 600);

    // Warp transition covers the switch
    playTransition('warp-out', function () {
        destPanel.classList.remove('on', 'closing');
    }, 600);

    setTimeout(function () {
        var ls = document.getElementById('loadScreen');
        document.getElementById('loadName').textContent = dest.name;
        document.getElementById('loadName').className = 'load-dest-name show';
        document.getElementById('loadD1').textContent = 'Type: ' + dest.type;
        document.getElementById('loadD2').textContent = 'Fidelity: ' + dest.fidelity + '%';
        document.getElementById('loadD3').textContent = 'Location: ' + dest.location;
        document.getElementById('loadDetails').className = 'load-details show';
        document.getElementById('loadChannels').className = 'load-channels show';

        // Reset bar
        var bar = document.getElementById('loadBar');
        bar.classList.remove('animate');
        void bar.offsetHeight;
        bar.classList.add('animate');

        // Reset channel dots
        for (var i = 0; i < 5; i++) {
            document.getElementById('lc' + i).classList.remove('active');
        }

        ls.classList.add('on');

        // Activate channels one by one
        var chNames = ['Visual', 'Auditory', 'Tactile', 'Olfactory', 'Spatial'];
        chNames.forEach(function (name, idx) {
            setTimeout(function () {
                document.getElementById('lc' + idx).classList.add('active');
            }, 800 + idx * 500);
        });

        // Cycle text
        var texts = ['Initializing Sensory Override', 'Mapping Neural Pathways', 'Rendering ' + dest.name, 'Calibrating Spatial Awareness', 'Engaging Full Override'];
        var ti = 0;
        var iv = setInterval(function () {
            ti++;
            if (ti >= texts.length) { clearInterval(iv); return; }
            document.getElementById('loadText').textContent = texts[ti];
        }, 700);

        // Show world after loading
        setTimeout(function () {
            playTransition('flash', function () {
                ls.classList.remove('on');
                document.getElementById('loadText').textContent = texts[0];
                document.getElementById('loadName').className = 'load-dest-name';
                document.getElementById('loadDetails').className = 'load-details';
                document.getElementById('loadChannels').className = 'load-channels';
                showWorld(dest);
            }, 700);
        }, 4200);
    }, 400);
}

// ══ WORLD VIEW — PERCEPTUAL CONSTRUCTION ══
var worldAnimFrame = null;

// Environment type determines visual style
function getEnvStyle(dest) {
    var t = dest.type.toLowerCase();
    if (t === 'archived' || t === 'reconstructed') return 'natural';
    if (t === 'live mirror') return 'urban';
    return 'synthetic';
}

function showWorld(dest) {
    var wv = document.getElementById('worldView');
    var canvas = document.getElementById('worldCanvas');
    var ctx = canvas.getContext('2d');
    var hud = document.querySelector('.world-hud');
    var constructText = document.getElementById('worldConstructText');

    // Setup
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.getElementById('worldLabel').textContent = dest.type + ' Environment \u2014 ' + dest.location;
    document.getElementById('worldNameDisplay').textContent = dest.name;
    document.getElementById('worldTypeDisplay').textContent = dest.type + ' \u2014 ' + dest.fidelity + '% Fidelity';
    document.getElementById('wibFidelity').textContent = dest.fidelity + '%';

    hud.classList.remove('visible');
    constructText.classList.remove('hidden');
    wv.classList.add('on');

    var envStyle = getEnvStyle(dest);
    var particles = [];
    var lines = [];
    var startTime = Date.now();
    var constructionDuration = 5000; // 5 seconds to build
    var w = canvas.width, h = canvas.height;

    // Generate particles based on environment type
    var numParticles = 200;
    for (var i = 0; i < numParticles; i++) {
        var p = {
            x: Math.random() * w,
            y: Math.random() * h,
            targetX: 0,
            targetY: 0,
            size: 1 + Math.random() * 2,
            alpha: 0,
            speed: 0.5 + Math.random() * 1.5
        };

        if (envStyle === 'natural') {
            // Particles form horizon, mountains, sky gradient
            if (i < 60) {
                // Horizon line
                p.targetX = (i / 60) * w;
                p.targetY = h * 0.55 + (Math.random() - 0.5) * 4;
            } else if (i < 120) {
                // Mountain shapes
                var mx = ((i - 60) / 60) * w;
                var peak = Math.sin((i - 60) / 60 * Math.PI * 3) * h * 0.15;
                p.targetX = mx;
                p.targetY = h * 0.55 - Math.abs(peak) - Math.random() * 20;
            } else {
                // Sky / atmosphere particles
                p.targetX = Math.random() * w;
                p.targetY = Math.random() * h * 0.5;
                p.size = 1 + Math.random();
            }
        } else if (envStyle === 'urban') {
            // Particles form building outlines, grid streets
            if (i < 80) {
                // Vertical building edges
                var bx = (Math.floor(i / 10) / 8) * w * 0.8 + w * 0.1;
                var by = h * 0.3 + (i % 10) / 10 * h * 0.5;
                p.targetX = bx + (Math.random() - 0.5) * 3;
                p.targetY = by;
            } else if (i < 140) {
                // Horizontal grid lines (streets)
                var gi = i - 80;
                p.targetX = (gi / 60) * w;
                p.targetY = h * 0.75 + (Math.floor(gi / 20)) * 30 + (Math.random() - 0.5) * 2;
            } else {
                // Floating data fragments
                p.targetX = Math.random() * w;
                p.targetY = Math.random() * h;
                p.size = 1;
            }
        } else {
            // Synthetic - geometric grids, floating shapes
            if (i < 100) {
                // Grid formation
                var gx = (i % 10) / 10 * w * 0.6 + w * 0.2;
                var gy = Math.floor(i / 10) / 10 * h * 0.6 + h * 0.2;
                p.targetX = gx;
                p.targetY = gy;
            } else {
                // Orbiting / floating geometry points
                var angle = (i / numParticles) * Math.PI * 4;
                var radius = 100 + Math.random() * 150;
                p.targetX = w / 2 + Math.cos(angle) * radius;
                p.targetY = h / 2 + Math.sin(angle) * radius;
                p.size = 1.5 + Math.random() * 2;
            }
        }
        particles.push(p);
    }

    // Generate connection lines
    for (var li = 0; li < 40; li++) {
        var a = Math.floor(Math.random() * numParticles);
        var b = Math.floor(Math.random() * numParticles);
        lines.push({ a: a, b: b, alpha: 0 });
    }

    // Colors per environment
    var colors = {
        natural: { particle: [140, 180, 160], line: [100, 160, 140], bg: [4, 8, 6] },
        urban: { particle: [90, 156, 255], line: [70, 120, 200], bg: [4, 4, 12] },
        synthetic: { particle: [176, 108, 255], line: [140, 80, 220], bg: [6, 4, 14] }
    };
    var col = colors[envStyle];

    function animate() {
        var elapsed = Date.now() - startTime;
        var progress = Math.min(elapsed / constructionDuration, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        // Clear with slight trail
        ctx.fillStyle = 'rgba(' + col.bg[0] + ',' + col.bg[1] + ',' + col.bg[2] + ',' + (progress < 0.3 ? 0.15 : 0.05) + ')';
        ctx.fillRect(0, 0, w, h);

        // Draw lines (appear after 30% progress)
        if (progress > 0.3) {
            var lineProgress = (progress - 0.3) / 0.7;
            ctx.lineWidth = 0.5;
            for (var li = 0; li < lines.length; li++) {
                var line = lines[li];
                var pa = particles[line.a];
                var pb = particles[line.b];
                var dist = Math.sqrt(Math.pow(pa.x - pb.x, 2) + Math.pow(pa.y - pb.y, 2));
                if (dist < 150) {
                    var la = lineProgress * (1 - dist / 150) * 0.3;
                    ctx.strokeStyle = 'rgba(' + col.line[0] + ',' + col.line[1] + ',' + col.line[2] + ',' + la + ')';
                    ctx.beginPath();
                    ctx.moveTo(pa.x, pa.y);
                    ctx.lineTo(pb.x, pb.y);
                    ctx.stroke();
                }
            }
        }

        // Draw and move particles
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            // Move toward target
            p.x += (p.targetX - p.x) * eased * 0.04 * p.speed;
            p.y += (p.targetY - p.y) * eased * 0.04 * p.speed;
            p.alpha = Math.min(eased * 1.5, 1);

            // Add slight drift after settling
            if (progress > 0.7) {
                p.x += Math.sin(elapsed * 0.001 + i) * 0.3;
                p.y += Math.cos(elapsed * 0.001 + i * 0.7) * 0.2;
            }

            ctx.fillStyle = 'rgba(' + col.particle[0] + ',' + col.particle[1] + ',' + col.particle[2] + ',' + p.alpha * 0.7 + ')';
            ctx.shadowBlur = progress > 0.5 ? 4 : 0;
            ctx.shadowColor = 'rgba(' + col.particle[0] + ',' + col.particle[1] + ',' + col.particle[2] + ',0.3)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * (0.5 + eased * 0.5), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.shadowBlur = 0;

        // Environment-specific overlays after construction
        if (progress > 0.6) {
            var overlayAlpha = (progress - 0.6) / 0.4 * 0.15;
            if (envStyle === 'natural') {
                // Gradient sky
                var grad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
                grad.addColorStop(0, 'rgba(20,30,40,' + overlayAlpha + ')');
                grad.addColorStop(1, 'rgba(60,80,70,' + overlayAlpha * 0.5 + ')');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, w, h * 0.55);
            } else if (envStyle === 'urban') {
                // Vertical glow lines (buildings)
                for (var bi = 0; bi < 8; bi++) {
                    var bx2 = (bi / 8) * w * 0.8 + w * 0.1;
                    ctx.strokeStyle = 'rgba(90,156,255,' + overlayAlpha * 0.8 + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(bx2, h * 0.3);
                    ctx.lineTo(bx2, h * 0.8);
                    ctx.stroke();
                }
            } else {
                // Geometric rings
                ctx.strokeStyle = 'rgba(176,108,255,' + overlayAlpha + ')';
                ctx.lineWidth = 0.5;
                for (var ri = 1; ri <= 3; ri++) {
                    ctx.beginPath();
                    ctx.arc(w / 2, h / 2, ri * 80, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
        }

        // Show HUD after construction
        if (progress >= 1 && !hud.classList.contains('visible')) {
            hud.classList.add('visible');
            constructText.classList.add('hidden');
        }

        worldAnimFrame = requestAnimationFrame(animate);
    }

    animate();
}

function stopWorld() {
    if (worldAnimFrame) {
        cancelAnimationFrame(worldAnimFrame);
        worldAnimFrame = null;
    }
}

document.getElementById('worldBack').addEventListener('click', function () {
    var wv = document.getElementById('worldView');
    wv.classList.add('disconnecting');

    playTransition('warp-out', function () {
        stopWorld();
        wv.classList.remove('on', 'disconnecting');
        var sp = document.getElementById('space');
        sp.classList.add('re-enter');
        setTimeout(function () { sp.classList.remove('re-enter'); }, 1200);
    }, 800);
});
