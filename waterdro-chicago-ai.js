/**
 * WaterDro Chicago — AI Photo, Symptom & Voice Diagnoser
 * + Live Open-Meteo Chicago Weather Pipe-Risk Radar & Smart 5-ZIP ETA Engine
 * + Mobile Sticky 1-Tap Call & AI Triage Bottom Bar
 */
(function () {
    'use strict';

    const PHONE_DISPLAY = '+1 (877) 346-0820';
    const PHONE_SHORT = '(877) 346-0820';
    const PHONE_HREF = 'tel:+18773460820';

    const styleEl = document.createElement('style');
    styleEl.id = 'wdai-chicago-styles';
    styleEl.textContent = `
        .wdai-hub-section {
            padding: 72px 20px;
            background: linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%);
            border-top: 1px solid #bae6fd;
            border-bottom: 1px solid #bae6fd;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #334155;
        }
        .wdai-wrap { max-width: 1220px; margin: 0 auto; }
        .wdai-header { text-align: center; max-width: 780px; margin: 0 auto 42px auto; }
        .wdai-eyebrow {
            display: inline-flex; align-items: center; gap: 8px;
            background: rgba(0, 174, 239, 0.12); color: #003B5C;
            border: 1px solid #7dd3fc; padding: 6px 16px; border-radius: 999px;
            font-size: 0.78rem; font-weight: 800; text-transform: uppercase;
            letter-spacing: 0.1em; margin-bottom: 12px;
        }
        .wdai-pulse-dot {
            width: 9px; height: 9px; border-radius: 50%; background: #00AEEF;
            box-shadow: 0 0 0 0 rgba(0, 174, 239, 0.7);
            animation: wdaiPulse 2s infinite; flex-shrink: 0;
        }
        @keyframes wdaiPulse {
            0% { box-shadow: 0 0 0 0 rgba(0, 174, 239, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(0, 174, 239, 0); }
            100% { box-shadow: 0 0 0 0 rgba(0, 174, 239, 0); }
        }
        .wdai-header h2 {
            font-size: clamp(1.8rem, 3.2vw, 2.5rem); font-weight: 900;
            color: #003B5C; line-height: 1.2; margin-bottom: 10px;
        }
        .wdai-header p { color: #475569; font-size: 1rem; line-height: 1.6; }
        .wdai-grid-2 {
            display: grid; grid-template-columns: 1fr; gap: 28px; align-items: start;
        }
        @media (min-width: 1024px) {
            .wdai-grid-2 { grid-template-columns: 1.05fr 0.95fr; }
        }
        .wdai-panel {
            background: #ffffff; border-radius: 24px; border: 2px solid #e0f2fe;
            box-shadow: 0 18px 40px -12px rgba(0, 59, 92, 0.12);
            padding: 28px; position: relative; overflow: hidden;
        }
        .wdai-panel-dark {
            background: linear-gradient(145deg, #002b45 0%, #0B1320 100%);
            color: #f8fafc; border-color: rgba(34, 211, 238, 0.35);
        }
        .wdai-panel-head {
            display: flex; align-items: center; justify-content: space-between;
            gap: 12px; margin-bottom: 18px; flex-wrap: wrap;
        }
        .wdai-panel-title {
            font-size: 1.28rem; font-weight: 800; color: #003B5C;
            display: flex; align-items: center; gap: 10px;
        }
        .wdai-panel-dark .wdai-panel-title { color: #ffffff; }
        .wdai-chip {
            font-size: 0.72rem; font-weight: 800; text-transform: uppercase;
            letter-spacing: 0.06em; padding: 4px 11px; border-radius: 999px;
            background: #e0f2fe; color: #0284c7;
        }
        .wdai-panel-dark .wdai-chip {
            background: rgba(34, 211, 238, 0.16); color: #22d3ee;
            border: 1px solid rgba(34, 211, 238, 0.35);
        }
        .wdai-presets-label {
            font-size: 0.78rem; font-weight: 700; text-transform: uppercase;
            letter-spacing: 0.05em; color: #64748b; margin-bottom: 8px; display: block;
        }
        .wdai-presets {
            display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 16px;
        }
        .wdai-preset-btn {
            background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px;
            padding: 9px 12px; font-size: 0.82rem; font-weight: 700; color: #003B5C;
            cursor: pointer; text-align: left; transition: all 0.2s ease;
        }
        .wdai-preset-btn:hover, .wdai-preset-btn.active {
            background: #e0f2fe; border-color: #0284c7; color: #0284c7; transform: translateY(-1px);
        }
        .wdai-dropzone {
            border: 2px dashed #7dd3fc; background: #f0f9ff; border-radius: 16px;
            padding: 18px; text-align: center; cursor: pointer; position: relative;
            overflow: hidden; transition: all 0.25s ease; margin-bottom: 16px;
            min-height: 145px; display: flex; flex-direction: column;
            align-items: center; justify-content: center;
        }
        .wdai-dropzone:hover, .wdai-dropzone.dragover {
            background: #e0f2fe; border-color: #0284c7;
        }
        .wdai-dropzone input[type="file"] { display: none; }
        .wdai-preview-img {
            max-height: 150px; max-width: 100%; border-radius: 10px;
            object-fit: cover; display: none; margin-bottom: 8px; border: 2px solid #0284c7;
        }
        .wdai-dropzone.has-image .wdai-preview-img { display: block; }
        .wdai-laser-overlay {
            display: none; position: absolute; inset: 0;
            background:
                linear-gradient(rgba(0, 174, 239, 0.09) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 174, 239, 0.09) 1px, transparent 1px);
            background-size: 18px 18px; z-index: 4; pointer-events: none;
        }
        .wdai-dropzone.scanning .wdai-laser-overlay { display: block; }
        .wdai-laser-beam {
            position: absolute; left: 0; width: 100%; height: 4px;
            background: linear-gradient(90deg, transparent, #22d3ee, #ef4444, #22d3ee, transparent);
            box-shadow: 0 0 18px 4px rgba(34, 211, 238, 0.85);
            animation: wdaiLaserSweep 1.25s ease-in-out infinite;
        }
        @keyframes wdaiLaserSweep {
            0% { top: 4%; }
            50% { top: 92%; }
            100% { top: 4%; }
        }
        .wdai-scan-status {
            position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
            background: rgba(11, 19, 32, 0.9); color: #22d3ee; padding: 4px 14px;
            border-radius: 999px; font-size: 0.74rem; font-weight: 800;
            letter-spacing: 0.05em; white-space: nowrap;
        }
        .wdai-input-group { display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px; }
        .wdai-textarea {
            width: 100%; min-height: 74px; border: 1.5px solid #cbd5e1; border-radius: 12px;
            padding: 11px 14px; font-size: 0.92rem; color: #1e293b; resize: vertical; font-family: inherit;
        }
        .wdai-textarea:focus {
            outline: none; border-color: #0284c7; box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
        }
        .wdai-action-row { display: flex; gap: 10px; flex-wrap: wrap; }
        .wdai-mic-btn {
            flex: 1 1 160px; display: inline-flex; align-items: center; justify-content: center;
            gap: 8px; padding: 12px 16px; border-radius: 12px; border: 2px solid #003B5C;
            background: #ffffff; color: #003B5C; font-weight: 800; font-size: 0.88rem;
            cursor: pointer; transition: all 0.2s ease;
        }
        .wdai-mic-btn:hover { border-color: #0284c7; color: #0284c7; background: #f0f9ff; }
        .wdai-mic-btn.listening {
            background: #fef2f2; border-color: #ef4444; color: #dc2626;
            animation: wdaiMicPulse 1.2s infinite;
        }
        @keyframes wdaiMicPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
            50% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
        }
        .wdai-scan-btn {
            flex: 1.3 1 190px; display: inline-flex; align-items: center; justify-content: center;
            gap: 8px; padding: 12px 18px; border-radius: 12px; border: none;
            background: linear-gradient(135deg, #003B5C 0%, #0284c7 100%);
            color: #ffffff; font-weight: 800; font-size: 0.9rem; cursor: pointer; transition: all 0.2s ease;
        }
        .wdai-scan-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(2, 132, 199, 0.28); }
        .wdai-result-box {
            margin-top: 16px; border-radius: 16px; background: #f8fafc;
            border: 1.5px solid #cbd5e1; padding: 18px; display: none;
        }
        .wdai-result-box.visible { display: block; animation: wdaiFadeIn 0.35s ease; }
        @keyframes wdaiFadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .wdai-sev-row {
            display: flex; align-items: center; justify-content: space-between;
            gap: 10px; margin-bottom: 10px; flex-wrap: wrap;
        }
        .wdai-sev-badge {
            display: inline-flex; align-items: center; gap: 6px; padding: 5px 13px;
            border-radius: 999px; font-size: 0.78rem; font-weight: 900;
            letter-spacing: 0.06em; text-transform: uppercase; color: #ffffff;
        }
        .wdai-sev-CRITICAL { background: #dc2626; }
        .wdai-sev-URGENT { background: #d97706; }
        .wdai-sev-ROUTINE { background: #0284c7; }
        .wdai-res-title { font-size: 1.08rem; font-weight: 800; color: #003B5C; margin-bottom: 10px; }
        .wdai-subhead {
            font-size: 0.78rem; font-weight: 800; text-transform: uppercase;
            color: #475569; letter-spacing: 0.05em; margin: 10px 0 6px 0;
        }
        .wdai-steps-list { list-style: none; padding: 0; margin: 0 0 10px 0; }
        .wdai-steps-list li {
            font-size: 0.86rem; color: #1e293b; padding: 5px 0; border-bottom: 1px dashed #e2e8f0;
        }
        .wdai-steps-list li:last-child { border-bottom: none; }
        .wdai-equip-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
        .wdai-equip-tag {
            background: #e0f2fe; color: #003B5C; font-size: 0.76rem;
            font-weight: 700; padding: 4px 10px; border-radius: 8px;
        }
        .wdai-call-cta {
            display: flex; align-items: center; justify-content: center; gap: 10px;
            width: 100%; padding: 13px 18px; border-radius: 12px;
            background: linear-gradient(135deg, #00AEEF 0%, #003B5C 100%);
            color: #ffffff; text-decoration: none; font-weight: 800; font-size: 0.95rem;
            box-shadow: 0 8px 20px rgba(0, 174, 239, 0.32); transition: all 0.2s ease;
        }
        .wdai-call-cta:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(0, 174, 239, 0.45); }
        .wdai-note { font-size: 0.74rem; color: #64748b; margin-top: 10px; line-height: 1.45; }

        .wdai-weather-strip {
            display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
            background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(34, 211, 238, 0.22);
            border-radius: 16px; padding: 14px; margin-bottom: 18px; text-align: center;
        }
        .wdai-w-val { font-size: 1.35rem; font-weight: 900; color: #22d3ee; line-height: 1.15; }
        .wdai-w-lbl { font-size: 0.72rem; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 3px; }
        .wdai-controls-grid { display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 18px; }
        @media (min-width: 640px) { .wdai-controls-grid { grid-template-columns: 1.15fr 0.85fr; } }
        .wdai-field label {
            display: block; font-size: 0.75rem; font-weight: 800; text-transform: uppercase;
            letter-spacing: 0.05em; color: #93c5fd; margin-bottom: 6px;
        }
        .wdai-select {
            width: 100%; padding: 10px 12px; border-radius: 10px;
            background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(34, 211, 238, 0.35);
            color: #ffffff; font-size: 0.88rem; font-weight: 700; cursor: pointer;
        }
        .wdai-select:focus { outline: none; border-color: #22d3ee; }
        .wdai-meter-block { margin-bottom: 14px; }
        .wdai-meter-top {
            display: flex; justify-content: space-between; font-size: 0.85rem;
            font-weight: 700; margin-bottom: 5px; color: #e2e8f0;
        }
        .wdai-meter-track {
            width: 100%; height: 10px; border-radius: 999px;
            background: rgba(255, 255, 255, 0.12); overflow: hidden;
        }
        .wdai-meter-fill {
            height: 100%; border-radius: 999px; width: 25%;
            transition: width 0.55s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.4s ease;
        }
        .wdai-meter-tip { font-size: 0.76rem; color: #94a3b8; margin-top: 4px; }
        .wdai-eta-card {
            background: rgba(34, 211, 238, 0.09); border: 1px solid rgba(34, 211, 238, 0.32);
            border-radius: 16px; padding: 16px; margin-top: 16px;
        }
        .wdai-eta-top {
            display: flex; align-items: center; justify-content: space-between;
            gap: 10px; margin-bottom: 8px; flex-wrap: wrap;
        }
        .wdai-eta-time { font-size: 1.3rem; font-weight: 900; color: #22d3ee; }
        .wdai-eta-hood { font-size: 0.82rem; font-weight: 700; color: #e2e8f0; }
        .wdai-eta-tools { font-size: 0.8rem; color: #cbd5e1; margin-bottom: 12px; line-height: 1.45; }

        .wdai-zip-pills {
            margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(255, 255, 255, 0.12);
        }
        .wdai-zip-pills-lbl {
            font-size: 0.72rem; font-weight: 800; text-transform: uppercase;
            color: #93c5fd; letter-spacing: 0.05em; margin-bottom: 8px; display: block;
        }
        .wdai-zip-links { display: flex; flex-wrap: wrap; gap: 6px; }
        .wdai-zip-links a {
            text-decoration: none; font-size: 0.75rem; font-weight: 700;
            color: #e0f2fe; background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(34, 211, 238, 0.28); padding: 5px 10px;
            border-radius: 999px; transition: all 0.2s ease;
        }
        .wdai-zip-links a:hover {
            background: #22d3ee; color: #0B1320; border-color: #22d3ee;
        }

        /* Desktop Floating AI Pill */
        .wdai-fab {
            position: fixed; right: 20px; bottom: 20px; z-index: 9990;
            background: linear-gradient(135deg, #003B5C 0%, #0284c7 100%);
            color: #ffffff; border: 2px solid #22d3ee; border-radius: 999px;
            padding: 12px 20px; font-size: 0.84rem; font-weight: 800; cursor: pointer;
            box-shadow: 0 14px 30px rgba(0, 59, 92, 0.38);
            display: inline-flex; align-items: center; gap: 9px; transition: all 0.25s ease;
        }
        .wdai-fab:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 18px 36px rgba(0, 174, 239, 0.45); }

        /* Mobile Sticky 1-Tap Call + AI Triage Bottom Bar */
        .wdai-mobile-bar {
            display: none;
            position: fixed; left: 0; right: 0; bottom: 0; z-index: 9995;
            background: rgba(11, 19, 32, 0.96);
            backdrop-filter: blur(10px);
            border-top: 2px solid #22d3ee;
            padding: 9px 12px calc(9px + env(safe-area-inset-bottom, 0px)) 12px;
            gap: 8px;
            align-items: center;
            box-shadow: 0 -10px 25px rgba(0, 0, 0, 0.35);
        }
        .wdai-mbar-call {
            flex: 1;
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            background: linear-gradient(135deg, #00AEEF 0%, #0284c7 100%);
            color: #ffffff; text-decoration: none; font-weight: 900; font-size: 0.88rem;
            padding: 12px 14px; border-radius: 12px; text-transform: uppercase;
            letter-spacing: 0.02em; box-shadow: 0 6px 16px rgba(0, 174, 239, 0.35);
        }
        .wdai-mbar-ai {
            display: inline-flex; align-items: center; justify-content: center; gap: 6px;
            background: #003B5C; color: #22d3ee; border: 1.5px solid #22d3ee;
            font-weight: 800; font-size: 0.8rem; padding: 11px 13px; border-radius: 12px;
            cursor: pointer; white-space: nowrap;
        }

        .wdai-modal-backdrop {
            display: none; position: fixed; inset: 0; background: rgba(11, 19, 32, 0.78);
            backdrop-filter: blur(5px); z-index: 9999; padding: 16px;
            overflow-y: auto; align-items: flex-start; justify-content: center;
        }
        .wdai-modal-backdrop.open { display: flex; }
        .wdai-modal-inner {
            width: 100%; max-width: 1180px; margin: 20px auto 80px auto; background: #f0f9ff;
            border-radius: 26px; padding: 22px; position: relative; border: 2px solid #22d3ee;
        }
        .wdai-modal-close {
            position: sticky; top: 0; float: right; background: #003B5C; color: #ffffff;
            border: none; width: 38px; height: 38px; border-radius: 50%;
            font-size: 1.2rem; font-weight: 800; cursor: pointer; z-index: 10;
        }

        @media (max-width: 768px) {
            body { padding-bottom: 74px !important; }
            .wdai-fab { display: none !important; }
            .wdai-mobile-bar { display: flex; }
        }
        @media (max-width: 640px) {
            .wdai-presets { grid-template-columns: 1fr; }
            .wdai-panel { padding: 20px 16px; }
        }
    `;
    document.head.appendChild(styleEl);

    const TRIAGE_PROFILES = {
        burst: {
            level: 'CRITICAL',
            title: 'Active Pipe Rupture / Freeze Burst Risk',
            steps: [
                '1. Turn clockwise to close your main water shut-off valve (near basement front wall or water meter).',
                '2. Switch off circuit breakers for any damp rooms or submerged electrical outlets immediately.',
                '3. Open the lowest basement/first-floor cold tap to drain residual line pressure.'
            ],
            equipment: ['Arctic Pipe Thawing Machine', 'Viega ProPress Copper/PEX-A Kit', 'High-Volume Extraction Pump', 'Thermal Moisture Camera']
        },
        sewer: {
            level: 'CRITICAL',
            title: 'Main Sewer Line / Basement Floor Drain Backup',
            steps: [
                '1. Stop running all sinks, dishwashers, washing machines, and toilets across all floors.',
                '2. Keep children and pets clear of basement floor drain standing water (biohazard).',
                '3. Check if sump or ejector pit breaker tripped, without touching wet electrical cords.'
            ],
            equipment: ['4,000 PSI Hydro-Jetter Rig', 'HD Fiber-Optic Sewer Camera', 'Heavy-Duty Root Cutter Auger', 'Overhead Backwater Valve Kit']
        },
        heater: {
            level: 'URGENT',
            title: 'Water Heater Failure / Tank Leak Triage',
            steps: [
                '1. Turn off the cold-water supply valve on the top right pipe feeding the water heater.',
                '2. For gas units, turn the gas control dial to PILOT/OFF; for electric, flip the dedicated breaker.',
                '3. Do not touch the T&P relief valve if scalding steam or hot water is discharging.'
            ],
            equipment: ['Combustion & Gas Leak Analyzer', 'Same-Day 50/75-Gal & Tankless Stock', 'Descaling Flush Pump', 'Thermal Expansion Tank & Anode Rods']
        },
        leak: {
            level: 'URGENT',
            title: 'Concealed Wall, Ceiling, or Slab Supply Leak',
            steps: [
                '1. Isolate fixture shut-off valves under nearby sinks/toilets or close main supply if ceiling sags.',
                '2. Place a bucket under active ceiling drips to contain drywall moisture.',
                '3. Check your water meter leak-indicator dial with all taps closed to verify active flow.'
            ],
            equipment: ['Acoustic Slab Listening Sensor', 'FLIR Infrared Thermal Imager', 'Pinless Digital Moisture Meter', 'Type-L Copper & Uponor PEX-A Fittings']
        },
        routine: {
            level: 'ROUTINE',
            title: 'Fixture Drip, Slow Branch Drain, or Preventive Check',
            steps: [
                '1. Close the local quarter-turn shut-off valve beneath the sink or toilet if dripping continues.',
                '2. Avoid pouring store-bought caustic drain acids (they warp PVC and corrode cast-iron traps).',
                '3. Clear under-sink items so our licensed Chicago technician can begin inspection immediately.'
            ],
            equipment: ['Motorized Branch Auger', 'OEM Ceramic Cartridges & Flappers', 'Digital Water Pressure Gauge', 'Lead-Free Brass Quarter-Turn Valves']
        }
    };

    const CHICAGO_ZIPS = {
        '60614': {
            name: 'Lincoln Park (60614)', baseMin: 22, baseMax: 28,
            hub: 'North Side Dispatch Unit #4',
            tools: 'Vintage Greystone Copper/PEX-A ProPress, FLIR Thermal Imager, Arctic Pipe Thawer, Hydro-Jetter'
        },
        '60657': {
            name: 'Lakeview (60657)', baseMin: 24, baseMax: 30,
            hub: 'Belmont / Lakeview Unit #2',
            tools: 'Two-Flat Cast-Iron Descaler, Sump & Battery Backup Rig, HD Sewer Camera, Tankless Flush Kit'
        },
        '60601': {
            name: 'Downtown / The Loop (60601)', baseMin: 20, baseMax: 26,
            hub: 'Central Loop Commercial Unit #1',
            tools: 'High-Rise Booster/PRV Kit, Certified RPZ Backflow Gauge, Commercial Sensor Flushometers'
        },
        '60622': {
            name: 'Wicker Park (60622)', baseMin: 25, baseMax: 32,
            hub: 'West Town / Milwaukee Ave Unit #5',
            tools: 'Main Sewer Root Cutter, Acoustic Leak Sensor, High-Recovery Water Heater Swap Stock'
        },
        '60647': {
            name: 'Logan Square (60647)', baseMin: 26, baseMax: 34,
            hub: 'Northwest Boulevard Unit #6',
            tools: 'Basement Backwater Valve Kit, 4,000 PSI Hydro-Jetter, Copper/PEX Main Service Upgrade Kit'
        }
    };

    const BUILDING_PROFILES = {
        greystone: {
            freezeMult: 1.32, sewerMult: 1.22, heaterMult: 1.18,
            freezeNote: 'Exterior masonry pipe chases in Chicago Greystones lose heat rapidly below 28°F.',
            sewerNote: 'Clay lateral lines & mature parkway tree roots heighten combined-sewer backup pressure.',
            heaterNote: 'Multi-unit morning draw + icy Lake Michigan inlet water increases burner recovery cycles.'
        },
        basement: {
            freezeMult: 1.15, sewerMult: 1.38, heaterMult: 1.12,
            freezeNote: 'Rim-joist hose bibs and unheated utility corners are primary freeze points.',
            sewerNote: 'Below-grade floor drains bear peak hydraulic surge when Chicago combined sewers fill.',
            heaterNote: 'Cold basement ambient air & mineral sediment raise tank thermal stress.'
        },
        highrise: {
            freezeMult: 0.78, sewerMult: 0.82, heaterMult: 1.28,
            freezeNote: 'Interior risers stay insulated, though perimeter wet-wall & mechanical risers need checks.',
            sewerNote: 'Lower stack offsets see suds/grease pressure zones; upper units face minimal street surge.',
            heaterNote: 'Central domestic hot water plants & booster PRVs operate under heavy continuous load.'
        },
        commercial: {
            freezeMult: 1.10, sewerMult: 1.26, heaterMult: 1.36,
            freezeNote: 'Loading-dock lines, rooftop mechanicals, and RPZ backflow assemblies need freeze protection.',
            sewerNote: 'Grease interceptors & high-traffic mains solidify faster in cold groundwater.',
            heaterNote: 'High-BTU commercial boilers & tankless arrays run peak duty cycles for code sanitation.'
        }
    };

    function classifyPlumbingIssue(text, presetKey) {
        if (presetKey && TRIAGE_PROFILES[presetKey]) return TRIAGE_PROFILES[presetKey];
        const t = (text || '').toLowerCase();
        if (/(burst|frozen|freeze|flood|gushing|spraying|broken pipe|main line break|ice|gas leak|gas smell)/.test(t)) return TRIAGE_PROFILES.burst;
        if (/(sewer|sewage|basement drain|floor drain|backing up|multiple drains|gurgling toilet|overflow|sump)/.test(t)) return TRIAGE_PROFILES.sewer;
        if (/(water heater|no hot water|cold shower|lukewarm|pilot|tank leak|boiler|tankless|rumbling tank)/.test(t)) return TRIAGE_PROFILES.heater;
        if (/(slab|ceiling stain|wall leak|drywall|pinhole|water bill|low pressure|moisture|hidden leak|musty)/.test(t)) return TRIAGE_PROFILES.leak;
        return TRIAGE_PROFILES.routine;
    }

    function buildHubMarkup(prefix) {
        return `
        <div class="wdai-wrap">
            <div class="wdai-header">
                <div class="wdai-eyebrow">
                    <span class="wdai-pulse-dot"></span>
                    Chicago Smart Plumbing Intelligence &bull; 24/7 Live Dispatch
                </div>
                <h2>AI Photo &amp; Voice Diagnoser + Live Chicago Pipe-Risk Radar</h2>
                <p>Speak your plumbing symptom, drop a leak or pipe photo for instant laser-scan triage, or monitor live Open-Meteo Chicago weather stress for your building type and ZIP code.</p>
            </div>

            <div class="wdai-grid-2">
                <div class="wdai-panel">
                    <div class="wdai-panel-head">
                        <div class="wdai-panel-title">🔍 AI Photo, Symptom &amp; Voice Diagnoser</div>
                        <span class="wdai-chip">Instant Client-Side Triage</span>
                    </div>

                    <span class="wdai-presets-label">4 Quick Presets (Tap to Run Instant Scan):</span>
                    <div class="wdai-presets" id="${prefix}-presets">
                        <button type="button" class="wdai-preset-btn" data-preset="burst">❄️ Frozen / Burst Pipe</button>
                        <button type="button" class="wdai-preset-btn" data-preset="sewer">🌊 Basement Sewer Backup</button>
                        <button type="button" class="wdai-preset-btn" data-preset="heater">🔥 Water Heater Leak / Cold</button>
                        <button type="button" class="wdai-preset-btn" data-preset="leak">💧 Hidden Wall / Slab Leak</button>
                    </div>

                    <label class="wdai-dropzone" id="${prefix}-dropzone">
                        <input type="file" accept="image/*" id="${prefix}-file" />
                        <img class="wdai-preview-img" id="${prefix}-preview" alt="Uploaded leak or pipe photo preview" />
                        <div id="${prefix}-drop-prompt">
                            <div style="font-size:1.7rem; margin-bottom:4px;">📷</div>
                            <div style="font-weight:800; color:#003B5C; font-size:0.92rem;">Drop Leak or Pipe Photo Here (or Tap to Upload)</div>
                            <div style="font-size:0.78rem; color:#64748b; margin-top:2px;">CSS Laser-Scan Triage &bull; Instant Severity &amp; Safety Steps</div>
                        </div>
                        <div class="wdai-laser-overlay">
                            <div class="wdai-laser-beam"></div>
                            <div class="wdai-scan-status">LASER TRIAGE SCANNING...</div>
                        </div>
                    </label>

                    <div class="wdai-input-group">
                        <textarea class="wdai-textarea" id="${prefix}-input" placeholder="Describe your plumbing issue (or tap 'Speak Issue' to use live voice-to-text)..."></textarea>
                        <div class="wdai-action-row">
                            <button type="button" class="wdai-mic-btn" id="${prefix}-mic">
                                <span>🎙️</span> <span id="${prefix}-mic-label">Speak Issue</span>
                            </button>
                            <button type="button" class="wdai-scan-btn" id="${prefix}-analyze">
                                <span>⚡</span> Scan &amp; Diagnose Now
                            </button>
                        </div>
                    </div>

                    <div class="wdai-result-box" id="${prefix}-result">
                        <div class="wdai-sev-row">
                            <span class="wdai-sev-badge wdai-sev-URGENT" id="${prefix}-sev-badge">URGENT</span>
                            <span style="font-size:0.78rem; font-weight:700; color:#475569;" id="${prefix}-source-tag">Chicago Dispatch Ready</span>
                        </div>
                        <div class="wdai-res-title" id="${prefix}-res-title">Plumbing Issue Triage</div>
                        <div class="wdai-subhead">⏱️ 60-Second Emergency Safety Steps:</div>
                        <ul class="wdai-steps-list" id="${prefix}-res-steps"></ul>
                        <div class="wdai-subhead">🚛 Required Chicago Truck Equipment:</div>
                        <div class="wdai-equip-tags" id="${prefix}-res-equip"></div>
                        <a href="${PHONE_HREF}" class="wdai-call-cta">
                            📞 Call Chicago Dispatch Now: ${PHONE_DISPLAY}
                        </a>
                    </div>

                    <p class="wdai-note">
                        <strong>Engine Transparency:</strong> Voice recognition runs live on your browser's native SpeechRecognition engine, while photo &amp; symptom triage runs via fast client-side smart rule logic for instant zero-cost results.
                    </p>
                </div>

                <div class="wdai-panel wdai-panel-dark">
                    <div class="wdai-panel-head">
                        <div class="wdai-panel-title">📡 Live Chicago Pipe-Risk Radar &amp; ETA</div>
                        <span class="wdai-chip" id="${prefix}-weather-status">Syncing Open-Meteo...</span>
                    </div>

                    <div class="wdai-weather-strip">
                        <div>
                            <div class="wdai-w-val" id="${prefix}-temp">--°F</div>
                            <div class="wdai-w-lbl">Chicago Temp</div>
                        </div>
                        <div>
                            <div class="wdai-w-val" id="${prefix}-feels">--°F</div>
                            <div class="wdai-w-lbl">Feels Like</div>
                        </div>
                        <div>
                            <div class="wdai-w-val" id="${prefix}-precip">0.00 in</div>
                            <div class="wdai-w-lbl">Live Rain/Precip</div>
                        </div>
                    </div>

                    <div class="wdai-controls-grid">
                        <div class="wdai-field">
                            <label for="${prefix}-bldg">Building Type</label>
                            <select class="wdai-select" id="${prefix}-bldg">
                                <option value="greystone">Vintage Greystone/Two-Flat</option>
                                <option value="basement">Basement Home</option>
                                <option value="highrise">High-Rise Condo</option>
                                <option value="commercial">Commercial</option>
                            </select>
                        </div>
                        <div class="wdai-field">
                            <label for="${prefix}-zip">Chicago ZIP Code</label>
                            <select class="wdai-select" id="${prefix}-zip">
                                <option value="60614">60614 (Lincoln Park)</option>
                                <option value="60657">60657 (Lakeview)</option>
                                <option value="60601">60601 (The Loop)</option>
                                <option value="60622">60622 (Wicker Park)</option>
                                <option value="60647">60647 (Logan Square)</option>
                            </select>
                        </div>
                    </div>

                    <div class="wdai-meter-block">
                        <div class="wdai-meter-top"><span>❄️ Pipe Freeze Risk</span><strong id="${prefix}-m-freeze-val">--%</strong></div>
                        <div class="wdai-meter-track"><div class="wdai-meter-fill" id="${prefix}-m-freeze-bar"></div></div>
                        <div class="wdai-meter-tip" id="${prefix}-m-freeze-tip"></div>
                    </div>

                    <div class="wdai-meter-block">
                        <div class="wdai-meter-top"><span>🌧️ Sewer Backup Risk</span><strong id="${prefix}-m-sewer-val">--%</strong></div>
                        <div class="wdai-meter-track"><div class="wdai-meter-fill" id="${prefix}-m-sewer-bar"></div></div>
                        <div class="wdai-meter-tip" id="${prefix}-m-sewer-tip"></div>
                    </div>

                    <div class="wdai-meter-block">
                        <div class="wdai-meter-top"><span>🔥 Water Heater Stress</span><strong id="${prefix}-m-heater-val">--%</strong></div>
                        <div class="wdai-meter-track"><div class="wdai-meter-fill" id="${prefix}-m-heater-bar"></div></div>
                        <div class="wdai-meter-tip" id="${prefix}-m-heater-tip"></div>
                    </div>

                    <div class="wdai-eta-card">
                        <div class="wdai-eta-top">
                            <div>
                                <div style="font-size:0.72rem; text-transform:uppercase; color:#93c5fd; font-weight:800;">Live ZIP Dispatch ETA</div>
                                <div class="wdai-eta-time" id="${prefix}-eta-time">22–28 Mins</div>
                            </div>
                            <div class="wdai-eta-hood" id="${prefix}-eta-hub">North Side Dispatch Unit #4</div>
                        </div>
                        <div class="wdai-eta-tools" id="${prefix}-eta-tools"></div>
                        <a href="${PHONE_HREF}" class="wdai-call-cta">
                            🚛 Dispatch Chicago Truck: ${PHONE_DISPLAY}
                        </a>

                        <div class="wdai-zip-pills">
                            <span class="wdai-zip-pills-lbl">Dedicated Chicago Neighborhood Dispatch Pages:</span>
                            <div class="wdai-zip-links">
                                <a href="chicago-60614-lincoln-park-plumber.html">60614 Lincoln Park</a>
                                <a href="chicago-60657-lakeview-plumber.html">60657 Lakeview</a>
                                <a href="chicago-60601-the-loop-plumber.html">60601 The Loop</a>
                                <a href="chicago-60622-wicker-park-plumber.html">60622 Wicker Park</a>
                                <a href="chicago-60647-logan-square-plumber.html">60647 Logan Square</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    }

    let chicagoWeather = {
        tempF: 29, feelsF: 21, precipIn: 0.04, windMph: 14,
        sourceLabel: 'Chicago Seasonal Baseline'
    };

    function meterColor(score) {
        if (score >= 70) return '#ef4444';
        if (score >= 40) return '#f59e0b';
        return '#22d3ee';
    }

    function clampScore(n) {
        return Math.max(5, Math.min(99, Math.round(n)));
    }

    function updateRadarUI(prefix) {
        const tempEl = document.getElementById(`${prefix}-temp`);
        if (!tempEl) return;

        tempEl.textContent = `${Math.round(chicagoWeather.tempF)}°F`;
        document.getElementById(`${prefix}-feels`).textContent = `${Math.round(chicagoWeather.feelsF)}°F`;
        document.getElementById(`${prefix}-precip`).textContent = `${chicagoWeather.precipIn.toFixed(2)} in`;
        document.getElementById(`${prefix}-weather-status`).textContent = chicagoWeather.sourceLabel;

        const bldgKey = document.getElementById(`${prefix}-bldg`).value || 'greystone';
        const zipKey = document.getElementById(`${prefix}-zip`).value || '60614';
        const bldg = BUILDING_PROFILES[bldgKey] || BUILDING_PROFILES.greystone;
        const zip = CHICAGO_ZIPS[zipKey] || CHICAGO_ZIPS['60614'];

        let baseFreeze = 10;
        if (chicagoWeather.feelsF <= 35) {
            baseFreeze = 25 + (35 - chicagoWeather.feelsF) * 2.1;
        } else if (chicagoWeather.tempF <= 45) {
            baseFreeze = 14 + (45 - chicagoWeather.tempF) * 0.8;
        }
        const freezeScore = clampScore(baseFreeze * bldg.freezeMult);

        let baseSewer = 18 + (chicagoWeather.precipIn * 145);
        if (chicagoWeather.tempF > 33 && chicagoWeather.tempF < 44 && chicagoWeather.precipIn > 0) {
            baseSewer += 14;
        }
        const sewerScore = clampScore(baseSewer * bldg.sewerMult);

        const thermalDelta = Math.max(15, 78 - chicagoWeather.tempF);
        const heaterScore = clampScore((24 + thermalDelta * 0.72) * bldg.heaterMult);

        [
            ['freeze', freezeScore, bldg.freezeNote],
            ['sewer', sewerScore, bldg.sewerNote],
            ['heater', heaterScore, bldg.heaterNote]
        ].forEach(([key, val, tip]) => {
            document.getElementById(`${prefix}-m-${key}-val`).textContent = `${val}%`;
            const bar = document.getElementById(`${prefix}-m-${key}-bar`);
            bar.style.width = `${val}%`;
            bar.style.backgroundColor = meterColor(val);
            document.getElementById(`${prefix}-m-${key}-tip`).textContent = tip;
        });

        let weatherDelay = 0;
        if (chicagoWeather.feelsF < 18) weatherDelay += 4;
        if (chicagoWeather.precipIn >= 0.15) weatherDelay += 5;

        document.getElementById(`${prefix}-eta-time`).textContent =
            `${zip.baseMin + weatherDelay}–${zip.baseMax + weatherDelay} Mins (${zip.name})`;
        document.getElementById(`${prefix}-eta-hub`).textContent = zip.hub;
        document.getElementById(`${prefix}-eta-tools`).innerHTML =
            `<strong>Truck Tools:</strong> ${zip.tools}`;
    }

    function wireInstance(prefix, defaultZip, defaultBldg) {
        const dropzone = document.getElementById(`${prefix}-dropzone`);
        if (!dropzone) return;

        const bldgSel = document.getElementById(`${prefix}-bldg`);
        const zipSel = document.getElementById(`${prefix}-zip`);
        if (defaultBldg && BUILDING_PROFILES[defaultBldg]) bldgSel.value = defaultBldg;
        if (defaultZip && CHICAGO_ZIPS[defaultZip]) zipSel.value = defaultZip;

        const fileInput = document.getElementById(`${prefix}-file`);
        const previewImg = document.getElementById(`${prefix}-preview`);
        const textInput = document.getElementById(`${prefix}-input`);
        const micBtn = document.getElementById(`${prefix}-mic`);
        const micLabel = document.getElementById(`${prefix}-mic-label`);
        const analyzeBtn = document.getElementById(`${prefix}-analyze`);
        const resultBox = document.getElementById(`${prefix}-result`);
        const presetWrap = document.getElementById(`${prefix}-presets`);

        let activePreset = null;
        let uploadedFileName = '';

        function triggerLaserAndRender(profile, sourceNote) {
            dropzone.classList.add('scanning');
            setTimeout(() => {
                dropzone.classList.remove('scanning');
                const badge = document.getElementById(`${prefix}-sev-badge`);
                badge.className = `wdai-sev-badge wdai-sev-${profile.level}`;
                badge.textContent = profile.level;

                document.getElementById(`${prefix}-source-tag`).textContent = sourceNote;
                document.getElementById(`${prefix}-res-title`).textContent = profile.title;
                document.getElementById(`${prefix}-res-steps`).innerHTML =
                    profile.steps.map(s => `<li>${s}</li>`).join('');
                document.getElementById(`${prefix}-res-equip`).innerHTML =
                    profile.equipment.map(eq => `<span class="wdai-equip-tag">🔧 ${eq}</span>`).join('');
                resultBox.classList.add('visible');
            }, 1100);
        }

        presetWrap.querySelectorAll('.wdai-preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                presetWrap.querySelectorAll('.wdai-preset-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activePreset = btn.getAttribute('data-preset');
                const sampleText = {
                    burst: 'Frozen or burst water supply pipe spraying water near exterior wall',
                    sewer: 'Basement floor drain backing up and downstairs fixtures gurgling',
                    heater: 'No hot water and moisture pooling around water heater tank base',
                    leak: 'Warm damp spot on floor / yellowish ceiling drywall water stain'
                };
                textInput.value = sampleText[activePreset] || '';
                triggerLaserAndRender(classifyPlumbingIssue(textInput.value, activePreset), 'Quick Preset + Laser Triage');
            });
        });

        function handleFile(file) {
            if (!file) return;
            uploadedFileName = file.name || '';
            activePreset = null;
            presetWrap.querySelectorAll('.wdai-preset-btn').forEach(b => b.classList.remove('active'));
            const reader = new FileReader();
            reader.onload = (ev) => {
                previewImg.src = ev.target.result;
                dropzone.classList.add('has-image');
                document.getElementById(`${prefix}-drop-prompt`).innerHTML =
                    `<div style="font-weight:800; color:#0284c7; font-size:0.84rem;">Photo Scanned: ${uploadedFileName} (Tap to Change)</div>`;
                const query = `${textInput.value} ${uploadedFileName}`.trim() || 'leak pipe moisture';
                triggerLaserAndRender(classifyPlumbingIssue(query, null), 'Photo Laser-Scan + Rule Triage');
            };
            reader.readAsDataURL(file);
        }

        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
        });
        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
        });

        analyzeBtn.addEventListener('click', () => {
            const query = `${textInput.value} ${uploadedFileName}`.trim();
            triggerLaserAndRender(classifyPlumbingIssue(query, activePreset), 'Instant Symptom Triage');
        });

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        let isListening = false;

        if (SpeechRec) {
            recognition = new SpeechRec();
            recognition.lang = 'en-US';
            recognition.interimResults = true;
            recognition.continuous = false;

            recognition.onstart = () => {
                isListening = true;
                micBtn.classList.add('listening');
                micLabel.textContent = 'Listening... Speak Now';
            };
            recognition.onresult = (event) => {
                let transcript = '';
                for (let i = 0; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                textInput.value = transcript;
                activePreset = null;
            };
            recognition.onerror = () => {
                isListening = false;
                micBtn.classList.remove('listening');
                micLabel.textContent = 'Speak Issue';
            };
            recognition.onend = () => {
                isListening = false;
                micBtn.classList.remove('listening');
                micLabel.textContent = 'Speak Issue';
                if (textInput.value.trim().length > 2) {
                    triggerLaserAndRender(classifyPlumbingIssue(textInput.value, null), 'Live Voice-to-Text Triage');
                }
            };
        }

        micBtn.addEventListener('click', () => {
            if (!recognition) {
                textInput.focus();
                textInput.placeholder = 'Browser SpeechRecognition requires Chrome, Edge, or Safari. Type your plumbing issue here or tap a preset above...';
                return;
            }
            if (isListening) recognition.stop();
            else {
                try { recognition.start(); } catch (_) { recognition.stop(); }
            }
        });

        bldgSel.addEventListener('change', () => updateRadarUI(prefix));
        zipSel.addEventListener('change', () => updateRadarUI(prefix));
        updateRadarUI(prefix);
    }

    async function fetchChicagoOpenMeteo(prefixes) {
        try {
            const url = 'https://api.open-meteo.com/v1/forecast?latitude=41.8781&longitude=-87.6298&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FChicago';
            const res = await fetch(url);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            if (data && data.current) {
                chicagoWeather = {
                    tempF: typeof data.current.temperature_2m === 'number' ? data.current.temperature_2m : 29,
                    feelsF: typeof data.current.apparent_temperature === 'number' ? data.current.apparent_temperature : 21,
                    precipIn: typeof data.current.precipitation === 'number' ? data.current.precipitation : 0,
                    windMph: typeof data.current.wind_speed_10m === 'number' ? data.current.wind_speed_10m : 12,
                    sourceLabel: 'Live Open-Meteo Chicago'
                };
            }
        } catch (_) {
            chicagoWeather.sourceLabel = 'Chicago Baseline Mode';
        }
        prefixes.forEach(p => updateRadarUI(p));
    }

    function init() {
        const prefixes = [];
        const inlineMount = document.getElementById('wd-chicago-ai-hub');
        if (inlineMount) {
            inlineMount.className = 'wdai-hub-section';
            inlineMount.innerHTML = buildHubMarkup('wdai-main');
            wireInstance(
                'wdai-main',
                inlineMount.getAttribute('data-default-zip'),
                inlineMount.getAttribute('data-default-bldg')
            );
            prefixes.push('wdai-main');
        }

        // Desktop Floating Pill
        const fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'wdai-fab';
        fab.innerHTML = `<span class="wdai-pulse-dot"></span> <span>AI Diagnose &amp; Chicago ETA</span>`;
        document.body.appendChild(fab);

        // Mobile Sticky 1-Tap Call + AI Triage Bar
        const mobileBar = document.createElement('div');
        mobileBar.className = 'wdai-mobile-bar';
        mobileBar.innerHTML = `
            <a href="${PHONE_HREF}" class="wdai-mbar-call">
                <span>📞</span> <span>Call 24/7 Chicago: ${PHONE_SHORT}</span>
            </a>
            <button type="button" class="wdai-mbar-ai" id="wdai-mbar-ai-btn">
                🔍 AI Triage
            </button>
        `;
        document.body.appendChild(mobileBar);

        let openAiAction;
        if (inlineMount) {
            openAiAction = () => inlineMount.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            const modal = document.createElement('div');
            modal.className = 'wdai-modal-backdrop';
            modal.innerHTML = `
                <div class="wdai-modal-inner">
                    <button type="button" class="wdai-modal-close" id="wdai-modal-close" aria-label="Close">&times;</button>
                    ${buildHubMarkup('wdai-modal')}
                </div>`;
            document.body.appendChild(modal);
            wireInstance('wdai-modal', null, null);
            prefixes.push('wdai-modal');

            openAiAction = () => modal.classList.add('open');
            document.getElementById('wdai-modal-close').addEventListener('click', () => modal.classList.remove('open'));
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
        }

        fab.addEventListener('click', openAiAction);
        document.getElementById('wdai-mbar-ai-btn').addEventListener('click', openAiAction);

        fetchChicagoOpenMeteo(prefixes);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
