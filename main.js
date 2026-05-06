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
    document.getElementById('pCredits').textContent = credits + ' / 200 TC';
    document.getElementById('pPhysCred').textContent = credits + ' TC';
    document.getElementById('pTier').textContent = 'II \u2014 Standard';
    document.getElementById('topCredits').textContent = credits + ' TC';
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
    setTimeout(function () {
        orbWrap.classList.remove('clicking');
        openDestinations();
    }, 350);
});
document.getElementById('orbPrompt').addEventListener('click', function (e) {
    e.stopPropagation();
    orbWrap.classList.add('clicking');
    setTimeout(function () {
        orbWrap.classList.remove('clicking');
        openDestinations();
    }, 350);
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
            '<div class="dest-meta-item">Credits: <span class="meta-val" style="color:var(--green)">0 TC</span></div>' +
            '<div class="dest-meta-item">Channels: <span class="meta-val">5/5</span></div>' +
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
    setTimeout(function () {
        panel.classList.remove('on', 'closing');
    }, 400);
});

// ══ TRANSIT LOADING ══
function beginTransit(dest) {
    document.getElementById('destPanel').classList.remove('on');

    // Flash orb
    orbWrap.classList.add('react');
    setTimeout(function () { orbWrap.classList.remove('react'); }, 500);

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
            ls.classList.remove('on');
            document.getElementById('loadText').textContent = texts[0];
            document.getElementById('loadName').className = 'load-dest-name';
            document.getElementById('loadDetails').className = 'load-details';
            document.getElementById('loadChannels').className = 'load-channels';
            showWorld(dest);
        }, 4200);
    }, 400);
}

// ══ WORLD VIEW ══
function showWorld(dest) {
    var wv = document.getElementById('worldView');
    document.getElementById('worldMapName').textContent = dest.name;
    document.getElementById('worldMapLabel').textContent = dest.type + ' Environment \u2014 ' + dest.location;
    document.getElementById('wiType').textContent = dest.type;
    document.getElementById('wiFidelity').textContent = dest.fidelity + '%';
    wv.classList.add('on');
}

document.getElementById('worldBack').addEventListener('click', function () {
    document.getElementById('worldView').classList.remove('on');
});
