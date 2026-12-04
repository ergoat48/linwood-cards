/* Linwood Plant Card v4.4.0 — illustrated plant-care tracker for the Plant Care page.
 * v4.4.0: tap a Watering (or Fresh water) tracker anywhere but its buttons to open its history popup: last watered,
 *         learned dry-down time, next soil check and number logged; a bar chart of the days between waterings against
 *         the typical line and check window (bright = the gaps the rhythm is learned from, the striped bar = the gap
 *         still running); average, range, pace per month, consistency and trend; and every watering newest first with
 *         the gap before it — unusually short or long gaps flagged (a double log, a missed one) and a two-tap remove —
 *         plus the "Still moist" soil checks HA's history still holds. Water-kept plants show their recent water changes.
 * v4.3.0: `agenda: false` hides the Due today / week-ahead section. New custom:linwood-plant-pills — Due today, next up
 *         and season as Home-header-style pills for beside the Plant Care title (tap to jump to the plant).
 * v4.2.0: a Water ring beside the Feed ring under each drawing (days to the next soil check — learned or care-guide —
 *         or to the next water change), and Watering / Fresh water / Feeding share one tracker layout: status line,
 *         one line of detail, a badge (typical days / learning, cycle, dose) and the same buttons — log it now
 *         (+ Still moist when a soil check is due), Yesterday, pick a date. The Last fed / Next feed / Dose boxes
 *         fold into the Feeding tracker. Watering gains Yesterday; fresh water gains Yesterday and a date picker.
 * v4.1.0: back to the 3.x sizes (250 px drawings, 46 px buttons, roomier tiles — ~3 across on a desktop, 2 on a
 *         tablet, one on a phone) with the 4.0 layout; the agenda and grow-lights panel are scaled to match.
 * v4.0.1: tiles keep their natural height in the carousel; shorter "d ago" wording.
 * v4.0.0: one full-width card, sized to see more without scrolling.
 *         · Grow lights live inside the card (`lights_panel:` — same keys as the Grow Lights card): schedule bar and
 *           Auto/Paused chip, one tap per light (Side light, Mantel bars), Fix when a level is wrong, and a Brightness
 *           drawer with the per-bar sliders + Apply. The separate Grow Lights card is no longer needed (still works).
 *         · The four stat tiles are gone. "Due today" stays (count + one chip per task, feeding, soil check or water
 *           change); next to it is the week ahead — every feeding, soil check and water change due in the next six
 *           days, grouped by day (days with nothing are left out). Season is a small pill.
 *         · Plants scroll sideways (scroll-snap carousel, ~4 across on a desktop, one-and-a-bit on an iPhone). The chip
 *           row above it, grouped by light, jumps to a plant and highlights the ones in view; ‹ › arrows on desktop.
 *           The light filter row is gone (the chips are grouped by light instead).
 *         · Smaller tiles: 150 px drawing, compact facts and buttons; a plant's light row only shows when something's
 *           wrong with its light; the care guide, schedule, light position and watering gaps open in a popup.
 *         · On phones the grow-lights panel sits below the plants.
 * v3.8.1: every soil check now counts toward the action counts (header "things to do", Due today, Needs-you chips and
 *         the sidebar badge) — including pots still learning their dry-down time, which follow the care guide's
 *         `check` cadence. Before, only learned pots counted, so the counts showed feedings and water changes only.
 * v3.8.0: grouped RF lights. A Grow Lights entry with `bars:` (both SANSI mantel bars, plugs on 24/7, switched together
 *         over RF) renders as one row: one tap runs its power_script, each bar's wattage / level vs. target, one Fix
 *         button, "Adjusting…" while its scripts run, "No power" if either plug is cut, and a warning when one bar is
 *         dark while the other is lit. Brightness sliders (25 % steps) per bar; moving one away from the saved target
 *         shows Apply / Cancel, and Apply sends every bar's level to `levels_script` in one run. LinwoodLightState
 *         understands groups.
 * v3.7.0: grow lights learn how they're switched. `control: rf` lights (the right mantel bar) keep their plug powered
 *         and are turned on/off over RF, so "on" now means the bar is drawing power and plug-on-but-dark is a normal
 *         Off. Tapping one runs its `power_script` (on/off) instead of cutting the plug; a wrong level shows a Fix
 *         button for its `fix` script, and "Adjusting…" while either script runs. A cut plug reads "No power".
 *         Plug lights can name a `boot_level` (the level they power up at) so their warnings say to switch them off
 *         and on rather than use the shared remote. Grow Lights card: optional `master` switch row ("All grow lights").
 * v3.6.1: history range switch gains a 12 h view (ticks every 2 h); range buttons tighten on phones to fit.
 * v3.6.0: watering log for soil plants. A plant with `watering:` gets a Watering row — Watered, Still moist, log
 *         another date (10 s undo), how long since the last watering and a strip of the days between recent
 *         waterings. Once `learn` gaps are logged (default 3, so 4 waterings) the plant's typical dry-down time is the
 *         median of its last `window` gaps (6); its check-soil day is typical × `factor` (0.85), and it is "Probably
 *         dry" a day past typical. Until then it shows "Learning n/4" and the care guide's `check` cadence. Dates are
 *         kept in an input_text log written by script.plant_log_watering (HA history only reaches back ~10 days);
 *         "Still moist" stamps an input_datetime and snoozes the plant for `recheck` days. Same rules as the "Plant
 *         watering reminders" automation. Plants whose soil check is due count in the header, the Needs-you chips and
 *         the sidebar badge (3.8.1: learning pots count too). The humidifier popup now stays inside the iPhone safe area (status bar / home indicator),
 *         so the separate Safe Area add-on stands down.
 * v3.5.4: redrawn Monstera (heart-shaped leaves with splits and holes, held out on arching petioles, one new uncut leaf)
 *         and Lemon Lime (two woody canes rising out of the pot, crowned with arching striped leaves).
 * v3.5.3: history range switch gains a 3 h view (hourly ticks).
 * v3.5.2: humidifier popup shows when the humidity and temperature readings last reported ("Reported 3 min ago"),
 *         amber after `stale_minutes` (default 120) or when the sensor is offline.
 * v3.5.0: tapping a plant's humidifier row opens a popup: live humidity + temperature, a big On/Off button, an Auto
 *         switch (the humidifier automation) and 24 h / 3 day / 7 day history charts — target band, shaded spans where
 *         the humidifier ran, hover/drag readout, total run time, share of time humid enough. humidifier keys added:
 *         temperature, automation, temp_low / temp_high, history_humidity, since + since_label (dims readings taken
 *         before the sensor was moved to the plant).
 * v3.4.0: several grow lights. Each lit plant names its light (`light:`) and gets a live light row (on / off / offline,
 *         wattage, estimated brightness vs. its target, height above the plant); its beam and pill follow that light only.
 *         Plants that just moved under a light show "Settling in" for `settle_days` (from a `moved` input_datetime) and
 *         aren't due for food until then. Optional humidifier row per plant. Adds custom:linwood-grow-lights-card.
 * v3.3.0: standardized Care guide in the drawer — three tappable labels (soil dry before watering · light level ·
 *         tap-water sensitivity 1–5, each with its explanation) and the same six steps for every plant
 *         (Water · Light · Climate · Feeding · Grooming · Watch for). Optional `hold` text for a paused feeding.
 * v3.2.0: re-renders patch the DOM in place (LinwoodMorph) instead of replacing it — fixes the iOS jump-to-top on tap.
 * One tile per plant: a drawing of the actual plant (from Ethan's photos) under its grow light or window light,
 * feeding countdown ring, last/next feed, dose, location switch, fresh-water tracking for water-kept plants,
 * quick logging (Feed now / Yesterday / pick a date, 10 s undo) and per-plant care guide.
 * Schedules are season- and location-aware and match the "Plant care reminders" automation.
 *
 * type: custom:linwood-plant-card
 * title: Plant care
 * growing_months: [3, 4, 5, 6, 7, 8, 9]
 * lit_locations: [Mantel]
 * settle_days: 14                                 # no feeding for this long after a plant moves under a light
 * water_learning:                                 # optional; these are the defaults
 *   script: script.plant_log_watering             # adds / removes one date in a plant's watering log
 *   learn: 3                                      # gaps needed before the plant's own rhythm is used
 *   window: 6                                     # most recent gaps the median is taken over
 *   factor: 0.85                                  # check-soil day = typical × factor
 *   recheck: 2                                    # days "Still moist" snoozes a plant
 * grow_lights:                                    # (or the old single `grow_light: switch.x`)
 *   - id: left
 *     entity: switch.living_room_mantle_left_grow_light
 *     name: Left bar
 *     power: sensor.living_room_mantle_left_grow_light_power   # optional: wattage → estimated brightness
 *     target: input_select.mantel_left_bar_brightness         # optional: 25% / 50% / 75% / 100%
 *     full_watts: 35                                          # draw at 100 %
 *     height: 36                                              # light face, inches above the shelf
 *     note: Own light beside the mantel                       # shown when there is no height
 *     boot_level: 100                                         # optional: level it comes up at when its plug turns on
 *   - id: right                                               # an RF-switched light: plug stays on, on/off over RF
 *     entity: switch.mantle_right_grow_light                  #   its plug (must stay on so the bar hears RF)
 *     control: rf
 *     power: sensor.mantle_right_grow_light_power             #   required for rf: on/off is read from the draw
 *     power_script: script.mantel_right_bar_power             #   called with variables { power: on | off }
 *     fix: script.mantel_right_bar_fix                        #   optional: Fix button when the level is wrong
 * plants:
 *   - entity: input_datetime.plant_fed_monstera        # last feeding (a date before 2001 = never)
 *     location: input_select.plant_location_monstera  # optional
 *     light: left                                     # which grow light it sits under when its location is lit
 *     top: 25                                         # optional: plant top above the shelf (inches, riser included)
 *     riser: 4                                        # optional
 *     moved: input_datetime.plant_moved_monstera      # optional: date it last moved (starts the settle period)
 *     humidifier: { entity: switch.humidifier, power: sensor.humidifier_power, humidity: sensor.x, low: 55, high: 60 }
 *     watering:                                       # optional, soil plants: learn the watering rhythm
 *       log: input_text.plant_water_log_monstera      #   comma-separated YYYY-MM-DD dates, oldest first
 *       checked: input_datetime.plant_soil_checked_monstera   # "Still moist" date (date-only)
 *       check: 7                                      #   care-guide check cadence (days) used while learning
 *     name: Monstera
 *     species: Monstera deliciosa
 *     art: monstera            # monstera | starlight | rubber | lemonlime | calathea | peacelily (else icon)
 *     color: '#22c55e'
 *     dose: ¼ tsp per 1.5 L
 *     every: { growing: 21, lit: 35, rest: 60 }        # days; 0 = no feeding
 *     hold: Feed after potting                          # optional: shown instead of "Paused" when every = 0
 *     water: { entity: input_datetime.plant_water_changed_x, every: 7 }   # optional: water changes for water-kept plants
 *     guide:
 *       dry:   { pct: 33, label: Top ⅓, sub: ≈ 2–3 in, tip: '…', rest: { pct: 50, label: Top ½, sub: '…', tip: '…' } }
 *              # or { mode: water, label: In water, sub: '…', tip: '…' } for plants kept in water
 *       light: { level: 3, label: Bright indirect, note: '…' }     # 1 low · 2 medium · 3 bright indirect · 4 bright + some sun
 *       tap:   { score: 5, note: '…' }                            # 1 tap is fine … 5 distilled / RO / rain only
 *       steps: { water: '…', light: '…', climate: '…', feed: '…', groom: '…', watch: '…' }
 *     care: [ 'Short tip' ]     # legacy list, used only when there is no guide
 * lights_panel:                                   # optional (4.0): built-in grow-lights panel — keys as the Grow Lights card
 *   schedule: automation.living_room_grow_light_schedule
 *   on_hour: 8
 *   off_hour: 20
 *   lights: [ { id: side, entity: switch.x, … }, { id: mantel, name: Mantel bars, power_script, fix, levels_script, bars: […] } ]
 * Also exposes window.LinwoodPlantSummary(hass) → { due, overdue, total } for the Linwood sidebar.
 *
 * type: custom:linwood-grow-lights-card               # every grow light in one panel: schedule bar, toggles, watts, brightness
 * title: Grow lights
 * schedule: automation.living_room_grow_light_schedule   # optional: Auto / Paused chip (tap twice to change)
 * master: switch.grow_lights                          # optional: "All grow lights" row that switches everything
 * lights:                                             # a grouped RF entry: several bars switched together over RF
 *   - id: mantel
 *     name: Mantel bars
 *     power_script: script.mantel_bars_power           # tap → { power: on | off }
 *     fix: script.mantel_bars_fix                      # Fix button when a level is wrong
 *     levels_script: script.mantel_bars_apply_levels   # Apply → { <bar id>: 25|50|75|100, … } in one call
 *     full_watts: 34.2
 *     bars:
 *       - { id: left, name: Left bar, entity: switch.x, power: sensor.x_power, target: input_select.x, height: 36 }
 *       - { id: right, name: Right bar, entity: switch.y, power: sensor.y_power, target: input_select.y, height: 30 }
 * on_hour: 8
 * off_hour: 20
 * lights: [ { entity, name, power, target, full_watts, height, note, plants: 'Starlight Ficus · Rubber Plant' } ]
 *         # each light also takes control / power_script / fix / boot_level, as under grow_lights above
 */
  /* LinwoodMorph — patch live DOM to match new markup instead of replacing it (innerHTML).
   * Replacing recreated every ha-icon, which renders a frame late at zero width: the card briefly shrank and iOS
   * (no scroll anchoring) clamped the page upward — the "jumps to the top when I tap" bug. Shared by every Linwood card. */
  const LwMorph = (() => {
    if (window.LinwoodMorph && window.LinwoodMorph.v >= 2) return window.LinwoodMorph;
    const syncAttrs = (f, t) => {
      for (const a of Array.from(f.attributes)) if (!t.hasAttribute(a.name)) f.removeAttribute(a.name);
      for (const a of Array.from(t.attributes)) if (f.getAttribute(a.name) !== a.value) f.setAttribute(a.name, a.value);
    };
    const syncOne = (f, t, name) => {
      const v = t.getAttribute(name);
      if (f.getAttribute(name) === v) return;
      if (v == null) f.removeAttribute(name); else f.setAttribute(name, v);
    };
    const focused = (el) => { const r = el.getRootNode && el.getRootNode(); return !!r && r.activeElement === el; };
    /* Same kind of node: type + tag, and for elements the first class name (so "dev" matches "dev on"). */
    const cls0 = (n) => (n.getAttribute && (n.getAttribute('class') || '').split(' ')[0]) || '';
    const kind = (a, b) => !!a && !!b && a.nodeType === b.nodeType && a.nodeName === b.nodeName;
    const same = (a, b) => kind(a, b) && (a.nodeType !== 1 || cls0(a) === cls0(b));
    /* Worth looking ahead for an inserted/removed node? Not when the tag matches and only a state class was toggled
     * (class="cur" → class=""), which is a plain update. */
    const differ = (a, b) => !kind(a, b) || (!!cls0(a) && !!cls0(b) && cls0(a) !== cls0(b));
    const nextEl = (n) => { let x = n.nextSibling; while (x && x.nodeType !== 1) x = x.nextSibling; return x; };
    const update = (f, t) => {
      if (f.nodeType !== 1) { if (f.nodeValue !== t.nodeValue) f.nodeValue = t.nodeValue; return; }
      if (f.nodeName === 'HA-ICON') { syncOne(f, t, 'icon'); syncOne(f, t, 'style'); syncOne(f, t, 'class'); return; }
      syncAttrs(f, t);
      morphKids(f, t);
      if (f.nodeName === 'BUTTON') f.disabled = t.hasAttribute('disabled');
      else if (f.nodeName === 'INPUT' && !focused(f)) {
        const v = t.getAttribute('value') || '';
        if (f.value !== v) f.value = v;
        f.checked = t.hasAttribute('checked');
      } else if (f.nodeName === 'SELECT') { const o = t.querySelector('option[selected]'); if (o && f.value !== o.value) f.value = o.value; }
    };
    /* Walks both lists together. When a node appears or disappears (a conditional chip, a status row), it is inserted
     * or removed on its own, so everything after it — and every icon in it — stays put instead of being rebuilt. */
    const morphKids = (from, to) => {
      let f = from.firstChild;
      for (let t = to.firstChild; t; t = t.nextSibling) {
        let guard = 64;
        while (f && differ(f, t) && guard--) {
          const tn = t.nextSibling;
          if (same(f.nextSibling, t) && !same(f, tn)) { const d = f; f = f.nextSibling; from.removeChild(d); continue; }
          if (t.nodeType === 1 && f.nodeType === 1 && same(nextEl(f), t) && !same(f, nextEl(t))) {
            const d = f; f = f.nextSibling; from.removeChild(d); continue;
          }
          break;
        }
        if (!f) { from.appendChild(document.importNode(t, true)); continue; }
        if (!differ(f, t)) { update(f, t); f = f.nextSibling; continue; }
        if (same(f, t.nextSibling) || (t.nodeType === 1 && f.nodeType === 1 && same(f, nextEl(t)))) {
          from.insertBefore(document.importNode(t, true), f); continue;      // t is new: insert, keep f for later
        }
        if (kind(f, t)) { update(f, t); f = f.nextSibling; continue; }
        const n = document.importNode(t, true);
        from.replaceChild(n, f); f = n.nextSibling;
      }
      while (f) { const n = f.nextSibling; from.removeChild(f); f = n; }
    };
    /* Always walks the tree (no string cache): cards also mutate their DOM directly during drags, so the live DOM can
     * differ from the last markup even when the new markup is identical. Unchanged nodes are left alone. */
    const patch = (el, html) => {
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      morphKids(el, tpl.content);
    };
    return (window.LinwoodMorph = { v: 2, patch, morphKids });
  })();
(() => {
/* ---------- plant illustrations — drawn from Ethan's photos (viewBox 0 0 240 200, ground y=188) ---------- */
const lpcRand = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const f1 = (n) => Math.round(n * 10) / 10;
/* point + unit normal on a quadratic Bézier (for leaves drawn along a curved spine) */
const lpcQ = (p0, p1, p2, t) => {
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
  let dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
  return { x, y, nx: -dy, ny: dx };
};

/* white ribbed ceramic planter (rubber plant & lemon lime) */
const lpcRibbed = (id, cx, top, w, h) => {
  const b = w * 0.84, ribs = [];
  for (let i = 1; i < 12; i++) { const t = i / 12; ribs.push(`<path d="M${f1(cx - w / 2 + w * t)} ${top + 6} L${f1(cx - b / 2 + b * t)} ${top + h - 2}"/>`); }
  return `<defs><linearGradient id="${id}-rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9bcc2"/><stop offset=".35" stop-color="#f8f8f6"/><stop offset=".7" stop-color="#e7e7e3"/><stop offset="1" stop-color="#a6a9ae"/></linearGradient></defs>
<path d="M${f1(cx - w / 2)} ${top} L${f1(cx + w / 2)} ${top} L${f1(cx + b / 2)} ${top + h - 3} Q${f1(cx + b / 2)} ${top + h} ${f1(cx + b / 2 - 3)} ${top + h} L${f1(cx - b / 2 + 3)} ${top + h} Q${f1(cx - b / 2)} ${top + h} ${f1(cx - b / 2)} ${top + h - 3} Z" fill="url(#${id}-rb)"/>
<g stroke="#9ca3af" stroke-width=".8" stroke-opacity=".55">${ribs.join('')}</g>
<ellipse cx="${cx}" cy="${top + 0.5}" rx="${f1(w / 2)}" ry="3" fill="#f4f4f2"/><ellipse cx="${cx}" cy="${top + 1}" rx="${f1(w / 2 - 3)}" ry="2.2" fill="#2b1d14"/>`;
};

const LPC_ART = {
  /* Monstera deliciosa (no photo yet) — heart-shaped leaves with deep side splits running out along the veins and a
     row of holes beside the midrib, each held out on a long arching petiole and tipped at the leaf joint; one new,
     uncut leaf in the middle; terracotta pot */
  monstera: () => {
    /* leaf drawn pointing up: joins its petiole at the sinus (0,0), tip at (0,-100) */
    const outline = 'M0 -2 C10 5 28 11 40 2 C54 -9 55 -38 47 -60 C39 -82 18 -97 0 -101 C-18 -97 -39 -82 -47 -60 C-55 -38 -54 -9 -40 2 C-28 11 -10 5 0 -2Z';
    /* splits: a wedge from near the midrib out past the margin, curving toward the tip like the veins */
    const slit = (y, s, reach, w) => {
      const x0 = s * 12, x1 = s * 64, y1 = y - reach, cx = s * 36, cy = y - reach * 0.25;
      return `<path d="M${x0} ${y} Q${cx} ${f1(cy - w * 0.3)} ${x1} ${f1(y1 - w)} L${x1} ${f1(y1 + w)} Q${cx} ${f1(cy + w * 0.5)} ${x0} ${y}Z"/>`;
    };
    const slits = [[-8, 14, 4.2], [-25, 20, 4.6], [-42, 22, 4.6], [-58, 22, 4.2], [-73, 20, 3.6]];
    const holes = [[-14, 2.2, 4.6], [-31, 2.4, 5], [-48, 2.2, 4.6], [-64, 1.8, 3.6]];
    const cuts = slits.map(([y, r, w]) => slit(y, -1, r, w) + slit(y, 1, r, w)).join('')
      + holes.map(([y, rx, ry]) => `<ellipse cx="-9" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(-38 -9 ${y})"/><ellipse cx="9" cy="${y - 2}" rx="${rx}" ry="${ry}" transform="rotate(38 9 ${y - 2})"/>`).join('');
    const veins = slits.map(([y, r]) => {
      const yy = y - 8;
      return `<path d="M0 ${yy + 4} Q-22 ${f1(yy - r * 0.2)} -40 ${f1(yy - r * 0.7)} M0 ${yy + 4} Q22 ${f1(yy - r * 0.2)} 40 ${f1(yy - r * 0.7)}"/>`;
    }).join('');
    const defs = `<defs>
<linearGradient id="lpm-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#14532d"/><stop offset=".55" stop-color="#1c7a3c"/><stop offset="1" stop-color="#2f9e50"/></linearGradient>
<linearGradient id="lpm-y" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f8a3c"/><stop offset="1" stop-color="#7fd07a"/></linearGradient>
<linearGradient id="lpm-st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f6b2c"/><stop offset=".5" stop-color="#5a9a46"/><stop offset="1" stop-color="#2f6b2c"/></linearGradient>
<linearGradient id="lpm-pot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c2d12"/><stop offset=".38" stop-color="#c2410c"/><stop offset=".62" stop-color="#b4400f"/><stop offset="1" stop-color="#6b260f"/></linearGradient>
<clipPath id="lpm-clip"><path d="${outline}"/></clipPath>
<mask id="lpm-cut" maskUnits="userSpaceOnUse" x="-70" y="-110" width="140" height="125"><rect x="-70" y="-110" width="140" height="125" fill="#fff"/><g fill="#000">${cuts}</g></mask>
<g id="lpm-leaf"><path d="${outline}" mask="url(#lpm-cut)" fill="url(#lpm-g)"/>
<g clip-path="url(#lpm-clip)"><g mask="url(#lpm-cut)" fill="none" stroke="#7fcf8a" stroke-opacity=".28" stroke-width="1.1" stroke-linecap="round">${veins}</g>
<path d="M0 -1 Q1 -50 0 -96" fill="none" stroke="#a7e3a4" stroke-opacity=".7" stroke-width="2"/>
<path d="M-30 -30 Q-36 -58 -18 -82" mask="url(#lpm-cut)" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="5" stroke-linecap="round"/></g></g>
<g id="lpm-young"><path d="${outline}" fill="url(#lpm-y)"/>
<path d="M0 -1 L0 -94" stroke="#d9f7c9" stroke-opacity=".7" stroke-width="2"/><path d="M-20 -26 Q-26 -50 -12 -76" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="5" stroke-linecap="round"/></g>
</defs>`;
    /* petiole from the soil to the leaf joint, then the leaf */
    const leaf = ([ax, ay], [cx, cy], rot, s, sx, id, bx) => `<path d="M${120 + bx} 147 Q${cx} ${cy} ${ax} ${ay}" fill="none" stroke="url(#lpm-st)" stroke-width="${f1(2.2 + s * 1.6)}" stroke-linecap="round"/>
<ellipse cx="${ax}" cy="${ay}" rx="${f1(1.6 + s * 1.4)}" ry="${f1(2.4 + s * 1.6)}" fill="#5f9c48" transform="rotate(${rot} ${ax} ${ay})"/>
<use href="#${id}" transform="translate(${ax} ${ay}) rotate(${rot}) scale(${f1(s * sx)} ${s})"/>`;
    const plant = [
      leaf([152, 54], [134, 92], 38, 0.5, 0.82, 'lpm-leaf', 3),        // back right, high, turned away a little
      leaf([92, 62], [110, 98], -46, 0.5, 0.8, 'lpm-leaf', -3),         // back left, high
      leaf([64, 104], [84, 96], -112, 0.56, 1, 'lpm-leaf', -5),          // big left, tipped out and down
      leaf([178, 98], [158, 92], 108, 0.58, 1, 'lpm-leaf', 5),           // big right
      leaf([124, 64], [116, 104], 10, 0.33, 0.92, 'lpm-young', 1),       // new leaf, not split yet
      leaf([92, 132], [100, 128], -148, 0.42, 0.8, 'lpm-leaf', -4),      // low front left, hanging over the rim
      leaf([150, 128], [140, 124], 150, 0.44, 0.75, 'lpm-leaf', 4),      // low front right
    ].join('\n');
    const pot = `<path d="M92 156 L148 156 L142 186 Q141 188 138 188 L102 188 Q99 188 98 186 Z" fill="url(#lpm-pot)"/>
<rect x="88" y="147" width="64" height="10" rx="3" fill="#b45309"/><rect x="88" y="155" width="64" height="2" fill="#7c2d12" opacity=".5"/>
<ellipse cx="120" cy="148" rx="30" ry="2.6" fill="#3b2314"/>`;
    return `${defs}${pot}<g class="sway">${plant}</g>`;
  },

  /* Ficus benjamina 'Starlight' — tall single-stem column, glossy leaves with irregular cream margins,
     bamboo stake, grey speckled planter on a natural-wood base */
  starlight: () => {
    const r = lpcRand(21), back = [], front = [];
    for (let i = 0; i < 72; i++) {
      const y = 20 + Math.pow(r(), 0.75) * 128;
      const spread = 12 + ((y - 20) / 128) * 50;
      const side = r() < 0.5 ? -1 : 1;
      const x = 120 + side * (4 + r() * spread);
      const droop = side * (92 + r() * 58) + (y > 118 ? side * 14 : 0);
      const s = f1(1.15 + r() * 0.45);
      const el = `<use href="#lps-leaf${r() < 0.5 ? 'b' : ''}" transform="translate(${f1(x)} ${f1(y)}) rotate(${Math.round(droop)}) scale(${s})"/>`;
      (r() < 0.4 ? back : front).push(el);
    }
    const speck = Array.from({ length: 26 }, () => `<circle cx="${f1(94 + r() * 52)}" cy="${f1(150 + r() * 28)}" r="${f1(0.5 + r() * 0.6)}"/>`).join('');
    return `<defs><g id="lps-leaf"><path d="M0 0 C5.6 -3.6 6.8 -12 0 -21 C-6.8 -12 -5.6 -3.6 0 0Z" fill="#e6e8a8"/><path d="M0 -.8 C4.6 -4.6 4.4 -9 3 -11.6 C4.4 -14 1.6 -17 0 -19.4 C-3 -16.4 -2.2 -14 -4.2 -11.8 C-5 -8.4 -3.8 -3.6 0 -.8Z" fill="#355f28"/><path d="M0 -1 L0 -19" stroke="#b9cf86" stroke-width=".6"/></g>
<g id="lps-leafb"><path d="M0 0 C5.6 -3.6 6.8 -12 0 -21 C-6.8 -12 -5.6 -3.6 0 0Z" fill="#dfe39a"/><path d="M0 -.8 C3.6 -3.4 5 -7.6 3.4 -10.4 C5.2 -13.8 2 -16.4 0 -19.6 C-2.4 -17 -4.6 -14.4 -3.4 -11.2 C-5.6 -8.4 -3.4 -3.8 0 -.8Z" fill="#2f5524"/><path d="M0 -1 L0 -19" stroke="#b9cf86" stroke-width=".6"/></g>
<linearGradient id="lps-pot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7b7a77"/><stop offset=".4" stop-color="#b3b1ad"/><stop offset=".75" stop-color="#9d9b97"/><stop offset="1" stop-color="#6e6d6a"/></linearGradient>
<linearGradient id="lps-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9824d"/><stop offset=".5" stop-color="#e2b07a"/><stop offset="1" stop-color="#b07a46"/></linearGradient></defs>
<path d="M104 182 L86 52" stroke="#3b2f25" stroke-width="2" stroke-linecap="round"/>
<g class="sway"><g opacity=".72">${back.join('')}</g>
<path d="M120 150 C118 120 124 90 119 60 C116 44 121 30 120 18" fill="none" stroke="#7b6248" stroke-width="2.6" stroke-linecap="round"/>
<g fill="none" stroke="#7b6248" stroke-width="1.1" stroke-linecap="round"><path d="M120 128 Q104 122 92 126"/><path d="M121 112 Q138 104 150 110"/><path d="M119 92 Q104 84 96 86"/><path d="M120 76 Q134 66 144 70"/><path d="M119 54 Q110 44 104 46"/><path d="M120 40 Q130 30 136 30"/></g>
${front.join('')}</g>
<path d="M92 148 L148 148 L147 180 L93 180 Z" fill="url(#lps-pot)"/><g fill="#e7e5e4" opacity=".5">${speck}</g>
<ellipse cx="120" cy="148" rx="28" ry="3.2" fill="#a8a6a2"/><ellipse cx="120" cy="148.6" rx="25" ry="2.3" fill="#2b1d14"/>
<path d="M94 180 L146 180 L144 188 L96 188 Z" fill="url(#lps-wood)"/>`;
  },

  /* Ficus elastica 'Ruby' — dark grey-green leaves mottled with sage, cream-to-blush margins,
     pink midribs, petioles and new-leaf sheath; white ribbed pot */
  rubber: () => {
    const r = lpcRand(9); let n = 0;
    const leaf = (x, y, rot, L, W) => {
      const id = `lpr-c${n++}`;
      const d = `M0 0 C${f1(-W)} ${f1(-L * 0.16)} ${f1(-W * 1.02)} ${f1(-L * 0.8)} 0 ${-L} C${f1(W * 1.02)} ${f1(-L * 0.8)} ${f1(W)} ${f1(-L * 0.16)} 0 0Z`;
      const mot = Array.from({ length: 7 }, () => { const cx = (r() - 0.5) * W * 1.1, cy = -L * (0.12 + r() * 0.75), w = 4 + r() * 7; return `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(w)}" ry="${f1(1.6 + r() * 2.2)}" transform="rotate(${Math.round((r() - 0.5) * 60)} ${f1(cx)} ${f1(cy)})"/>`; }).join('');
      const edge = Array.from({ length: 5 }, () => { const t = 0.15 + r() * 0.7, sd = r() < 0.5 ? -1 : 1; return `<ellipse cx="${f1(sd * W * 0.92 * Math.sin(Math.PI * t))}" cy="${f1(-L * t)}" rx="${f1(3 + r() * 4)}" ry="${f1(6 + r() * 8)}"/>`; }).join('');
      return `<g transform="translate(${x} ${y}) rotate(${rot})"><clipPath id="${id}"><path d="${d}"/></clipPath>
<path d="${d}" fill="url(#lpr-g)"/><g clip-path="url(#${id})"><g fill="#8fa48c" opacity=".55">${mot}</g><g fill="#e8c9b4" opacity=".9">${edge}</g><path d="${d}" fill="none" stroke="#e7a596" stroke-width="2.2"/></g>
<path d="M0 -1 L0 ${-L + 3}" stroke="#e98b86" stroke-width="1.3"/>
<path d="M${f1(-W * 0.4)} ${f1(-L * 0.3)} Q${f1(-W * 0.55)} ${f1(-L * 0.55)} ${f1(-W * 0.25)} ${f1(-L * 0.8)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity=".13" stroke-linecap="round"/></g>`;
    };
    return `<defs><linearGradient id="lpr-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f6552"/><stop offset=".55" stop-color="#33473a"/><stop offset="1" stop-color="#26332b"/></linearGradient></defs>
<g class="sway"><path d="M120 152 C119 124 122 92 121 34" fill="none" stroke="#a46f62" stroke-width="3.6" stroke-linecap="round"/>
<g stroke="#e58f88" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M120 140 Q110 138 102 134"/><path d="M121 124 Q132 121 140 116"/><path d="M121 104 Q112 100 106 94"/><path d="M121 84 Q130 80 136 74"/><path d="M121 64 Q115 60 112 54"/></g>
${leaf(102, 134, -66, 42, 19)}${leaf(140, 116, 58, 50, 22)}${leaf(106, 94, -40, 52, 22)}${leaf(136, 74, 30, 50, 21)}${leaf(112, 54, -14, 46, 19)}
<path d="M121 40 C117 30 118 16 122 6 C126 16 126 30 121 40Z" fill="#e8807c"/><path d="M122 8 L121 38" stroke="#fecdd3" stroke-width=".8" opacity=".7"/></g>
${lpcRibbed('lpr', 120, 152, 52, 36)}`;
  },

  /* Dracaena fragrans 'Lemon Lime' — two woody canes (leaf-scar rings) rising out of the pot, each crowned with a
     spiral of long arching straps: dark-green centre with grey-green pinstripes, a fine white stripe and a broad lime
     edge. The older, lower leaves splay out and droop at the tips; the newest stand upright. Small white ribbed pot */
  lemonlime: () => {
    const r = lpcRand(14);
    const strap = (bx, by, ang, L, W, droop) => {
      const a = (ang * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a);
      const p0 = [bx, by], p1 = [bx + dx * L * 0.55, by + dy * L * 0.55], p2 = [bx + dx * L, by + dy * L + droop];
      const N = 18, pts = [];
      for (let i = 0; i <= N; i++) { const t = i / N; pts.push({ t, ...lpcQ(p0, p1, p2, t) }); }
      const w = (t) => W * (0.5 + 0.5 * Math.min(1, t / 0.22)) * (1 - Math.pow(t, 2.4));
      const band = (k) => {
        const s1 = pts.map((p) => `${f1(p.x + p.nx * w(p.t) * k)} ${f1(p.y + p.ny * w(p.t) * k)}`);
        const s2 = pts.slice().reverse().map((p) => `${f1(p.x - p.nx * w(p.t) * k)} ${f1(p.y - p.ny * w(p.t) * k)}`);
        return `M${s1.join(' L')} L${s2.join(' L')}Z`;
      };
      const line = (k) => `M${pts.slice(1, N - 1).map((p) => `${f1(p.x + p.nx * w(p.t) * k)} ${f1(p.y + p.ny * w(p.t) * k)}`).join(' L')}`;
      return `<path d="${band(1)}" fill="#c6e43f"/><path d="${band(0.62)}" fill="#f3f4ea"/><path d="${band(0.5)}" fill="#29473a"/>
<path d="${line(0.22)} ${line(-0.22)}" fill="none" stroke="#98ae9c" stroke-width=".7"/>`;
    };
    const cane = (x0, top, lean, n, Lmin, Lmax) => {
      const y0 = 152, x1 = x0 + lean;
      const scars = Array.from({ length: Math.floor((y0 - top - 20) / 5) }, (_, i) => {
        const y = y0 - 4 - i * 5, x = x0 + (lean * (y0 - y)) / (y0 - top);
        return `<path d="M${f1(x - 2.6)} ${y} q2.6 1.4 5.2 0"/>`;
      }).join('');
      const stem = `<path d="M${x0 - 3} ${y0} L${f1(x1 - 2)} ${top + 4} Q${x1} ${top} ${f1(x1 + 2)} ${top + 4} L${x0 + 3} ${y0}Z" fill="url(#lpl-cane)"/>
<g fill="none" stroke="#5c4a36" stroke-width=".8" stroke-opacity=".7">${scars}</g>`;
      const leaves = [];
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1);                                         // 0 = oldest (lowest), 1 = newest (top)
        const y = top + 22 * (1 - k) + 2, x = x1 + (lean * (top + 22 - y)) / 60;
        const side = i % 2 ? 1 : -1, spread = 14 + (1 - k) * 72;      // old leaves splay out, new ones stand up
        const ang = side * spread * (0.75 + r() * 0.35) + (r() - 0.5) * 10;
        const L = Lmin + (Lmax - Lmin) * (1 - Math.abs(k - 0.35)) + r() * 8, W = 5.8 + r() * 1.4;
        const droop = 3 + Math.pow(1 - k, 1.2) * (16 + r() * 16) * Math.min(1, Math.abs(ang) / 60);
        leaves.push({ z: r() < 0.5 ? 0 : 1, g: strap(x, y, ang, L, W, droop) });
      }
      return { stem, back: leaves.filter((l) => !l.z).map((l) => l.g).join(''), front: leaves.filter((l) => l.z).map((l) => l.g).join('') };
    };
    const a = cane(114, 90, -6, 13, 44, 62), b = cane(127, 112, 8, 9, 36, 50);
    return `<defs><linearGradient id="lpl-cane" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b5841"/><stop offset=".45" stop-color="#b59f7c"/><stop offset="1" stop-color="#6b5841"/></linearGradient></defs>
<g class="sway">${a.back}${b.back}${a.stem}${b.stem}${b.front}${a.front}</g>${lpcRibbed('lpl', 120, 150, 46, 38)}`;
  },

  /* Calathea (Goeppertia) — broad leaves banded dark green and lime in feathered stripes,
     one burgundy-backed new leaf; black nursery pot on a white saucer */
  calathea: () => {
    let n = 0;
    const leaf = (bx, by, x, y, rot, s, under) => {
      const id = `lpc-c${n++}`;
      const d = 'M0 0 C-22 -6 -24 -36 0 -52 C24 -36 22 -6 0 0Z';
      const bands = Array.from({ length: 7 }, (_, i) => {
        const yy = -5 - i * 6.6;
        return `<path d="M0 ${f1(yy)} Q-12 ${f1(yy - 2)} -24 ${f1(yy - 11)}" stroke-width="${i % 2 ? 1.1 : 2}"/><path d="M0 ${f1(yy - 1)} Q12 ${f1(yy - 3)} 24 ${f1(yy - 12)}" stroke-width="${i % 2 ? 1.1 : 2}"/>`;
      }).join('');
      const body = under
        ? `<path d="${d}" fill="#7a3324"/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" fill="none" stroke="#c98a5e" stroke-linecap="round" opacity=".75">${bands}</g>`
        : `<path d="${d}" fill="#2f5a2c"/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" fill="none" stroke="#c2d87e" stroke-linecap="round">${bands}</g><path d="${d}" fill="none" stroke="#24461f" stroke-width="2"/>`;
      return `<path d="M${bx} ${by} Q${f1((bx + x) / 2)} ${f1((by + y) / 2 + 6)} ${x} ${y}" fill="none" stroke="#6b4a32" stroke-width="1.5"/><g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}<path d="M0 -1 L0 -50" stroke="#dbe9a8" stroke-width="1.1"/></g>`;
    };
    return `<ellipse cx="120" cy="186" rx="44" ry="5" fill="#e5e7eb"/><ellipse cx="120" cy="185" rx="38" ry="3.4" fill="#f3f4f6"/>
<g class="sway">${leaf(116, 150, 80, 130, -72, 0.78)}${leaf(124, 150, 162, 128, 70, 0.8)}${leaf(118, 150, 90, 98, -40, 0.9)}${leaf(122, 150, 152, 96, 42, 0.92)}${leaf(120, 150, 130, 68, 14, 0.88, true)}${leaf(119, 150, 106, 72, -16, 0.98)}${leaf(121, 150, 142, 80, 26, 0.84)}${leaf(120, 150, 118, 114, -4, 0.72)}</g>
<path d="M96 148 L144 148 L141 182 L99 182 Z" fill="#1c1d20"/><rect x="94" y="146" width="52" height="5" rx="2" fill="#26272b"/>
<rect x="110" y="158" width="20" height="6" rx="1" fill="#f8fafc" opacity=".85"/><path d="M112 160 h16 M112 162 h10" stroke="#9ca3af" stroke-width=".6"/>`;
  },

  /* Spathiphyllum cutting in a glass propagation bulb (round flask, long neck) under a clear cloche */
  peacelily: () => {
    const leaf = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 C13 -12 15 -40 0 -60 C-15 -40 -13 -12 0 0Z" fill="url(#lpp-g)"/><path d="M0 -2 L0 -58" stroke="#bbf7d0" stroke-width=".9" opacity=".55"/><path d="M-3.5 -16 Q-6 -32 -2.5 -46" fill="none" stroke="#fff" stroke-width="1.3" stroke-opacity=".2"/></g>`;
    return `<defs><linearGradient id="lpp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset=".55" stop-color="#16a34a"/><stop offset="1" stop-color="#15803d"/></linearGradient>
<linearGradient id="lpp-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".26"/><stop offset=".22" stop-color="#e0f2fe" stop-opacity=".05"/><stop offset=".8" stop-color="#e0f2fe" stop-opacity=".03"/><stop offset="1" stop-color="#e0f2fe" stop-opacity=".2"/></linearGradient>
<radialGradient id="lpp-water" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d9f99d" stop-opacity=".35"/><stop offset="1" stop-color="#65a30d" stop-opacity=".22"/></radialGradient></defs>
<path d="M84 188 L84 92 Q84 70 106 68 L134 68 Q156 70 156 92 L156 188" fill="url(#lpp-glass)" stroke="rgba(224,242,254,.4)" stroke-width="1.3"/>
<path d="M91 104 L91 176" stroke="#fff" stroke-opacity=".16" stroke-width="2.4" stroke-linecap="round"/>
<g class="sway"><g fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round"><path d="M118 120 Q116 84 100 66"/><path d="M121 120 L122 60"/><path d="M123 120 Q128 86 146 70"/></g>
${leaf(100, 66, -48, 0.72)}${leaf(146, 70, 52, 0.66)}${leaf(122, 60, -2, 0.9)}</g>
<path d="M113 62 L113 134 A27 27 0 1 0 127 134 L127 62" fill="none" stroke="rgba(224,242,254,.55)" stroke-width="1.3"/>
<path d="M114 98 L114 134.5 A26 26 0 1 0 126 134.5 L126 98 Z" fill="url(#lpp-water)"/><path d="M114 98 L126 98" stroke="#d9f99d" stroke-opacity=".6"/>
<ellipse cx="120" cy="62" rx="9.5" ry="2.2" fill="none" stroke="rgba(224,242,254,.6)" stroke-width="1.2"/>
<g fill="none" stroke="#f5f5f4" stroke-width="1" stroke-linecap="round" opacity=".9"><path d="M119 132 q-4 10 -2 18"/><path d="M121 132 q5 8 3 16"/><path d="M120 134 q-1 14 4 26"/><path d="M118 134 q-8 6 -10 12"/></g>
<path d="M104 152 Q108 140 116 138" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>`;
  },
};

/* where the plant lives: grow-light bar & beam, or soft window light through blinds */
const lpcLight = (lit, id, on = true) => (lit && !on
  ? `<rect x="76" y="4" width="88" height="11" rx="5.5" fill="#252931" stroke="#3a3f48"/><rect x="82" y="11" width="76" height="4" rx="2" fill="#3a3f48"/>`
  : lit
  ? `<defs><linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset=".6" stop-color="#fde68a" stop-opacity=".16"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></linearGradient><filter id="${id}-gl" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="3"/></filter></defs>
<polygon class="beam" points="84,14 156,14 214,188 26,188" fill="url(#${id}-beam)"/>
<rect x="76" y="4" width="88" height="11" rx="5.5" fill="#252931" stroke="#3a3f48"/><rect x="82" y="10" width="76" height="7" rx="3.5" fill="#fde68a" filter="url(#${id}-gl)"/><rect x="82" y="11" width="76" height="4" rx="2" fill="#fff7d6"/>`
  : `<defs><linearGradient id="${id}-win" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".14"/><stop offset="1" stop-color="#e0f2fe" stop-opacity="0"/></linearGradient></defs>
<g fill="url(#${id}-win)">${[0, 1, 2, 3, 4, 5].map((i) => `<polygon points="${i * 13},0 ${i * 13 + 8},0 ${i * 13 + 128},188 ${i * 13 + 112},188"/>`).join('')}</g>`);

/* ---------- care guide scales (light bands after Clemson HGIC 1450; 1 ft-c ≈ 10.76 lux) ---------- */
const LPC_LIGHT = [null,
  { name: 'Low', fc: '75–200 ft-c', lux: '≈ 800–2,150 lux', where: 'Several feet back from an east window, or near a north window.' },
  { name: 'Medium', fc: '200–500 ft-c', lux: '≈ 2,150–5,400 lux', where: 'Within a few feet of an east window, or well back from a west or south one.' },
  { name: 'Bright indirect', fc: '500–1,000 ft-c', lux: '≈ 5,400–10,800 lux', where: 'Close to an east or west window, or behind a sheer on a south one — lots of sky, no harsh midday sun.' },
  { name: 'Bright + some sun', fc: '1,000+ ft-c', lux: '≈ 10,800+ lux', where: 'Right at the brightest window; a few hours of soft morning or late-day sun is welcome.' },
];
const LPC_TAP = [null,
  { name: 'Tap is fine', color: '#4ade80', tip: 'Room-temperature tap water is fine.' },
  { name: 'Mostly fine', color: '#86efac', tip: 'Tap water is fine; flush the pot with plenty of plain water every 3–4 months so fertilizer salts don’t build up.' },
  { name: 'Sensitive', color: '#fbbf24', tip: 'Filtered, distilled or rain water preferred.' },
  { name: 'Very sensitive', color: '#fb923c', tip: 'Use distilled, reverse-osmosis or rain water.' },
  { name: 'Extreme', color: '#f87171', tip: 'Distilled, RO or rain water only.' },
];
const LPC_TAP_FOOT = 'Letting tap water sit removes free chlorine, not fluoride — and pitcher (carbon) filters don’t remove fluoride either.';
const LPC_STEPS = [
  ['water', 'Water', 'mdi:watering-can-outline'],
  ['light', 'Light', 'mdi:white-balance-sunny'],
  ['climate', 'Humidity & temperature', 'mdi:thermometer-water'],
  ['feed', 'Feeding · Miracle-Gro 24-8-16', 'mdi:bottle-tonic-plus-outline'],
  ['groom', 'Grooming', 'mdi:content-cut'],
  ['watch', 'Watch for', 'mdi:magnify-scan'],
];

/* ---------- care model (same rules as the "Plant care reminders" automation) ---------- */
const LPC_STATUS = { overdue: '#f87171', due: '#f5b83d', soon: '#fbbf24', ok: '#4ade80', unlogged: '#9aa0aa', paused: '#94a3b8', settle: '#c4b5fd', missing: '#f87171', checked: '#7dd3fc' };
const LPC_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LPC_NEVER = Date.UTC(2001, 0, 1);
const LPC_STORE = 'linwood-plants-config';

const lpcIv = (v, fb) => { const n = v != null ? Number(v) : NaN; return isFinite(n) ? n : fb; };
const lpcLast = (st) => {
  if (!st) return null;
  const a = st.attributes || {};
  const t = a.timestamp != null ? a.timestamp * 1000 : Date.parse(String(st.state).replace(' ', 'T'));
  return isFinite(t) && t >= LPC_NEVER ? new Date(t) : null;
};
const lpcSince = (d) => { const a = new Date(d); a.setHours(0, 0, 0, 0); const b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((b - a) / 86400000); };
const lpcGrowMonths = (cfg) => (Array.isArray(cfg.growing_months) && cfg.growing_months.length ? cfg.growing_months : [3, 4, 5, 6, 7, 8, 9]).map(Number).filter((n) => n >= 1 && n <= 12).sort((a, b) => a - b);
const lpcSeason = (grow) => (grow.includes(new Date().getMonth() + 1) ? 'growing' : 'rest');
const lpcRange = (g, season) => {
  if (!g.length) return '';
  const first = g[0], last = g[g.length - 1];
  return season === 'growing' ? `${LPC_MON[first - 1]}–${LPC_MON[last - 1]}` : `${LPC_MON[last % 12]}–${LPC_MON[(first + 10) % 12]}`;
};
const lpcLitNames = (cfg) => (cfg.lit_locations || ['Mantel']).map((s) => String(s).toLowerCase());

/* ---------- grow lights ---------- */
const lpcLights = (cfg) => (Array.isArray(cfg.grow_lights) ? cfg.grow_lights.filter((l) => l && l.entity) : []);
const lpcLightFor = (cfg, p) => {
  const ls = lpcLights(cfg);
  if (ls.length) return ls.find((l) => l.id === p.light) || (ls.length === 1 ? ls[0] : null);
  return cfg.grow_light ? { id: 'grow', entity: cfg.grow_light, name: 'Grow light' } : null;
};
/* Brightness is remote-only, so it is read back from the plug's wattage: nearest of 25 / 50 / 75 / 100 % of the bar's full
 * draw (0 = plug on but the bar is dark). Same bands as the "Mantel Grow Light Brightness Check" automation. */
const LPC_LEVELS = [25, 50, 75, 100];
const lpcLevel = (w, full) => { const r = w / (Number(full) || 35); return r < 0.06 ? 0 : r < 0.375 ? 25 : r < 0.625 ? 50 : r < 0.87 ? 75 : 100; };
/* Two kinds of light:
 *  plug (default) — the plug IS the switch: on = plug on; plug on but no draw = the light is dark when it shouldn't be.
 *  rf             — the plug stays on so the bar can hear RF; on/off happens over RF, so on = drawing power and
 *                   plug-on-but-dark is a normal Off. A cut plug ("No power") means it can't be switched until repowered. */
const lpcRunning = (hass, id) => !!(id && hass && hass.states[id] && hass.states[id].state === 'on');
const lpcLightState = (hass, l) => {
  if (!l) return null;
  const s = hass && hass.states[l.entity];
  const state = s ? s.state : 'missing';
  const pw = l.power && hass ? hass.states[l.power] : null;
  const w = pw ? parseFloat(pw.state) : NaN;
  const watts = isFinite(w) ? w : null;
  const un = state === 'unavailable' || state === 'missing';
  const plug = state === 'on';
  const rf = l.control === 'rf';
  const drawLevel = plug && watts != null ? lpcLevel(watts, l.full_watts) : null;
  const on = rf ? (watts != null ? !!drawLevel : plug) : plug;
  const nopower = rf && state === 'off';
  const busy = rf && (lpcRunning(hass, l.power_script) || lpcRunning(hass, l.fix));
  const settled = !!s && Date.now() - Date.parse(s.last_changed) > 90000;      // give the plug's power reading time to catch up
  // plug lights are judged whenever the plug is on (0 = dark when it shouldn't be); rf lights only while lit
  const level = !l.target ? null : rf ? (on && watts != null ? drawLevel : null) : drawLevel;
  const ts = l.target && hass ? hass.states[l.target] : null;
  const target = ts ? parseInt(ts.state, 10) || null : null;
  const warn = level != null && target != null && level !== target && (rf ? !busy : settled);
  return { l, state, rf, on, un, nopower, busy, watts, level, target, warn };
};
/* status word + the one-line explanation shown under a light (empty when there's nothing to say) */
const lpcLightWord = (s) => (s.un ? 'Offline' : s.nopower ? 'No power' : s.busy ? 'Adjusting' : s.on ? 'On' : 'Off');
const lpcLightMsg = (s) => {
  if (s.un) return 'The plug isn’t responding';
  if (s.nopower) return 'Plug is off, so the bar can’t hear the remote — tap to power it and turn it on';
  if (s.busy) return 'Adjusting over RF…';
  if (!s.warn) return '';
  const l = s.l;
  if (s.rf) return `Reads ≈${s.level}% — should be ${s.target}%${l.fix ? ' · tap Fix' : ''}`;
  if (l.boot_level) return s.level === 0
    ? `Plug is on but the bar is dark — switch it off and on (it comes up at ${l.boot_level}%)`
    : `Reads ≈${s.level}% — ${s.target === l.boot_level ? `switch it off and on to reset it to ${s.target}%` : `should be ${s.target}%`}`;
  return s.level === 0 ? 'Plug is on but the light is dark — press power on its remote' : `Reads ≈${s.level}% — set it to ${s.target}% on the remote`;
};
/* A group of RF bars switched together (plugs on 24/7). Each bar is judged on its own draw; the group is "on" when any
 * bar is lit, busy while any of its scripts run, and warns when a bar is at the wrong level or dark beside a lit one. */
const lpcGroupBars = (g) => (Array.isArray(g.bars) ? g.bars : []).map((b) => ({
  control: 'rf', power_script: g.power_script, fix: g.fix, full_watts: g.full_watts, ...b, _also: g.levels_script,
}));
const lpcGroupState = (hass, g) => {
  const bars = lpcGroupBars(g).map((b) => {
    const s = lpcLightState(hass, b);
    if (lpcRunning(hass, b._also)) s.busy = true, s.warn = false;
    return s;
  });
  const on = bars.some((b) => b.on), busy = bars.some((b) => b.busy);
  const dark = on && !busy ? bars.filter((b) => !b.on && !b.un && !b.nopower) : [];
  dark.forEach((b) => { b.darkBeside = true; });
  const watts = bars.some((b) => b.watts != null) ? bars.reduce((a, b) => a + (b.on && b.watts != null ? b.watts : 0), 0) : null;
  return {
    l: g, group: true, rf: true, bars, on, busy, watts,
    state: bars.map((b) => b.state).join('/'),
    un: bars.length > 0 && bars.every((b) => b.un), someUn: bars.some((b) => b.un),
    nopower: bars.some((b) => b.nopower), warn: !busy && (bars.some((b) => b.warn) || dark.length > 0),
  };
};
const lpcAnyState = (hass, l) => (l && Array.isArray(l.bars) ? lpcGroupState(hass, l) : lpcLightState(hass, l));
const lpcGroupMsg = (s) => {
  if (s.un) return 'The plugs aren’t responding';
  if (s.busy) return 'Adjusting over RF…';
  const out = [];
  s.bars.forEach((b) => {
    const n = b.l.name || b.l.id;
    if (b.un) out.push(`${n}: plug isn’t responding`);
    else if (b.nopower) out.push(`${n}: plug is off — it can’t hear the remote`);
    else if (b.darkBeside) out.push(`${n} is dark`);
    else if (b.warn) out.push(`${n} reads ≈${b.level}%, should be ${b.target}%`);
  });
  return out.length ? out.join(' · ') + (s.l.fix && (s.warn || s.nopower) ? ' · tap Fix' : '') : '';
};
const lpcLightSig = (hass, ls) => ls.map((l) => {
  if (l && Array.isArray(l.bars)) return `[${lpcLightSig(hass, lpcGroupBars(l))}${lpcRunning(hass, l.levels_script) ? 'a' : ''}]`;
  const s = lpcLightState(hass, l); return `${s.state}${s.watts == null ? '-' : Math.round(s.watts)}${s.warn ? '!' : ''}${s.busy ? 'b' : ''}${s.on ? 'o' : ''}${s.target || ''}`;
}).join(',');
const lpcNeeds = (s) => s === 'overdue' || s === 'due';

/* ---------- grow-light controls, shared by the Grow Lights card and the plant card's built-in panel ---------- */
const lpcHl = (x) => new Date(2000, 0, 1, x).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const lpcHs = (x) => new Date(2000, 0, 1, x).toLocaleTimeString([], { hour: 'numeric' });
const lpcFmtMin = (m) => (Math.floor(m / 60) ? `${Math.floor(m / 60)}h ` : '') + `${m % 60}m`;
const lpcCheckLights = (lights, what) => {
  if (!Array.isArray(lights) || !lights.length) throw new Error(`Set "${what}" to a list of grow lights`);
  lights.forEach((l) => {
    if (l && Array.isArray(l.bars)) { if (!l.bars.length || l.bars.some((b) => !b || !b.entity || !b.id)) throw new Error('Each bar in "bars" needs an "id" and an "entity"'); }
    else if (!l || !l.entity) throw new Error('Each light needs an "entity" (or "bars")');
  });
};
/* schedule window, what's on, headline + one-line explanation, total draw */
const lpcSchedule = (hass, c) => {
  const ON = lpcIv(c.on_hour, 8), OFF = lpcIv(c.off_hour, 20);
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  const inWin = mins >= ON * 60 && mins < OFF * 60;
  const L = c.lights.map((l) => lpcAnyState(hass, l));
  const onN = L.filter((s) => s.on).length, unN = L.filter((s) => s.un).length, offN = L.length - onN;
  const sch = c.schedule ? hass.states[c.schedule] : null, auto = !sch || sch.state === 'on';
  const head = !offN ? 'Lights on' : !onN ? (unN === L.length ? 'Plugs offline' : 'Lights off') : `${onN} of ${L.length} on`;
  let sub;
  if (inWin) sub = !offN ? `${lpcFmtMin(OFF * 60 - mins)} of light left · off at ${lpcHl(OFF)}` : `${offN} off during scheduled hours${unN ? ' (offline)' : ' (manual)'} · off at ${lpcHl(OFF)}`;
  else { let u = ON * 60 - mins; if (u <= 0) u += 1440; sub = !onN ? `Resting · on at ${lpcHl(ON)}, in ${lpcFmtMin(u)}` : `${onN} on outside the schedule (manual) · on again at ${lpcHl(ON)}`; }
  if (!auto) sub = `Schedule paused · ${sub}`;
  const total = L.reduce((a, s) => a + (s.on && s.watts != null ? s.watts : 0), 0);
  return { ON, OFF, mins, inWin, L, onN, unN, offN, auto, head, sub, total, bl: (ON / 24) * 100, bw: ((OFF - ON) / 24) * 100, np: (mins / 1440) * 100 };
};
const lpcHaptic = (el, d) => el.dispatchEvent(new CustomEvent('haptic', { detail: d || 'medium', bubbles: true, composed: true }));
/* switch a light (or a group of RF bars). Never cuts an RF light's plug — that resets it to 100 % and it stops hearing
 * the remote; its power script switches it instead. */
const lpcToggleLight = (hass, l) => {
  const st = lpcAnyState(hass, l);
  if (st.un || st.busy) return false;
  if (st.rf) {
    if (!l.power_script) return false;
    hass.callService('script', 'turn_on', { entity_id: l.power_script, variables: { power: st.on ? 'off' : 'on' } });
  } else hass.callService(l.entity.split('.')[0], st.on ? 'turn_off' : 'turn_on', { entity_id: l.entity });
  return true;
};
/* send every bar's level to the group's levels script in one run; pick(bar) → the level chosen on the slider */
const lpcApplyLevels = (hass, l, pick) => {
  if (!l.levels_script) return;
  const variables = {};
  lpcGroupState(hass, l).bars.forEach((b) => { variables[b.l.id] = pick(b) || b.target || 100; });
  hass.callService('script', 'turn_on', { entity_id: l.levels_script, variables });
};
const lpcToggleEntity = (hass, id) => {
  const s = hass.states[id];
  if (!s || s.state === 'unavailable') return false;
  hass.callService(id.split('.')[0], s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: id });
  return true;
};

/* ---------- watering log: learn each pot's dry-down time from the gaps between logged waterings ----------
 * Same rules as the "Plant watering reminders" automation: median of the last `window` gaps once `learn` gaps exist;
 * check-soil day = floor(typical × factor + 0.5); "probably dry" after floor(typical + 0.5) + 1 days. */
const LPC_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const lpcKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const lpcDayOf = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const lpcGap = (a, b) => Math.round((lpcDayOf(b) - lpcDayOf(a)) / 86400000);
const lpcMedian = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return !n ? null : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const lpcLogDates = (st) => String((st && st.state) || '').split(',').map((x) => x.trim()).filter((x) => LPC_DAY_RE.test(x)).sort();
const lpcWaterCfg = (cfg) => {
  const w = (cfg && cfg.water_learning) || {};
  return { script: w.script || 'script.plant_log_watering', learn: Math.max(1, lpcIv(w.learn, 3)), window: Math.max(1, lpcIv(w.window, 6)), factor: lpcIv(w.factor, 0.85), recheck: lpcIv(w.recheck, 2) };
};
const lpcWatering = (hass, cfg, p) => {
  const w = p.watering; if (!w || !w.log) return null;
  const S = lpcWaterCfg(cfg), ls = hass && hass.states[w.log];
  if (!ls) return { w, S, status: 'missing', dates: [], gaps: [], recent: [], learning: true, need: false };
  const dates = lpcLogDates(ls);
  const gaps = dates.slice(1).map((d, i) => lpcGap(dates[i], d));
  const recent = gaps.slice(-S.window);
  const learned = recent.length >= S.learn ? lpcMedian(recent) : null;
  const guide = lpcIv(w.check, null);
  const typical = learned != null ? learned : guide;
  const checkDay = learned != null ? Math.max(1, Math.floor(learned * S.factor + 0.5)) : guide != null ? Math.max(1, guide) : null;
  const today = lpcKey(new Date());
  const last = dates.length ? dates[dates.length - 1] : null;
  const since = last ? lpcGap(last, today) : null;
  const ck = w.checked && hass ? lpcLast(hass.states[w.checked]) : null;
  const ckKey = ck ? lpcKey(ck) : null;
  const snoozed = !!ckKey && !!last && ckKey > last && lpcGap(ckKey, today) < S.recheck;
  let status, left = null;
  if (!last) status = 'unlogged';
  else if (snoozed) status = 'checked';
  else if (checkDay == null || since < checkDay) { status = 'ok'; left = checkDay == null ? null : checkDay - since; }
  else status = learned != null && since > Math.floor(learned + 0.5) + 1 ? 'overdue' : 'due';
  let recheckOn = null;
  if (snoozed) { recheckOn = lpcDayOf(ckKey); recheckOn.setDate(recheckOn.getDate() + S.recheck); }
  const pct = typical && since != null ? Math.min(1, Math.max(0, since / typical)) : 0;
  return { w, S, dates, gaps, recent, learned, guide, typical, checkDay, last, since, status, left, pct, ckKey, recheckOn, today, learning: learned == null, need: lpcNeeds(status) };
};

/* Gaps, averages and judgments for the watering history popup. dates: sorted YYYY-MM-DD. r: { typical, check, dry } in days
 * (check = first day the soil is worth checking, dry = first day it counts as "probably dry"); window = how many recent
 * gaps the rhythm is learned from. A gap is "odd" when it is under half or over 1.8× the median (a double log, a missed one). */
const lpcWaterStats = (dates, r, window) => {
  const gaps = dates.slice(1).map((d, i) => ({ from: dates[i], to: d, d: lpcGap(dates[i], d) }));
  const ds = gaps.map((g) => g.d), n = ds.length;
  const med = lpcMedian(ds);
  gaps.forEach((g, i) => {
    g.win = i >= n - window;
    g.odd = n >= 3 && !!med && (g.d <= med * 0.5 ? 'short' : g.d >= med * 1.8 ? 'long' : false);
    g.k = !r || r.check == null ? null : g.d < r.check ? 'early' : r.dry != null && g.d >= r.dry ? 'late' : 'ok';
  });
  /* average, consistency and trend leave the unusual gaps out, so one double log doesn't swing them */
  const cs = gaps.filter((g) => !g.odd).map((g) => g.d), cn = cs.length;
  const mean = cn ? cs.reduce((a, b) => a + b, 0) / cn : null;
  let steady = null;
  if (cn >= 3) {
    const cm = lpcMedian(cs), k = cm ? lpcMedian(cs.map((d) => Math.abs(d - cm))) / cm : 0;
    steady = k <= 0.15 ? ['Very steady', 'gaps stay close to the median'] : k <= 0.3 ? ['Fairly steady', 'a few days either way'] : ['Varies a lot', 'gaps swing widely'];
  }
  let trend = null;
  if (cn >= 4) {
    const h = Math.min(3, Math.floor(cn / 2)), now = lpcMedian(cs.slice(-h)), before = lpcMedian(cs.slice(-2 * h, -h)), diff = now - before;
    trend = { dir: Math.abs(diff) >= 1.5 && Math.abs(diff) >= before * 0.15 ? (diff > 0 ? 'up' : 'down') : 'flat', diff, h };
  }
  const count = (k) => gaps.filter((g) => g.k === k).length;
  return { gaps, n, med, mean, min: n ? Math.min(...ds) : null, max: n ? Math.max(...ds) : null, steady, trend, early: count('early'), ok: count('ok'), late: count('late'), odd: gaps.filter((g) => g.odd).length };
};

const lpcModel = (hass, cfg, p, season) => {
  const st = hass && hass.states[p.entity];
  const locSt = p.location && hass ? hass.states[p.location] : null;
  const litNames = lpcLitNames(cfg);
  const lit = locSt ? litNames.some((l) => String(locSt.state).toLowerCase().includes(l)) : !!p.lit;
  const e = p.every || {};
  const grow = lpcIv(e.growing, 30), rest = lpcIv(e.rest, 0), litIv = lpcIv(e.lit != null ? e.lit : e.mantel, grow);
  const iv = season === 'growing' ? grow : (lit ? litIv : rest);
  const gl = lit ? lpcLightFor(cfg, p) : null;
  const glSt = gl && hass ? lpcLightState(hass, gl) : null;
  let settle = null;
  if (lit && p.moved && hass) {
    const mv = lpcLast(hass.states[p.moved]), days = lpcIv(cfg.settle_days, 14);
    if (mv && days > 0) { const sn = lpcSince(mv); if (sn < days) settle = { until: new Date(mv.getFullYear(), mv.getMonth(), mv.getDate() + days), left: days - sn, days }; }
  }
  const last = lpcLast(st), since = last ? lpcSince(last) : null;
  let status, left = null, pct = 0;
  if (!st) status = 'missing';
  else if (!iv) status = 'paused';
  else if (settle) { status = 'settle'; left = settle.left; pct = Math.min(1, Math.max(0, 1 - settle.left / settle.days)); }
  else if (!last) status = 'unlogged';
  else {
    left = iv - since; pct = Math.min(1, Math.max(0, since / iv));
    status = left < 0 ? 'overdue' : left === 0 ? 'due' : left <= Math.max(2, Math.round(iv * 0.15)) ? 'soon' : 'ok';
  }
  let water = null;
  if (p.water && p.water.entity) {
    const ws = hass && hass.states[p.water.entity], wiv = lpcIv(p.water.every, 7), wl = lpcLast(ws), wsn = wl ? lpcSince(wl) : null;
    let wst, wleft = null, wpct = 0;
    if (!ws) wst = 'missing'; else if (!wl) wst = 'unlogged';
    else { wleft = wiv - wsn; wpct = Math.min(1, Math.max(0, wsn / wiv)); wst = wleft < 0 ? 'overdue' : wleft === 0 ? 'due' : wleft <= 1 ? 'soon' : 'ok'; }
    water = { entity: p.water.entity, iv: wiv, last: wl, since: wsn, status: wst, left: wleft, pct: wpct };
  }
  const wat = lpcWatering(hass, cfg, p);
  const loc = locSt ? locSt.state : (lit ? 'Grow light' : '');
  return { p, st, locSt, lit, loc, group: gl ? gl.name : loc, gl, glSt, settle, grow, rest, litIv, iv, last, since, status, left, pct, water, wat };
};

/* humidifier next to a plant: running / idle / not running (plug on, no draw — empty tank) / offline */
const lpcHum = (hass, h) => {
  const s = hass && hass.states[h.entity], pw = h.power && hass ? hass.states[h.power] : null, hs = h.humidity && hass ? hass.states[h.humidity] : null;
  const w = pw ? parseFloat(pw.state) : NaN, hum = hs ? parseFloat(hs.state) : NaN;
  const state = s ? s.state : 'missing';
  const settled = !!s && Date.now() - Date.parse(s.last_changed) > 120000;
  const status = state === 'on' ? (isFinite(w) && w < 2 && settled ? 'dry' : 'run') : state === 'off' ? 'idle' : 'un';
  return { status, hum: isFinite(hum) ? Math.round(hum) : null };
};

/* everything due today and over the next six days: feeding, soil checks, water changes (agenda + header pills) */
const lpcEvents = (models) => {
  const out = [];
  const add = (m, day, kind, txt, st) => out.push({ m, day, kind, txt, st, c: LPC_STATUS[st] || '#9aa0aa' });
  models.forEach((m) => {
    if (lpcNeeds(m.status)) add(m, 0, 'feed', m.status === 'overdue' ? `Feed · ${-m.left} d late` : 'Feed', m.status);
    else if (m.status === 'unlogged') add(m, 0, 'feed', 'Log a feeding', 'unlogged');
    else if ((m.status === 'soon' || m.status === 'ok') && m.left > 0 && m.left <= 6) add(m, m.left, 'feed', 'Feed', m.status);
    const w = m.water;
    if (w) {
      if (lpcNeeds(w.status)) add(m, 0, 'water', w.status === 'overdue' ? `Fresh water · ${-w.left} d late` : 'Fresh water', w.status);
      else if (w.status === 'unlogged') add(m, 0, 'water', 'Log a water change', 'unlogged');
      else if ((w.status === 'soon' || w.status === 'ok') && w.left > 0 && w.left <= 6) add(m, w.left, 'water', 'Fresh water', w.status);
    }
    const s = m.wat;
    if (s) {
      if (s.need) add(m, 0, 'soil', s.status === 'overdue' ? 'Probably dry' : 'Check soil', s.status);
      else if (s.status === 'ok' && s.left != null && s.left > 0 && s.left <= 6) add(m, s.left, 'soil', 'Check soil', 'ok');
      else if (s.status === 'checked' && s.recheckOn) { const d = lpcGap(s.today, lpcKey(s.recheckOn)); if (d > 0 && d <= 6) add(m, d, 'soil', 'Recheck soil', 'checked'); }
    }
  });
  const order = { soil: 0, water: 1, feed: 2 };
  return out.sort((a, b) => a.day - b.day || (lpcNeeds(b.st) - lpcNeeds(a.st)) || order[a.kind] - order[b.kind] || a.m.i - b.m.i);
};

/* Shared with the jump bar (and anything else that needs it): is this grow light actually lit? RF lights are judged by
 * their draw, not their always-on plug. Takes one entry of a grow-lights `lights:` list. */
window.LinwoodLightState = lpcAnyState;

/* Shared with the Linwood sidebar: { due, overdue, total } using the last card config seen. */
window.LinwoodPlantSummary = (hass) => {
  let cfg = window.__lpcConfig;
  if (!cfg) { try { cfg = JSON.parse(localStorage.getItem(LPC_STORE) || 'null'); } catch (e) { cfg = null; } }
  if (!cfg || !hass || !Array.isArray(cfg.plants)) return null;
  const season = lpcSeason(lpcGrowMonths(cfg));
  let due = 0, overdue = false;
  cfg.plants.forEach((p) => {
    const m = lpcModel(hass, cfg, p, season);
    if (lpcNeeds(m.status)) due++;
    if (m.water && lpcNeeds(m.water.status)) due++;
    if (m.wat && m.wat.need) due++;
    if (m.status === 'overdue' || (m.water && m.water.status === 'overdue') || (m.wat && m.wat.need && m.wat.status === 'overdue')) overdue = true;
  });
  return { due, overdue, total: cfg.plants.length };
};

/* ---------- humidifier popup: history parsing + chart maths ---------- */
const LPC_HX_RANGES = [[3, '3 h'], [12, '12 h'], [24, '24 h'], [72, '3 days'], [168, '7 days']];
/* HA history rows, compressed (s / lc / lu, epoch seconds) or full (state / last_changed) */
const lpcHxRows = (rows, numeric) => {
  const out = [];
  (rows || []).forEach((e) => {
    const ts = e.lc != null ? e.lc : e.lu;
    const t = ts != null ? ts * 1000 : Date.parse(e.last_changed || e.last_updated);
    const s = e.s != null ? e.s : e.state;
    if (!isFinite(t)) return;
    if (numeric) { const v = parseFloat(s); out.push({ t, v: isFinite(v) ? v : null }); } else out.push({ t, s });
  });
  return out.sort((a, b) => a.t - b.t);
};
/* average into n time buckets so a week of one-minute readings stays light; gaps (unavailable) are kept */
const lpcHxThin = (pts, t0, t1, n) => {
  if (pts.length <= n) return pts;
  const w = (t1 - t0) / n, out = [];
  let k = null, sum = 0, cnt = 0;
  const flush = () => { if (cnt) out.push({ t: Math.max(t0, t0 + (k + 0.5) * w), v: sum / cnt }); sum = 0; cnt = 0; };
  pts.forEach((p) => {
    if (p.v == null) { flush(); k = null; out.push(p); return; }
    const kk = Math.max(0, Math.min(n - 1, Math.floor((p.t - t0) / w)));
    if (kk !== k) { flush(); k = kk; }
    sum += p.v; cnt++;
  });
  flush();
  return out;
};
/* time-weighted low / high / average and share of time at or above a level (each reading holds until the next) */
const lpcHxStats = (pts, t0, t1, from, atLeast) => {
  let lo = Infinity, hi = -Infinity, area = 0, dur = 0, above = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]; if (p.v == null) continue;
    const a = Math.max(p.t, t0, from || 0), b = Math.min(i + 1 < pts.length ? pts[i + 1].t : t1, t1);
    if (b <= a && i + 1 < pts.length) continue;
    lo = Math.min(lo, p.v); hi = Math.max(hi, p.v);
    const d = Math.max(0, b - a); area += p.v * d; dur += d; if (atLeast != null && p.v >= atLeast) above += d;
  }
  return isFinite(lo) ? { lo, hi, avg: dur ? area / dur : lo, above: dur ? above / dur : null } : null;
};
const lpcHxSpans = (rows, t0, t1) => {
  const spans = []; let on = null;
  rows.forEach((r) => {
    if (r.s === 'on' && on == null) on = Math.max(r.t, t0);
    else if (r.s !== 'on' && on != null) { spans.push([on, Math.min(r.t, t1)]); on = null; }
  });
  if (on != null) spans.push([on, t1]);
  return spans.filter(([a, b]) => b > a);
};
const lpcHxStep = (span) => [0.5, 1, 2, 5, 10, 20].find((s) => span / s <= 4) || 20;
const lpcHxAt = (pts, t) => {          // reading in force at time t
  let lo = 0, hi = pts.length - 1, r = null;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (pts[m].t <= t) { r = pts[m]; lo = m + 1; } else hi = m - 1; }
  return r;
};
const lpcAgo = (ms) => {
  const m = Math.floor(ms / 60000);
  return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h${m % 60 && m < 600 ? ` ${m % 60} min` : ''} ago` : `${Math.floor(m / 1440)} d ago`;
};
const lpcDur = (ms) => {
  const m = Math.round(ms / 60000);
  return m < 60 ? `${m} min` : m < 1440 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} m` : ''}` : `${(m / 1440).toFixed(1)} days`;
};

const lpcEsc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const lpcWatts = (w) => (w < 10 ? w.toFixed(1) : String(Math.round(w)));

class LinwoodPlantCard extends HTMLElement {
  setConfig(config) {
    if (!config || !Array.isArray(config.plants) || !config.plants.length) throw new Error('Set "plants" to a list of plants');
    config.plants.forEach((p) => { if (!p || !p.entity) throw new Error('Each plant needs an input_datetime "entity"'); });
    if (config.lights_panel) lpcCheckLights(config.lights_panel.lights, 'lights_panel.lights');
    this._config = config;
    this._grow = lpcGrowMonths(config);
    this._litNames = lpcLitNames(config);
    window.__lpcConfig = config;
    try {
      localStorage.setItem(LPC_STORE, JSON.stringify({
        plants: config.plants.map((p) => ({ entity: p.entity, name: p.name, color: p.color, location: p.location, every: p.every, water: p.water, watering: p.watering, lit: p.lit, light: p.light, moved: p.moved })),
        growing_months: config.growing_months, lit_locations: config.lit_locations, grow_light: config.grow_light, grow_lights: config.grow_lights, settle_days: config.settle_days, water_learning: config.water_learning,
      }));
    } catch (e) { /* private mode */ }
    this._undo = null; this._busy = {}; this._chip = this._chip || {}; this._just = {};
    this._filter = 'all';                                      // kept for the jump bar (filters are gone since 4.0)
    this._pend = {}; this._arm = 0; this._vis = this._vis || new Set(); this._railAt = this._railAt || { s: true, e: false };
    this._art = {};
    this._sig = '';
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      /* the card renders into _root; the humidifier popup is a <dialog> beside it so it isn't caught by the card's
       * container query (which would trap a fixed-position overlay) and the card's re-renders don't touch it */
      this._root = document.createElement('div');
      this._dlg = document.createElement('dialog');
      this._dlg.className = 'hx';
      this.shadowRoot.append(this._root, this._dlg);
      this._dlg.addEventListener('close', () => { this._hx = null; this._gd = null; this._wp = null; this._hxSig = ''; clearInterval(this._hxTick); clearTimeout(this._wpArmT); });
      // a watering tracker is focusable: Enter / Space opens its history like a tap does
      this.shadowRoot.addEventListener('keydown', (ev) => {
        const t = ev.composedPath()[0];
        if ((ev.key === 'Enter' || ev.key === ' ') && t && t.dataset && t.dataset.pop) { ev.preventDefault(); this._wpOpen(t.dataset.pop); }
      });
      this._dlg.addEventListener('click', (ev) => { if (ev.target === this._dlg) this._dlg.close(); });
      this._dlg.addEventListener('pointermove', (ev) => this._hxPoint(ev));
      this._dlg.addEventListener('pointerdown', (ev) => this._hxPoint(ev, true));
      this.shadowRoot.addEventListener('click', (ev) => this._click(ev));
      // brightness sliders in the grow lights panel: remember the picked level until Apply / Cancel
      this.shadowRoot.addEventListener('input', (ev) => {
        const el = ev.composedPath().find((x) => x.dataset && x.dataset.act === 'lvl');
        if (!el) return;
        this._pend[`${el.dataset.i}:${el.dataset.bar}`] = LPC_LEVELS[Number(el.value) - 1];
        this._paint();
      });
      this.shadowRoot.addEventListener('change', (ev) => {
        const el = ev.target;
        if (!el || !el.dataset || !LPC_DAY_RE.test(el.value || '')) return;
        if (el.dataset.act === 'pick') this._setDate(el.dataset.val, el.value);
        else if (el.dataset.act === 'wpick') { const day = el.value; el.value = ''; this._wLog(el.dataset.val, day, 'add'); }
      });
    }
    this._paint();
  }

  set hass(hass) {
    this._hass = hass;
    const cfg = this._config, lights = lpcLights(cfg);
    const ids = [cfg.grow_light, ...lights.map((l) => l.target), ...cfg.plants.flatMap((p) => [p.entity, p.location, p.water && p.water.entity, p.moved, p.watering && p.watering.log, p.watering && p.watering.checked])].filter(Boolean);
    const hum = cfg.plants.filter((p) => p.humidifier && p.humidifier.entity).map((p) => { const h = lpcHum(hass, p.humidifier); return `${h.status}${h.hum}`; }).join(',');
    const lp = cfg.lights_panel;
    const psig = lp ? [lp.schedule, lp.master].map((e) => { const s = e && hass.states[e]; return s ? s.state : '-'; }).join('|') + lpcLightSig(hass, lp.lights) : '';
    const sig = ids.map((e) => { const s = hass.states[e]; return s ? s.state : '-'; }).join('|') + lpcLightSig(hass, lights) + psig + hum + new Date().toDateString();
    if (sig !== this._sig) { this._sig = sig; this._paint(); }
    if (this._hx) {
      this._hxLive(hass);
      const e = this._hxEnts(this._hx.h);
      const hs = [e.sw, e.power, e.hum, e.temp, e.auto].map((id) => { const s = id && hass.states[id]; return s ? s.state + s.last_changed : '-'; }).join('|');
      if (hs !== this._hxSig) { this._hxSig = hs; this._hxPaint(); }
    }
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }
  /* the panel's schedule bar and countdown move with the clock */
  connectedCallback() { clearInterval(this._tm); this._tm = setInterval(() => { if (this._config && this._config.lights_panel) this._paint(); }, 30000); if (this._hass) this._paint(); }
  disconnectedCallback() { clearInterval(this._tm); if (this._io) this._io.disconnect(); this._railEl = null; }

  /* ---------- actions ---------- */
  _click(ev) {
    const path = ev.composedPath();
    const el = path.find((x) => x.dataset && x.dataset.act);
    if (!el) { const t = this._popTarget(path); if (t) this._wpOpen(t.dataset.pop); return; }
    if (el.disabled) return;
    const { act, val } = el.dataset;
    if (act === 'feed') this._log(val, 'feeding');
    else if (act === 'wpdel') this._wpDel(val, el.dataset.day);
    else if (act === 'water') this._log(val, 'water change');
    else if (act === 'watered') this._wLog(val, lpcKey(new Date()), 'add');
    else if (act === 'moist') this._moist(val);
    else if (act === 'wyesterday') { const d = new Date(); d.setDate(d.getDate() - 1); this._wLog(val, lpcKey(d), 'add'); }
    else if (act === 'wclear') this._wLog(val, el.dataset.day, 'remove');
    else if (act === 'undo') this._doUndo();
    else if (act === 'yesterday') { const d = new Date(); d.setDate(d.getDate() - 1); this._setDate(val, this._key(d)); }
    else if (act === 'clear') this._call('input_datetime', 'set_datetime', { entity_id: val, datetime: '2000-01-01 00:00:00' });
    else if (act === 'loc') { if (el.dataset.cur !== val) this._call('input_select', 'select_option', { entity_id: el.dataset.ent, option: val }); }
    else if (act === 'care') this._gdOpen(val);
    else if (act === 'chip') { const ent = el.dataset.ent; this._chip[ent] = this._chip[ent] === val ? null : val; this._paint(); }
    else if (act.startsWith('gl-')) this._glAct(act, el);
    else if (act === 'rail') { if (this._railEl) this._railEl.scrollBy({ left: Number(val) * this._railEl.clientWidth * 0.85, behavior: this._smooth() }); }
    else if (act === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: val }, bubbles: true, composed: true }));
    else if (act === 'hum') this._hxOpen(val);
    else if (act === 'hxclose') { if (this._dlg && this._dlg.open) this._dlg.close(); }
    else if (act === 'hxrange') { const r = Number(val); if (this._hx && r !== this._hx.range) { this._hx.range = this._hxRange = r; this._hx.hov = null; this._hxFetch(); } }
    else if (act === 'hxsw') this._hxDo('sw');
    else if (act === 'hxauto') this._hxDo('auto');
    else if (act === 'jump') this._jump(val);
  }

  /* the watering tracker a tap landed in — unless it landed on one of its controls (buttons, the date picker's label) */
  _popTarget(path) {
    for (const n of path) {
      if (n === this._root || n === this.shadowRoot) return null;
      if (!n.tagName) continue;
      if (/^(BUTTON|LABEL|INPUT|SELECT|TEXTAREA|A)$/.test(n.tagName)) return null;
      if (n.dataset && n.dataset.pop) return n;
    }
    return null;
  }

  async _call(domain, service, data) {
    if (!this._hass) return false;
    try { await this._hass.callService(domain, service, data); return true; } catch (e) { this._flash(`Couldn't update: ${e && e.message ? e.message : e}`); return false; }
  }
  _key(d) { return lpcKey(d); }
  _setDate(entity, key) { return this._call('input_datetime', 'set_datetime', { entity_id: entity, datetime: `${key} 12:00:00` }); }
  _plant(entity) { return this._config.plants.find((p) => p.entity === entity); }

  async _log(entity, what) {
    if (!this._hass || this._busy[entity]) return;
    const st = this._hass.states[entity];
    const prev = st && st.attributes && st.attributes.timestamp != null ? st.attributes.timestamp : null;
    const plant = this._config.plants.find((p) => p.entity === entity || (p.water && p.water.entity === entity));
    this._busy[entity] = true; this._paint();
    const ok = await this._call('input_datetime', 'set_datetime', { entity_id: entity, timestamp: Math.floor(Date.now() / 1000) });
    if (ok) {
      this.dispatchEvent(new CustomEvent('haptic', { detail: 'success', bubbles: true, composed: true }));
      clearTimeout(this._undoT);
      this._undo = { entity, prev, what, name: (plant && plant.name) || entity };
      this._undoT = setTimeout(() => { this._undo = null; this._paint(); }, 10000);
      if (plant) { this._just[plant.entity] = Date.now(); setTimeout(() => this._paint(), 1700); }
    }
    this._busy[entity] = false; this._paint();
  }
  /* add or remove one watering date through the log script (it keeps the log sorted, unique and ≤ 20 dates);
   * an added date that wasn't already logged gets the 10 s undo */
  async _wLog(plantEntity, day, op) {
    const p = this._plant(plantEntity), key = `w:${plantEntity}`;
    if (!p || !p.watering || !p.watering.log || !this._hass || !LPC_DAY_RE.test(day || '') || this._busy[key]) return;
    const [dom, svc] = lpcWaterCfg(this._config).script.split('.');
    const had = lpcLogDates(this._hass.states[p.watering.log]).includes(day);
    this._busy[key] = true; this._paint();
    const ok = await this._call(dom, svc, { log: p.watering.log, day, op });
    if (ok && op === 'add') {
      this.dispatchEvent(new CustomEvent('haptic', { detail: 'success', bubbles: true, composed: true }));
      if (!had) {
        clearTimeout(this._undoT);
        this._undo = { kind: 'watering', plant: plantEntity, day, what: day === lpcKey(new Date()) ? 'watering' : `watering on ${this._date(lpcDayOf(day))}`, name: p.name };
        this._undoT = setTimeout(() => { this._undo = null; this._paint(); }, 10000);
      }
      this._just[p.entity] = Date.now(); setTimeout(() => this._paint(), 1700);
    }
    this._busy[key] = false; this._paint();
  }
  _moist(plantEntity) {
    const p = this._plant(plantEntity);
    if (!p || !p.watering || !p.watering.checked) return;
    this.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true }));
    this._call('input_datetime', 'set_datetime', { entity_id: p.watering.checked, date: lpcKey(new Date()) });
  }
  async _doUndo() {
    const u = this._undo; if (!u) return;
    this._undo = null; clearTimeout(this._undoT); this._paint();
    if (u.kind === 'watering') {
      const p = this._plant(u.plant);
      if (p && p.watering) { const [dom, svc] = lpcWaterCfg(this._config).script.split('.'); await this._call(dom, svc, { log: p.watering.log, day: u.day, op: 'remove' }); }
      return;
    }
    await this._call('input_datetime', 'set_datetime', u.prev != null ? { entity_id: u.entity, timestamp: u.prev } : { entity_id: u.entity, datetime: '2000-01-01 00:00:00' });
  }
  _flash(msg) { this._err = msg; clearTimeout(this._errT); this._errT = setTimeout(() => { this._err = null; this._paint(); }, 6000); this._paint(); }

  /* ---------- text helpers ---------- */
  _esc(s) { return lpcEsc(s); }
  _span(d) { return d >= 14 && d % 7 === 0 ? `${d / 7} wk` : `${d} d`; }
  _date(d) { return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
  _ago(since, last) { return since <= 0 ? 'today' : since === 1 ? 'yesterday' : since < 14 ? `${since} d ago` : this._date(last); }
  _rel(since) { return since <= 0 ? 'today' : since === 1 ? 'yesterday' : `${since} d ago`; }
  _typ(n) { return n == null ? '—' : Number.isInteger(n) ? String(n) : `${Math.floor(n)}½`; }
  _range(season) { return lpcRange(this._grow, season); }
  _nextGrowMonth() { return LPC_MON[this._grow[0] - 1] || 'spring'; }
  _status(m, season) {
    switch (m.status) {
      case 'overdue': return `${-m.left} day${m.left === -1 ? '' : 's'} overdue`;
      case 'due': return 'Feed today';
      case 'soon': case 'ok': return m.left === 1 ? 'Feed tomorrow' : `Feed in ${this._span(m.left)}`;
      case 'settle': return `Settling in · ${m.settle.left} d`;
      case 'unlogged': return 'Never logged';
      case 'paused': return m.p.hold ? m.p.hold : season === 'rest' && !m.lit ? `Resting till ${this._nextGrowMonth()}` : 'Paused';
      default: return 'Helper missing';
    }
  }
  _wStatus(w) {
    switch (w.status) {
      case 'overdue': return `${-w.left} d overdue`;
      case 'due': return 'Change today';
      case 'soon': case 'ok': return w.left === 1 ? 'Tomorrow' : `In ${this._span(w.left)}`;
      case 'unlogged': return 'Never logged';
      default: return 'Helper missing';
    }
  }

  /* ---------- pieces ---------- */
  _svg(m, i) {
    const on = !m.glSt || m.glSt.on;
    const k = `${m.p.art}|${m.lit}|${on}`;
    if (!this._art[k]) {
      const draw = LPC_ART[m.p.art];
      this._art[k] = draw ? `${lpcLight(m.lit, `lpl${i}`, on)}${draw()}` : '';
    }
    return this._art[k]
      ? `<svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="--d:${(i * 0.9) % 5}s">${this._art[k]}</svg>`
      : `<ha-icon class="fallback" icon="${this._esc(m.p.icon || 'mdi:sprout')}"></ha-icon>`;
  }

  /* one countdown ring: days left in the middle, a short word under the number, a caption under the ring */
  _ringEl(o) {
    const R = 24, C = 2 * Math.PI * R;
    return `<div class="rg k-${o.kind}" title="${this._esc(o.tip)}"><div class="ring" style="--sc:${o.sc}"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="${R}" class="rt"/><circle cx="30" cy="30" r="${R}" class="rf" stroke-dasharray="${f1(C * Math.min(1, Math.max(0, o.pct)))} ${f1(C)}" transform="rotate(-90 30 30)"/></svg><div class="rc"><b>${o.big}</b><i>${o.small}</i></div></div><span class="rgl"><ha-icon icon="${o.icon}"></ha-icon>${o.label}</span></div>`;
  }
  _days(n) { return n >= 100 ? '99+' : String(n); }
  /* feeding countdown */
  _ring(m) {
    const pct = m.status === 'overdue' || m.status === 'due' ? 1 : m.pct;
    let big, small;
    if (m.status === 'settle') { big = String(m.settle.left); small = 'settle'; }
    else if (m.status === 'paused' && m.p.hold) { big = '<ha-icon icon="mdi:pause"></ha-icon>'; small = 'hold'; }
    else if (m.status === 'paused') { big = '<ha-icon icon="mdi:weather-night"></ha-icon>'; small = 'rest'; }
    else if (m.status === 'unlogged' || m.status === 'missing') { big = '?'; small = 'log it'; }
    else if (m.left < 0) { big = `+${-m.left}`; small = 'late'; }
    else if (m.left === 0) { big = '0'; small = 'today'; }
    else { big = this._days(m.left); small = m.left === 1 ? 'day' : 'days'; }
    const tip = m.status === 'settle' ? `Settling in after the move — first feed ${this._date(m.settle.until)}` : m.iv ? `Feeding every ${this._span(m.iv)}` : (m.p.hold || 'No feeding this season');
    return this._ringEl({ kind: 'feed', label: 'Feed', icon: 'mdi:bottle-tonic-plus-outline', pct, big, small, tip, sc: LPC_STATUS[m.status] });
  }
  /* watering countdown: days until the soil check (soil plants) or the next water change (water-kept plants) */
  _wRing(m) {
    const BLUE = '#38bdf8';
    const w = m.wat;
    if (w) {
      let big, small, pct, sc = w.status === 'ok' ? BLUE : LPC_STATUS[w.status] || '#9aa0aa', tip;
      if (w.status === 'missing' || w.status === 'unlogged') { big = '?'; small = 'log it'; pct = 0; tip = 'Log a watering to start the countdown'; }
      else if (w.status === 'checked') {
        const d = w.recheckOn ? Math.max(0, lpcGap(w.today, lpcKey(w.recheckOn))) : 0;
        big = this._days(d); small = 'recheck'; pct = 1 - d / Math.max(1, w.S.recheck); tip = `Still moist — check the soil again ${this._date(w.recheckOn)}`;
      } else if (w.status === 'ok') {
        const left = w.left == null ? 0 : w.left;
        big = this._days(left); small = left === 1 ? 'day' : 'days'; pct = w.checkDay ? w.since / w.checkDay : 0;
        tip = `Check the soil on day ${w.checkDay}${w.learning ? ' (care guide, still learning)' : ` (usually dry in ~${this._typ(w.learned)} d)`}`;
      } else {
        const late = w.checkDay != null ? w.since - w.checkDay : 0;
        big = late > 0 ? `+${late}` : '0'; small = late > 0 ? 'late' : 'today'; pct = 1; tip = w.status === 'overdue' ? 'Probably dry — water it' : 'Check the soil today';
      }
      return this._ringEl({ kind: 'water', label: 'Water', icon: 'mdi:watering-can-outline', pct, big, small, tip, sc });
    }
    const x = m.water;
    if (!x) return '';
    let big, small;
    if (x.status === 'missing' || x.status === 'unlogged') { big = '?'; small = 'log it'; }
    else if (x.left < 0) { big = `+${-x.left}`; small = 'late'; }
    else if (x.left === 0) { big = '0'; small = 'today'; }
    else { big = this._days(x.left); small = x.left === 1 ? 'day' : 'days'; }
    return this._ringEl({ kind: 'water', label: 'Water', icon: 'mdi:water-sync', pct: lpcNeeds(x.status) ? 1 : x.pct, big, small, tip: `Fresh water every ${this._span(x.iv)}`, sc: x.status === 'ok' || x.status === 'soon' ? BLUE : LPC_STATUS[x.status] || '#9aa0aa' });
  }

  _locSeg(m) {
    if (!m.locSt) return '';
    const opts = (m.locSt.attributes && m.locSt.attributes.options) || [];
    return `<div class="seg" role="group" aria-label="Location">${opts.map((o) => {
      const lit = this._litNames.some((l) => String(o).toLowerCase().includes(l));
      const on = o === m.locSt.state;
      return `<button class="${on ? 'on' : ''}${lit ? ' lit' : ''}" data-act="loc" data-ent="${this._esc(m.p.location)}" data-cur="${this._esc(m.locSt.state)}" data-val="${this._esc(o)}" aria-pressed="${on}"><ha-icon icon="${lit ? 'mdi:lightbulb-on-outline' : 'mdi:window-closed-variant'}"></ha-icon>${this._esc(o)}</button>`;
    }).join('')}</div>`;
  }

  /* the grow light this plant sits under: live state, height above the plant, brightness vs. target */
  _lightRow(m) {
    const g = m.glSt; if (!g) return '';
    const l = g.l, p = m.p;
    const word = lpcLightWord(g);
    const top = lpcIv(p.top, null), gap = l.height && top != null ? f1(l.height - top) : null;
    const bits = [];
    if (gap != null) bits.push(`${gap}″ above the plant`);
    if (p.riser) bits.push(`${p.riser}″ riser`);
    if (gap == null && l.note) bits.push(l.note);
    if (g.target) bits.push(`set ${g.target}%`);
    // the tile has no Fix / power button, so drop the "tap …" hints (the Grow Lights card carries those)
    const sub = lpcLightMsg(g).replace(' · tap Fix', '').replace(' — tap to power it and turn it on', '') || bits.join(' · ');
    const meter = g.on && g.watts != null ? `<span class="glw"><b>${lpcWatts(g.watts)} W</b>${g.level ? `<i>≈${g.level}%</i>` : ''}</span>` : '';
    const icon = g.un || g.nopower ? 'mdi:lightbulb-alert-outline' : g.on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
    // an RF light's chart lives on its power sensor (its plug just sits at "on")
    const info = g.rf && l.power ? l.power : l.entity;
    return `<button class="glr${g.on ? ' on' : ''}${g.un || g.nopower ? ' un' : ''}${g.warn || g.nopower ? ' warn' : ''}" data-act="more" data-val="${this._esc(info)}"><span class="gli"><ha-icon icon="${icon}"></ha-icon></span><span class="glt"><b>${this._esc(l.name)}${l.height ? ` · ${l.height}″` : ''} · <em>${word}</em></b><i>${this._esc(sub)}</i></span>${meter}</button>`;
  }

  _humRow(m) {
    const h = m.p.humidifier; if (!h || !h.entity || !this._hass) return '';
    const s = lpcHum(this._hass, h), lo = lpcIv(h.low, 55), hi = lpcIv(h.high, 60);
    const word = { run: 'Running', idle: 'Idle', dry: 'Not running', un: 'Offline' }[s.status];
    const air = s.hum != null ? `Air ${s.hum}% · ` : '';
    const sub = s.status === 'dry' ? 'Plug is on but it isn’t drawing power — refill the tank'
      : s.status === 'un' ? 'The plug isn’t responding'
      : `${air}${s.status === 'idle' ? `humid enough · runs below ${lo}%` : `runs until ${hi}%`}`;
    return `<button class="hum h-${s.status}" data-act="hum" data-val="${this._esc(m.p.entity)}" aria-haspopup="dialog"><span class="hui"><ha-icon icon="${s.status === 'run' ? 'mdi:air-humidifier' : 'mdi:air-humidifier-off'}"></ha-icon></span><span class="hut"><b>Humidifier · <em>${word}</em></b><i>${this._esc(sub)}</i></span><span class="hux"><ha-icon icon="mdi:chart-line"></ha-icon></span></button>`;
  }

  /* ---------- trackers: Watering / Fresh water / Feeding share one layout ----------
   * header (icon · name · status, one line of detail, a badge on the right), then the same row of actions:
   * [log it now] (+ Still moist when a soil check is due) [Yesterday] [pick a date] */
  _track(o) {
    const esc = this._esc.bind(this);
    const pick = `<label class="btn sec pick" title="${esc(o.pickTitle)}"><ha-icon icon="mdi:calendar-edit"></ha-icon><input type="date" data-act="${o.pickAct}" data-val="${esc(o.val2 || o.val)}" max="${lpcKey(new Date())}" value="${esc(o.pickValue || '')}" aria-label="${esc(o.pickTitle)}" ${o.missing ? 'disabled' : ''}></label>`;
    /* `pop`: tapping the tracker anywhere but its buttons opens the history popup for that plant */
    const pop = o.pop ? ` pop" data-pop="${esc(o.pop)}" tabindex="0" aria-haspopup="dialog" aria-label="${esc(o.popLabel || o.label)}" title="Tap for history and stats` : '';
    return `<section class="trk k-${o.kind} s-${o.st}${o.lrn ? ' lrn' : ''}${pop}" style="--sc:${o.sc}">
  <div class="th">
    <span class="ti"><ha-icon icon="${o.icon}"></ha-icon></span>
    <span class="tt"><b>${esc(o.label)} · <em>${esc(o.head)}</em></b><i>${esc(o.meta)}</i></span>
    ${o.badge ? `<span class="tb${o.lrn ? ' lrn' : ''}"><b>${esc(o.badge[0])}</b><i>${esc(o.badge[1])}</i></span>` : ''}
    ${o.pop ? '<span class="tpx" aria-hidden="true"><ha-icon icon="mdi:chevron-right"></ha-icon></span>' : ''}
  </div>
  <div class="ta">
    <button class="btn tgo${o.urgent ? ' go' : ''}" data-act="${o.act}" data-val="${esc(o.val)}" ${o.busy || o.missing || o.doneToday ? 'disabled' : ''}>${o.busy ? '<ha-icon class="spin" icon="mdi:loading"></ha-icon>' : `<ha-icon icon="${o.doneToday ? 'mdi:check' : o.goIcon}"></ha-icon>${esc(o.doneToday ? o.doneLabel : o.goLabel)}`}</button>
    ${o.moist || ''}
    <button class="btn sec" data-act="${o.yAct}" data-val="${esc(o.val2 || o.val)}" ${o.missing || o.busy ? 'disabled' : ''} title="${esc(o.yTitle)}">Yesterday</button>
    ${pick}
  </div>
</section>`;
  }
  /* soil plants: learned (or care-guide) soil-check rhythm */
  _wat(m) {
    const w = m.wat, p = m.p, S = w.S;
    const busy = this._busy[`w:${p.entity}`], need = S.learn + 1, n = w.dates.length;
    const typ = this._typ(w.learned), ago = w.last ? this._rel(w.since) : '';
    let head, meta;
    if (w.status === 'missing') { head = 'Helper missing'; meta = `${w.w.log} isn’t in Home Assistant`; }
    else if (w.status === 'unlogged') { head = 'Log the first watering'; meta = 'Water when the soil is dry, then log it — it learns how long this pot takes to dry out'; }
    else if (w.status === 'checked') { head = `Still moist · recheck ${this._date(w.recheckOn)}`; meta = `Checked ${this._rel(lpcGap(w.ckKey, w.today))} · watered ${this._date(lpcDayOf(w.last))} (${ago})`; }
    else if (w.status === 'ok') {
      head = w.left == null ? `Watered ${ago}` : w.left === 1 ? 'Check soil tomorrow' : `Check soil in ${w.left} d`;
      meta = `Watered ${this._date(lpcDayOf(w.last))} (${ago}) · check ${this._date(new Date(lpcDayOf(w.last).getTime() + w.checkDay * 86400000))}`;
    } else {
      head = w.status === 'overdue' ? 'Probably dry' : 'Check soil today';
      meta = `Watered ${this._date(lpcDayOf(w.last))} (${ago}) · ${w.learning ? `guide: every ~${w.guide} d` : `usually dry by day ${typ}`}`;
    }
    const due = lpcNeeds(w.status), missing = w.status === 'missing', today = !!w.last && w.last === w.today;
    const ent = this._esc(p.entity);
    return this._track({
      pop: p.entity, popLabel: `${p.name} watering history`,
      kind: 'water', st: w.status, sc: LPC_STATUS[w.status] || '#9aa0aa', lrn: w.learning && w.status !== 'unlogged' && !missing,
      icon: due ? 'mdi:watering-can' : 'mdi:watering-can-outline', label: 'Watering', head, meta,
      badge: missing || w.status === 'unlogged' ? null : w.learning ? [`${Math.min(n, need)}/${need}`, 'learning'] : [`~${typ} d`, 'typical'],
      act: 'watered', val: p.entity, goIcon: 'mdi:water-plus-outline', goLabel: 'Watered', doneLabel: 'Watered today', doneToday: today,
      urgent: due || w.status === 'unlogged', busy, missing,
      moist: due && w.w.checked ? `<button class="btn sec moist" data-act="moist" data-val="${ent}" title="The soil isn’t dry yet — check again in ${S.recheck} days"><ha-icon icon="mdi:hand-water"></ha-icon>Still moist</button>` : '',
      yAct: 'wyesterday', yTitle: 'Log a watering yesterday', pickAct: 'wpick', pickValue: '', pickTitle: `Log a watering of ${p.name} on another date`,
    });
  }
  /* water-kept plants: fresh water on a fixed cycle */
  _water(m) {
    const w = m.water, p = m.p;
    const missing = w.status === 'missing';
    const head = this._wStatus(w);
    const meta = missing ? `${w.entity} isn’t in Home Assistant` : w.last ? `Changed ${this._date(w.last)} (${this._rel(w.since)}) · next ${this._date(new Date(w.last.getTime() + w.iv * 86400000))}` : 'Not logged yet';
    return this._track({
      pop: p.entity, popLabel: `${p.name} water-change history`,
      kind: 'water', st: w.status, sc: LPC_STATUS[w.status] || '#9aa0aa',
      icon: 'mdi:water-sync', label: 'Fresh water', head: head.charAt(0).toUpperCase() + head.slice(1), meta,
      badge: [this._span(w.iv), 'cycle'],
      act: 'water', val: w.entity, goIcon: 'mdi:water-sync', goLabel: 'Changed', doneLabel: 'Changed today', doneToday: w.since === 0,
      urgent: lpcNeeds(w.status) || w.status === 'unlogged', busy: this._busy[w.entity], missing,
      yAct: 'yesterday', yTitle: 'Log a water change yesterday', pickAct: 'pick', pickValue: w.last ? lpcKey(w.last) : '', pickTitle: `Pick the date ${p.name}’s water was changed`,
    });
  }
  /* feeding: season- and location-aware schedule */
  _feed(m, season) {
    const p = m.p;
    const next = m.status === 'settle' ? `first feed ${this._date(m.settle.until)}`
      : m.status === 'paused' ? (p.hold ? 'on hold' : season === 'rest' && !m.lit ? `starts again in ${this._nextGrowMonth()}` : 'no feeding now')
      : m.last && m.iv ? `next ${this._date(new Date(m.last.getTime() + m.iv * 86400000))}` : '';
    const meta = m.status === 'missing' ? `${p.entity} isn’t in Home Assistant`
      : [m.last ? `Fed ${this._date(m.last)} (${this._rel(m.since)})` : 'Not logged yet', next, m.iv ? `every ${this._span(m.iv)}` : ''].filter(Boolean).join(' · ');
    const dose = String(p.dose || '');
    const cut = dose.indexOf(' per ');
    return this._track({
      kind: 'feed', st: m.status, sc: LPC_STATUS[m.status] || '#9aa0aa',
      icon: 'mdi:bottle-tonic-plus-outline', label: 'Feeding', head: this._status(m, season), meta,
      badge: dose ? (cut > 0 ? [dose.slice(0, cut), dose.slice(cut + 1)] : [dose, 'dose']) : null,
      act: 'feed', val: p.entity, goIcon: 'mdi:bottle-tonic-plus-outline', goLabel: 'Fed', doneLabel: 'Fed today', doneToday: m.since === 0,
      urgent: lpcNeeds(m.status) || m.status === 'unlogged', busy: this._busy[p.entity], missing: m.status === 'missing',
      yAct: 'yesterday', yTitle: 'Log a feeding yesterday', pickAct: 'pick', pickValue: m.last ? lpcKey(m.last) : '', pickTitle: `Pick the date ${p.name} was fed`,
    });
  }

  /* ---------- care guide: three labels + standard steps ---------- */
  _guide(m, season) {
    const p = m.p, g = p.guide, ent = this._esc(p.entity);
    if (!g) {
      const tips = Array.isArray(p.care) ? p.care : [];
      return tips.length ? `<ul>${tips.map((t) => `<li>${this._esc(t)}</li>`).join('')}</ul>` : '';
    }
    const winter = season === 'rest' && !m.lit;
    const d0 = g.dry || {}, dry = winter && d0.rest ? { ...d0, ...d0.rest } : d0;
    const water = d0.mode === 'water';
    const lv = Math.min(4, Math.max(1, lpcIv(g.light && g.light.level, 2))), L = LPC_LIGHT[lv];
    const ts = Math.min(5, Math.max(1, lpcIv(g.tap && g.tap.score, 1))), T = LPC_TAP[ts];
    const open = this._chip[p.entity] || null;
    const pct = Math.min(100, Math.max(0, lpcIv(dry.pct, 25)));
    const soilMeter = water ? '<span class="mt wet"><ha-icon icon="mdi:water"></ha-icon></span>' : `<span class="mt"><span style="height:${pct}%"></span></span>`;
    const lightMeter = `<span class="lb">${[1, 2, 3, 4].map((n) => `<span class="${n <= lv ? 'f' : ''}" style="height:${3 + n * 3}px"></span>`).join('')}</span>`;
    const tapMeter = `<span class="td">${[1, 2, 3, 4, 5].map((n) => `<span class="${n <= ts ? 'f' : ''}"></span>`).join('')}</span>`;
    const chip = (key, color, cap, meter, val, sub) => `<button class="gc${open === key ? ' on' : ''}" style="--gk:${color}" data-act="chip" data-ent="${ent}" data-val="${key}" aria-expanded="${open === key}"><span class="gh"><i>${cap}</i>${meter}</span><b>${this._esc(val)}</b>${sub ? `<small>${this._esc(sub)}</small>` : ''}</button>`;
    const chips = `<div class="chips">
      ${chip('dry', water ? '#38bdf8' : '#c08a52', water ? 'Kept in' : 'Water at', soilMeter, water ? (dry.label || 'Water') : `${dry.label || 'Top'} dry`, water ? (dry.sub || '') : `${dry.sub || ''}${winter && d0.rest ? `${dry.sub ? ' · ' : ''}winter` : ''}`)}
      ${chip('light', '#fde68a', 'Light', lightMeter, (g.light && g.light.label) || L.name, L.fc)}
      ${chip('tap', T.color, 'Tap water', tapMeter, `${ts} / 5`, T.name)}
    </div>`;
    let ex;
    if (open === 'dry') {
      ex = water
        ? `<ha-icon icon="mdi:water"></ha-icon><span><b>Kept in water.</b> ${this._esc(dry.tip || '')}</span>`
        : `<ha-icon icon="mdi:water-percent"></ha-icon><span><b>Water when the ${this._esc(String(dry.label || 'top').toLowerCase())} of the pot is dry${dry.sub ? ` (${this._esc(dry.sub)})` : ''}.</b> ${this._esc(dry.tip || '')}${winter && d0.rest ? ` <i>Winter value — the spring–summer target is ${this._esc(String(d0.label || '').toLowerCase())}${d0.sub ? ` (${this._esc(d0.sub)})` : ''}.</i>` : ''}</span>`;
    } else if (open === 'light') {
      ex = `<ha-icon icon="mdi:white-balance-sunny"></ha-icon><span><b>${lv}/4 · ${this._esc(L.name)} — ${L.fc} (${L.lux}).</b> ${this._esc(L.where)} ${this._esc((g.light && g.light.note) || '')}</span>`;
    } else if (open === 'tap') {
      ex = `<ha-icon icon="mdi:faucet"></ha-icon><span><b>${ts}/5 · ${this._esc(T.name)}.</b> ${this._esc((g.tap && g.tap.note) || '')} ${this._esc(T.tip)}${ts >= 3 ? ` ${this._esc(LPC_TAP_FOOT)}` : ''}</span>`;
    }
    const gx = ex ? `<div class="gx" style="--gk:${open === 'dry' ? (water ? '#38bdf8' : '#c08a52') : open === 'light' ? '#fde68a' : T.color}">${ex}</div>` : '<div class="gx hint"><ha-icon icon="mdi:gesture-tap"></ha-icon><span>Tap a label for what it means.</span></div>';
    const st = g.steps || {};
    const steps = LPC_STEPS.filter(([k]) => st[k]).map(([k, t, icon]) => `<li><span class="si"><ha-icon icon="${icon}"></ha-icon></span><div><b>${t}</b><p>${this._esc(st[k])}</p></div></li>`).join('');
    return `<div class="guide">${chips}${gx}${steps ? `<ol class="steps">${steps}</ol>` : ''}</div>`;
  }

  /* feeding schedule + watering rhythm in words (care popup) */
  _sched(m) {
    const p = m.p, w = m.wat;
    const base = p.hold && !m.grow && !m.litIv && !m.rest
      ? `Feeding on hold — ${p.hold.charAt(0).toLowerCase()}${p.hold.slice(1)}`
      : [`Growing ${m.grow ? this._span(m.grow) : '— none'}`, m.litIv ? `grow light ${this._span(m.litIv)}` : 'grow light — none', m.rest ? `window ${this._span(m.rest)}` : 'window — rests'].join(' · ');
    const feed = m.settle ? `Moved under the ${m.gl ? m.gl.name.toLowerCase() : 'grow light'} — no food for ${m.settle.days} days while it adjusts (first feed ${this._date(m.settle.until)}). Then: ${base}` : base;
    const wSched = !w || w.status === 'missing' ? ''
      : w.learning ? `Watering — still learning: needs ${w.S.learn} gaps between logged waterings (${w.gaps.length} so far)${w.guide ? `; until then check the soil about every ${w.guide} d` : ''}.`
      : `Watering — usually every ~${this._typ(w.learned)} d (middle of the last ${w.recent.length} gaps); check the soil from day ${w.checkDay}.`;
    return { feed: `Feeding — ${feed}${p.dose ? ` · dose ${p.dose}` : ''}${m.water ? ` · fresh water every ${this._span(m.water.iv)}` : ''}.`, water: wSched };
  }

  _tile(m, i, season) {
    const p = m.p, sc = LPC_STATUS[m.status], ent = this._esc(p.entity);
    const just = this._just[p.entity] && Date.now() - this._just[p.entity] < 1600;
    const on = !m.glSt || m.glSt.on;
    const where = m.lit
      ? `<ha-icon icon="${on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline'}"></ha-icon>${this._esc(m.gl ? m.gl.name : 'Grow light')}${m.glSt && m.glSt.un ? ' · offline' : m.glSt && m.glSt.nopower ? ' · no power' : on ? '' : ' · off'}`
      : `<ha-icon icon="mdi:window-closed-variant"></ha-icon>${this._esc(m.loc || 'Window')}`;
    const g = m.glSt, lightTrouble = g && (g.warn || g.un || g.nopower);
    return `<article class="tile s-${m.status}${just ? ' just' : ''}" id="lpc-${i}" style="--pc:${this._esc(p.color || '#4ade80')};--sc:${sc}">
  <div class="art${m.lit ? ' lit' : ''}${m.lit && on ? ' on' : ''}">
    ${this._svg(m, i)}
    <span class="pill st"><span class="dot"></span>${this._esc(this._status(m, season))}</span>
    <span class="pill where">${where}</span>
  </div>
  <div class="body">
    <div class="head">
      <div class="nm"><h3>${this._esc(p.name)}</h3><span class="sp">${this._esc(p.species || p.sub || '')}</span></div>
      <div class="rings">${this._wRing(m)}${this._ring(m)}</div>
    </div>
    ${m.wat ? this._wat(m) : m.water ? this._water(m) : ''}
    ${this._feed(m, season)}
    ${lightTrouble ? this._lightRow(m) : ''}
    ${this._humRow(m)}
    <div class="foot">
      ${this._locSeg(m)}
      <button class="more" data-act="care" data-val="${ent}" aria-haspopup="dialog"><ha-icon icon="mdi:book-open-page-variant-outline"></ha-icon>Care guide</button>
    </div>
  </div>
</article>`;
  }

  /* ---------- agenda: everything that comes due today and over the next six days (feeding, soil checks, water changes) ---------- */
  _events(models) { return lpcEvents(models); }

  _agenda(events, dueN, season) {
    const esc = this._esc.bind(this);
    const KI = { feed: 'mdi:bottle-tonic-plus-outline', soil: 'mdi:watering-can-outline', water: 'mdi:water-sync' };
    const item = (e) => `<button class="ev k-${e.kind}${lpcNeeds(e.st) ? ' due' : ''}${e.st === 'overdue' ? ' late' : ''}" data-act="jump" data-val="lpc-${e.m.i}" style="--pc:${esc(e.m.p.color || '#4ade80')};--sc:${e.c}" title="${esc(`${e.m.p.name} · ${e.txt}`)}"><ha-icon icon="${KI[e.kind]}"></ha-icon><span><b>${esc(e.m.p.name)}</b><i>${esc(e.txt)}</i></span></button>`;
    const today = events.filter((e) => e.day === 0);
    const later = events.filter((e) => e.day > 0);
    const head = dueN ? `${dueN} thing${dueN > 1 ? 's' : ''} to do` : today.length ? 'A few things to log' : 'All caught up';
    const nxt = later[0];
    const quiet = nxt ? `Nothing due · next: ${nxt.m.p.name} ${nxt.day === 1 ? 'tomorrow' : `in ${nxt.day} d`}` : 'Nothing due this week';
    const sn = season === 'growing'
      ? { label: 'Growing season', icon: 'mdi:white-balance-sunny', color: '#4ade80', hint: 'Everything on its full feeding schedule' }
      : { label: 'Resting season', icon: 'mdi:weather-night', color: '#94a3b8', hint: 'Window plants slow down · grow-light plants keep feeding' };
    const days = [];
    for (let d = 1; d <= 6; d++) {
      const dt = new Date(); dt.setHours(12, 0, 0, 0); dt.setDate(dt.getDate() + d);
      const lab = d === 1 ? 'Tomorrow' : `${dt.toLocaleDateString(undefined, { weekday: 'short' })} ${dt.getDate()}`;
      const its = later.filter((e) => e.day === d);
      if (its.length) days.push(`<div class="day"><span class="dl">${esc(lab)}</span>${its.map(item).join('')}</div>`);
    }
    if (!days.length) days.push('<div class="day quiet"><span class="dl">Rest of the week</span><span class="none">Nothing scheduled</span></div>');
    return `<section class="ag">
  <div class="agt${dueN ? ' hot' : ''}">
    <div class="agh"><span class="agn">${dueN}</span><span class="agx"><span class="lbl">Due today</span><b>${esc(head)}</b></span></div>
    <div class="agl">${today.length ? today.map(item).join('') : `<span class="none">${esc(quiet)}</span>`}</div>
    <span class="season" style="--sn:${sn.color}" title="${esc(`${sn.label} (${this._range(season)}) — ${sn.hint}`)}"><ha-icon icon="${sn.icon}"></ha-icon>${esc(sn.label)} · ${esc(this._range(season))}</span>
  </div>
  <div class="agd" aria-label="Coming up this week">${days.join('')}</div>
</section>`;
  }

  /* ---------- built-in grow lights panel (lights_panel: same keys as the Grow Lights card) ---------- */
  _glPick(i, b) { const k = `${i}:${b.l.id}`; return this._pend[k] != null ? this._pend[k] : b.target; }
  _glPlants(l) {
    const ids = Array.isArray(l.bars) ? l.bars.map((b) => b.id) : [l.id];
    const names = this._config.plants.filter((p) => ids.includes(p.light)).map((p) => p.name);
    return names.length ? (names.length > 2 ? `${names.length} plants` : names.join(' · ')) : (l.plants || l.note || '');
  }
  _glTile(s, i) {
    const l = s.l, esc = this._esc.bind(this);
    const word = s.group ? (s.un ? 'Offline' : s.busy ? 'Adjusting' : s.nopower ? 'No power' : s.on ? 'On' : 'Off') : lpcLightWord(s);
    const msg = (s.group ? lpcGroupMsg(s) : lpcLightMsg(s)).replace(' · tap Fix', '').replace(' — tap to power it and turn it on', '');
    const bad = s.warn || s.nopower || !!s.someUn;
    const icon = s.un || s.nopower ? 'mdi:lightbulb-alert-outline' : s.busy ? 'mdi:remote' : s.group ? (s.on ? 'mdi:lightbulb-group' : 'mdi:lightbulb-group-outline') : s.on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
    const draw = s.on && s.watts != null ? `${lpcWatts(s.watts)} W${s.group ? ` · ${s.bars.filter((b) => b.on).length} of ${s.bars.length} lit` : s.level ? ` · ≈${s.level}%` : ''}` : '';
    const sub = msg || draw || this._glPlants(l);
    const canTap = !s.un && !s.busy && (!s.rf || !!l.power_script);
    const fixable = s.group ? (s.warn || (s.nopower && !s.busy)) : (s.rf && s.warn);
    const fix = fixable && l.fix ? `<button class="gfix" data-act="gl-fix" data-val="${esc(l.fix)}">Fix</button>` : '';
    const chart = s.group ? ((s.bars[0] && (s.bars[0].l.power || s.bars[0].l.entity)) || '') : (s.rf && l.power ? l.power : (l.power || l.entity));
    return `<div class="gt${s.on ? ' on' : ''}${s.un || s.nopower ? ' un' : ''}${bad ? ' warn' : ''}${s.busy ? ' busy' : ''}">
  <button class="gtb" data-act="gl-toggle" data-i="${i}" aria-pressed="${s.on}" ${canTap ? '' : 'disabled'} title="${esc(`${l.name || 'Light'} — tap to turn ${s.on ? 'off' : 'on'}`)}"><span class="gi"><ha-icon icon="${icon}"></ha-icon></span><span class="gtx"><b>${esc(l.name || 'Light')}</b><em>${word}</em></span></button>
  <div class="gft"><span class="gsub${bad ? ' wn' : s.busy ? ' bz' : ''}">${esc(sub)}</span>${chart ? `<button class="ginfo" data-act="more" data-val="${esc(chart)}" aria-label="${esc(l.name || 'Light')} history"><ha-icon icon="mdi:chart-line"></ha-icon></button>` : ''}</div>${fix}
</div>`;
  }
  _glBright(L) {
    const esc = this._esc.bind(this), out = [];
    L.forEach((s, i) => {
      if (!s.group || !s.l.levels_script) return;
      const short = (b) => String(b.l.name || b.l.id).replace(/ bar$/i, '');
      const dirty = !s.busy && s.bars.some((b) => b.target != null && this._glPick(i, b) !== b.target);
      const open = this._glOpen || dirty;
      const sum = s.bars.map((b) => `${esc(short(b))} ${this._glPick(i, b) || '—'}%`).join(' · ');
      const sliders = open ? `<div class="gsl">${s.bars.map((b) => {
        const pick = this._glPick(i, b) || 100, changed = b.target != null && pick !== b.target;
        const now = s.busy ? 'adjusting…' : b.un ? 'offline' : b.nopower ? 'no power' : b.on ? (b.level ? `now ≈${b.level}%` : 'now dark') : 'standby';
        return `<div class="lv${changed ? ' chg' : ''}"><div class="lvh"><b>${esc(b.l.name || b.l.id)}</b><span>${changed ? `${b.target}% → ` : ''}<em>${pick}%</em></span></div>`
          + `<input type="range" min="1" max="4" step="1" value="${Math.max(1, LPC_LEVELS.indexOf(pick) + 1)}" data-act="lvl" data-i="${i}" data-bar="${esc(b.l.id)}" aria-label="${esc(b.l.name || b.l.id)} brightness" ${s.busy || s.un ? 'disabled' : ''}>`
          + `<div class="tk">${LPC_LEVELS.map((x) => `<span>${x}</span>`).join('')}</div><i>${esc(now)}</i></div>`;
      }).join('')}${dirty ? `<div class="ap"><button class="cx" data-act="gl-cancel" data-i="${i}">Cancel</button><button class="go" data-act="gl-apply" data-i="${i}">Apply</button></div>` : ''}</div>` : '';
      out.push(`<div class="gbr${open ? ' open' : ''}"><button class="gbs" data-act="gl-bright" aria-expanded="${open}"><ha-icon icon="mdi:brightness-6"></ha-icon><span>Brightness</span><b>${sum}</b><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button>${sliders}</div>`);
    });
    return out.join('');
  }
  _panel() {
    const c = this._config.lights_panel, h = this._hass;
    if (!c || !h) return '';
    const esc = this._esc.bind(this), S = lpcSchedule(h, c);
    S.L.forEach((s, i) => { if (s.group) s.bars.forEach((b) => { const k = `${i}:${b.l.id}`; if (this._pend[k] != null && this._pend[k] === b.target) delete this._pend[k]; }); });
    const armed = Date.now() - this._arm < 4000;
    const schLabel = armed ? (S.auto ? 'Tap again to pause' : 'Tap again to resume') : S.auto ? `Auto · ${lpcHs(S.ON)}–${lpcHs(S.OFF)}` : 'Schedule paused';
    const ms = c.master ? h.states[c.master] : null, mOn = !!ms && ms.state === 'on', mUn = !ms || ms.state === 'unavailable';
    const master = c.master ? `<button class="gms${mOn ? ' on' : ''}" data-act="gl-master" data-val="${esc(c.master)}" ${mUn ? 'disabled' : ''}><ha-icon icon="${mOn ? 'mdi:power' : 'mdi:power-off'}"></ha-icon>All grow lights · <b>${mUn ? 'Unavailable' : mOn ? 'On' : 'Off'}</b></button>` : '';
    const lab = (x, t) => `<span style="left:${f1(x)}%">${t}</span>`;
    return `<section class="gl${S.onN ? ' lit' : ''}" id="lpc-lights">
  <div class="ghd"><div class="glh"><span class="lbl">${esc(c.title || 'Grow lights')}</span>${S.onN ? `<span class="gw">${Math.round(S.total)} W</span>` : ''}
    ${c.schedule ? `<button class="sch${S.auto ? '' : ' paused'}${armed ? ' armed' : ''}" data-act="gl-sched" data-val="${esc(c.schedule)}" title="Tap twice to ${S.auto ? 'pause' : 'resume'} the schedule"><ha-icon icon="${S.auto ? 'mdi:calendar-clock' : 'mdi:calendar-remove'}"></ha-icon>${esc(schLabel)}</button>` : ''}</div>
  <div class="gls"><b>${esc(S.head)}</b><i>${esc(S.sub)}</i></div>
  <div class="gtr"><div class="win" style="left:${f1(S.bl)}%;width:${f1(S.bw)}%"></div><div class="now" style="left:calc(${f1(S.np)}% - 1px)"></div></div>
  <div class="glb">${lab(S.bl, lpcHs(S.ON))}${lab(S.bl + S.bw, lpcHs(S.OFF))}</div>
  </div>
  <div class="gtl">${S.L.map((s, i) => this._glTile(s, i)).join('')}</div>
  <div class="gbw">${this._glBright(S.L)}${master}</div>
</section>`;
  }
  _glAct(act, el) {
    const c = this._config.lights_panel, h = this._hass;
    if (!c || !h) return;
    const i = Number(el.dataset.i), l = c.lights[i], val = el.dataset.val;
    if (act === 'gl-toggle') { if (l && lpcToggleLight(h, l)) lpcHaptic(this); }
    else if (act === 'gl-fix') { lpcHaptic(this); h.callService('script', 'turn_on', { entity_id: val }); }
    else if (act === 'gl-master') { if (lpcToggleEntity(h, val)) lpcHaptic(this); }
    else if (act === 'gl-bright') { this._glOpen = !this._glOpen; if (!this._glOpen) this._pend = {}; this._paint(); }
    else if (act === 'gl-apply') { if (l) { lpcHaptic(this); lpcApplyLevels(h, l, (b) => this._glPick(i, b)); this._glOpen = false; } this._paint(); }
    else if (act === 'gl-cancel') { Object.keys(this._pend).filter((k) => k.startsWith(`${i}:`)).forEach((k) => delete this._pend[k]); this._paint(); }
    else if (act === 'gl-sched') {
      // two taps within 4 s: pausing the schedule leaves the lights as they are until it is resumed
      if (Date.now() - this._arm < 4000) {
        this._arm = 0;
        const s = h.states[val];
        h.callService('automation', s && s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: val });
      } else { this._arm = Date.now(); clearTimeout(this._armT); this._armT = setTimeout(() => this._paint(), 4100); }
      this._paint();
    }
  }

  /* ---------- plant carousel: chips (grouped by light) + horizontal scroll-snap rail ---------- */
  _nav(models, dueIdx) {
    const esc = this._esc.bind(this);
    let html = '', last = null;
    models.forEach((m) => {
      const g = m.group || 'Other';
      if (g !== last) { html += `<span class="ng"><ha-icon icon="${m.lit ? 'mdi:lightbulb-on-outline' : 'mdi:window-closed-variant'}"></ha-icon>${esc(g)}</span>`; last = g; }
      const id = `lpc-${m.i}`;
      html += `<button class="nc${this._vis.has(id) ? ' vis' : ''}" data-act="jump" data-val="${id}" style="--pc:${esc(m.p.color || '#4ade80')}"><span class="d"></span>${esc(m.p.name)}${dueIdx.has(m.i) ? '<span class="due" title="Something due today"></span>' : ''}</button>`;
    });
    const a = this._railAt;
    return `<div class="rh"><nav class="pn" aria-label="Plants">${html}</nav><span class="arr"><button data-act="rail" data-val="-1" aria-label="Previous plants" ${a.s ? 'disabled' : ''}><ha-icon icon="mdi:chevron-left"></ha-icon></button><button data-act="rail" data-val="1" aria-label="Next plants" ${a.e ? 'disabled' : ''}><ha-icon icon="mdi:chevron-right"></ha-icon></button></span></div>`;
  }
  _railHook() {
    const rail = this._root.querySelector('.rail');
    if (!rail) return;
    if (rail !== this._railEl) {
      this._railEl = rail; this._seen = new WeakSet();
      if (this._io) this._io.disconnect();
      this._io = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => {
        ents.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= 0.6) this._vis.add(e.target.id); else this._vis.delete(e.target.id); });
        const chips = Array.from(this._root.querySelectorAll('.nc'));
        chips.forEach((b) => b.classList.toggle('vis', this._vis.has(b.dataset.val)));
        /* keep the first visible plant's chip in view in the chip row (phones) */
        const nav = this._root.querySelector('.pn'), first = chips.find((b) => b.classList.contains('vis'));
        if (nav && first && nav.scrollWidth > nav.clientWidth + 4) {
          const l = first.offsetLeft, r = l + first.offsetWidth;
          if (l < nav.scrollLeft + 8 || r > nav.scrollLeft + nav.clientWidth - 8) nav.scrollTo({ left: Math.max(0, l - 60), behavior: this._smooth() });
        }
      }, { root: rail, threshold: [0, 0.6, 1] }) : null;
      rail.addEventListener('scroll', () => this._railEdge(), { passive: true });
    }
    if (this._io) rail.querySelectorAll('.tile').forEach((t) => { if (!this._seen.has(t)) { this._seen.add(t); this._io.observe(t); } });
    this._railEdge();
  }
  _railEdge() {
    const r = this._railEl;
    if (!r || !r.isConnected) return;
    const s = r.scrollLeft < 4, e = r.scrollLeft + r.clientWidth > r.scrollWidth - 4;
    if (s === this._railAt.s && e === this._railAt.e) return;
    this._railAt = { s, e };
    const bs = this._root.querySelectorAll('.arr button');
    if (bs[0]) bs[0].disabled = s;
    if (bs[1]) bs[1].disabled = e;
  }
  _smooth() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
  _jump(id) {
    const t = this.shadowRoot.getElementById(id);
    if (!t) return;
    const r = this._railEl, behavior = this._smooth();
    if (r && r.contains(t)) {
      const pad = parseFloat(getComputedStyle(r).scrollPaddingLeft) || 0;
      r.scrollTo({ left: Math.max(0, t.offsetLeft - pad), behavior });
      // the carousel is below the fold (phone, tapped from the agenda): bring it up — only ever scrolls down
      const rr = r.getBoundingClientRect(), vh = window.innerHeight || 800;
      if (rr.top > vh * 0.55) window.scrollBy({ top: rr.top - 110, behavior });
    } else t.scrollIntoView({ behavior, block: 'nearest' });
    t.classList.remove('ping'); void t.offsetWidth; t.classList.add('ping');
  }

  _paint() {
    if (!this.shadowRoot || !this._config) return;
    const cfg = this._config;
    if (!this._hass) { LwMorph.patch(this._root, `${this._css()}<div class="card"><div class="sk"></div></div>`); return; }
    const season = this._season = lpcSeason(this._grow);
    const models = cfg.plants.map((p, i) => ({ ...lpcModel(this._hass, cfg, p, season), i }));
    const events = this._events(models);
    const dueN = events.filter((e) => e.day === 0 && lpcNeeds(e.st)).length;
    const dueIdx = new Set(events.filter((e) => e.day === 0).map((e) => e.m.i));
    const panel = this._panel();
    const u = this._undo;
    LwMorph.patch(this._root, `${this._css()}
<div class="card">
  ${cfg.agenda === false ? '' : this._agenda(events, dueN, season)}
  ${panel}
  ${this._nav(models, dueIdx)}
  <div class="rail">${models.map((m) => this._tile(m, m.i, season)).join('')}</div>
  ${u ? `<div class="undo"><span><ha-icon icon="mdi:check-circle"></ha-icon>Logged ${this._esc(u.what)} · <b>${this._esc(u.name)}</b></span><button data-act="undo">Undo</button></div>` : ''}
  ${this._err ? `<div class="err">${this._esc(this._err)}</div>` : ''}
</div>`);
    this._railHook();
    if (this._gd) this._gdPaint();
    if (this._wp) this._wpPaint();
  }

  /* ---------- care guide popup (shares the <dialog> with the humidifier popup) ---------- */
  _gdOpen(entity) {
    const p = this._plant(entity);
    if (!p || !this._dlg || !this._hass) return;
    this._hx = null; this._wp = null; clearInterval(this._hxTick);
    const same = this._gd && this._gd.entity === entity;
    this._gd = { entity };
    this._gdPaint();
    if (!same) { const w = this._dlg.querySelector('.hxw'); if (w) w.scrollTop = 0; }
    if (!this._dlg.open) { try { this._dlg.showModal(); } catch (e) { this._dlg.setAttribute('open', ''); } }
  }
  _gdPaint() { if (this._dlg && this._gd && this._hass) LwMorph.patch(this._dlg, this._gdHtml()); }
  _gdHtml() {
    const cfg = this._config, i = cfg.plants.findIndex((x) => x.entity === this._gd.entity);
    const p = cfg.plants[i], season = this._season || lpcSeason(this._grow);
    const m = { ...lpcModel(this._hass, cfg, p, season), i }, esc = this._esc.bind(this), ent = esc(p.entity);
    const g = m.glSt, w = m.wat, sch = this._sched(m);
    let light = '';
    if (m.lit && g) {
      const top = lpcIv(p.top, null), gap = g.l.height && top != null ? f1(g.l.height - top) : null;
      const bits = [g.l.height ? `light face ${g.l.height}″ above the mantel` : g.l.note, gap != null ? `${gap}″ above the top of the plant` : '', p.riser ? `on a ${p.riser}″ riser` : '', g.target ? `set to ${g.target}%` : ''].filter(Boolean);
      light = `<div class="sched"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span><b>${esc(g.l.name)}</b> · ${esc(bits.join(' · '))} · now ${esc(lpcLightWord(g).toLowerCase())}${g.on && g.watts != null ? ` (${lpcWatts(g.watts)} W${g.level ? `, ≈${g.level}%` : ''})` : ''}</span></div>`;
    }
    let gaps = '';
    if (w && w.gaps.length) {
      const shown = w.gaps.slice(-10), inWin = Math.min(w.recent.length, shown.length);
      gaps = `<div class="wgaps"><span class="wgl">Days between waterings</span>${shown.map((x, k) => `<span class="wg${k >= shown.length - inWin ? ' in' : ''}">${x}</span>`).join('')}</div>`;
    }
    return `<div class="hxw gdw" style="--pc:${esc(p.color || '#4ade80')}">
  <header class="hxh">
    <span class="hxi gdi"><ha-icon icon="${esc(p.icon || 'mdi:sprout')}"></ha-icon></span>
    <span class="hxt"><b>${esc(p.name)}</b><i>${esc(p.species || '')}${p.species ? ' · ' : ''}care guide</i></span>
    <button class="hxclose" data-act="hxclose" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
  </header>
  ${this._guide(m, season)}
  <div class="sched"><ha-icon icon="mdi:calendar-sync-outline"></ha-icon><span>${esc(sch.feed)}${sch.water ? `<br>${esc(sch.water)}` : ''}</span></div>
  ${light}${gaps}
  <div class="gdx">
    ${m.last ? `<button class="clear" data-act="clear" data-val="${ent}">Clear last feeding (${esc(this._date(m.last))})</button>` : ''}
    ${w && w.last ? `<button class="clear" data-act="wclear" data-val="${ent}" data-day="${w.last}">Remove last watering (${esc(this._date(lpcDayOf(w.last)))})</button>` : ''}
  </div>
</div>`;
  }

  /* ---------- watering history popup (shares the <dialog>): tap a Watering / Fresh water tracker ----------
   * Soil plants: every logged watering, the gaps between them as a bar chart against the learned rhythm, averages,
   * consistency and trend, and the "Still moist" soil checks Home Assistant's history still holds (~10 days).
   * Water-kept plants: the water changes HA's history still holds, against the fixed cycle. */
  _wpOpen(entity) {
    const p = this._plant(entity);
    const soil = !!(p && p.watering && p.watering.log), fresh = !!(p && p.water && p.water.entity);
    if (!p || (!soil && !fresh) || !this._dlg || !this._hass) return;
    this._hx = null; this._gd = null; clearInterval(this._hxTick);
    const same = this._wp && this._wp.entity === entity;
    this._wp = { entity, soil, seen: null, err: null, arm: null };
    this._wpPaint();
    if (!same) { const w = this._dlg.querySelector('.hxw'); if (w) w.scrollTop = 0; }
    if (!this._dlg.open) { try { this._dlg.showModal(); } catch (e) { this._dlg.setAttribute('open', ''); } }
    this._wpFetch();
  }
  /* the dates an input_datetime held over the last 60 days (as far back as the recorder keeps) */
  async _wpFetch() {
    const x = this._wp, p = x && this._plant(x.entity);
    if (!x || !p || !this._hass) return;
    const id = x.soil ? p.watering.checked : p.water.entity;
    if (!id) { x.seen = []; this._wpPaint(); return; }
    const t1 = Date.now(), t0 = t1 - 60 * 86400000, tok = (this._wpTok = (this._wpTok || 0) + 1);
    try {
      const r = await this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(),
        entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false,
      });
      if (tok !== this._wpTok || this._wp !== x) return;
      const days = new Set();
      lpcHxRows(r && r[id], false).forEach((row) => { const d = String(row.s || '').slice(0, 10); if (LPC_DAY_RE.test(d) && d >= '2001-01-01') days.add(d); });
      x.seen = [...days].sort();
    } catch (err) {
      if (tok !== this._wpTok || this._wp !== x) return;
      x.seen = []; x.err = (err && err.message) || 'Couldn’t load the history';
    }
    this._wpPaint();
  }
  /* remove one logged watering: first tap arms the row ("Remove?"), a second tap within 4 s removes it */
  _wpDel(plantEntity, day) {
    const x = this._wp; if (!x || !LPC_DAY_RE.test(day || '')) return;
    clearTimeout(this._wpArmT);
    if (x.arm === day) { x.arm = null; this._wLog(plantEntity, day, 'remove'); }
    else { x.arm = day; this._wpArmT = setTimeout(() => { if (this._wp === x) { x.arm = null; this._wpPaint(); } }, 4000); }
    this._wpPaint();
  }
  _wpPaint() { if (this._dlg && this._wp && this._hass) LwMorph.patch(this._dlg, this._wpHtml()); }
  _wpHtml() {
    const cfg = this._config, x = this._wp, i = cfg.plants.findIndex((q) => q.entity === x.entity);
    const p = cfg.plants[i], season = this._season || lpcSeason(this._grow);
    const m = { ...lpcModel(this._hass, cfg, p, season), i }, esc = this._esc.bind(this), ent = esc(p.entity);
    const D = (k) => this._date(lpcDayOf(k)), WD = (k) => lpcDayOf(k).toLocaleDateString(undefined, { weekday: 'short' });
    const plus = (k, n) => { const d = lpcDayOf(k); d.setDate(d.getDate() + n); return lpcKey(d); };
    const dd = (n) => (n == null ? '—' : this._typ(Math.round(n * 2) / 2));
    const stateDay = (id) => { const s = id && this._hass.states[id]; const d = s ? String(s.state).slice(0, 10) : ''; return LPC_DAY_RE.test(d) && d >= '2001-01-01' ? d : null; };
    const BLUE = '#38bdf8', soil = x.soil;
    const close = '<button class="hxclose" data-act="hxclose" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>';

    /* ---- the dates, the rhythm they're judged against, and the four headline numbers ---- */
    let dates, r, win, kpis, checks = [], noun, how, empty;
    if (soil) {
      const w = m.wat, S = w.S, need = S.learn + 1;
      dates = w.dates; win = S.window; noun = 'watering';
      r = w.learned != null ? { typical: w.learned, check: w.checkDay, dry: Math.floor(w.learned + 0.5) + 2, guide: false }
        : w.guide != null ? { typical: w.guide, check: w.guide, dry: null, guide: true } : null;
      const seen = new Set(x.seen || []), cur = stateDay(w.w.checked); if (cur) seen.add(cur);
      checks = dates.length ? [...seen].filter((d) => d >= dates[0] && d <= w.today).sort() : [];
      const sc = w.status === 'ok' ? BLUE : LPC_STATUS[w.status] || '#9aa0aa';
      let next;
      if (w.status === 'missing' || w.status === 'unlogged') next = ['—', '', w.status === 'missing' ? 'Log helper missing' : 'Log a watering to start'];
      else if (w.status === 'checked') next = [String(Math.max(0, lpcGap(w.today, lpcKey(w.recheckOn)))), 'd', `Still moist · recheck ${this._date(w.recheckOn)}`];
      else if (w.status === 'ok') next = w.left == null ? ['—', '', 'No check rhythm yet'] : [String(w.left), 'd', `Check ${D(plus(w.last, w.checkDay))}${r && r.dry ? ` · probably dry ${D(plus(w.last, r.dry))}` : ''}`];
      else if (w.status === 'due') next = ['Today', '', `Day ${w.since}${r && r.dry ? ` · probably dry ${D(plus(w.last, r.dry))}` : ''}`];
      else next = [`+${w.since - w.checkDay}`, 'd', 'Probably dry — water it'];
      kpis = [
        { k: BLUE, icon: 'mdi:watering-can-outline', cap: 'Last watered', b: !w.last ? '—' : w.since === 0 ? 'Today' : String(w.since), u: w.last && w.since ? 'd ago' : '', i: w.last ? `${WD(w.last)} ${D(w.last)}` : 'Not logged yet' },
        w.learned != null
          ? { k: BLUE, icon: 'mdi:sprout-outline', cap: 'Dries out in', b: `~${this._typ(w.learned)}`, u: 'd', i: `median of the last ${w.recent.length} gaps` }
          : { k: '#cbd5e1', icon: 'mdi:school-outline', cap: 'Learning', b: `${Math.min(dates.length, need)}/${need}`, u: '', i: w.guide ? `until then: check every ${w.guide} d` : 'log a few more waterings' },
        { k: sc, icon: 'mdi:hand-water', cap: 'Soil check', b: next[0], u: next[1], i: next[2] },
        { k: BLUE, icon: 'mdi:counter', cap: 'Logged', b: String(dates.length), u: dates.length === 1 ? 'watering' : 'waterings', i: dates.length ? `since ${D(dates[0])}` : 'the log keeps the last 20' },
      ];
      how = `Once ${S.learn} gaps are logged, the typical dry-down is the median of the last ${S.window} gaps (the bright bars).`
        + ` The soil check comes at typical × ${S.factor}${w.learned != null ? ` (day ${w.checkDay})` : ''} and from day ${w.learned != null ? r.dry : '(typical + 2)'} it counts as probably dry.`
        + ` “Still moist” pushes the check back ${S.recheck} days. The log keeps the 20 most recent waterings; soil checks come from Home Assistant’s history, which reaches back about 10 days.`;
      empty = w.status === 'missing' ? `${w.w.log} isn’t in Home Assistant.` : 'No waterings logged yet. Water when the soil is dry, then tap Watered — after a few, this fills in.';
    } else {
      const fw = m.water;
      const seen = new Set(x.seen || []), cur = fw.last ? lpcKey(fw.last) : null; if (cur) seen.add(cur);
      dates = [...seen].sort(); win = Infinity; noun = 'water change';
      r = { typical: fw.iv, check: Math.max(1, fw.iv - 1), dry: fw.iv + 1, guide: false };
      const sc = fw.status === 'ok' || fw.status === 'soon' ? BLUE : LPC_STATUS[fw.status] || '#9aa0aa';
      const next = !fw.last ? ['—', '', 'Log a water change to start'] : fw.left < 0 ? [`+${-fw.left}`, 'd', 'Overdue — change it'] : fw.left === 0 ? ['Today', '', 'Change the water today'] : [String(fw.left), 'd', `Next ${this._date(new Date(fw.last.getTime() + fw.iv * 86400000))}`];
      kpis = [
        { k: BLUE, icon: 'mdi:water-sync', cap: 'Last changed', b: !fw.last ? '—' : fw.since === 0 ? 'Today' : String(fw.since), u: fw.last && fw.since ? 'd ago' : '', i: fw.last ? `${WD(cur)} ${this._date(fw.last)}` : 'Not logged yet' },
        { k: BLUE, icon: 'mdi:calendar-sync-outline', cap: 'Cycle', b: String(fw.iv), u: 'd', i: 'fresh water every' },
        { k: sc, icon: 'mdi:calendar-clock', cap: 'Next change', b: next[0], u: next[1], i: next[2] },
        { k: BLUE, icon: 'mdi:counter', cap: 'Changes seen', b: x.seen ? String(dates.length) : '…', u: '', i: 'in HA’s history (~10 days)' },
      ];
      how = 'The card only stores the latest water change, so earlier ones come from Home Assistant’s history, which reaches back about 10 days.';
      empty = 'No water changes logged yet.';
    }
    const st = lpcWaterStats(dates, r && !r.guide ? r : null, win);
    const kpiHtml = `<div class="wpk">${kpis.map((k) => `<div class="hxk" style="--k:${k.k}"><span><ha-icon icon="${k.icon}"></ha-icon>${esc(k.cap)}</span><b>${esc(k.b)}${k.u ? `<small>${esc(k.u)}</small>` : ''}</b><i>${esc(k.i)}</i></div>`).join('')}</div>`;
    const head = `<header class="hxh">
    <span class="hxi wpi"><ha-icon icon="${soil ? 'mdi:watering-can' : 'mdi:water-sync'}"></ha-icon></span>
    <span class="hxt"><b>${esc(p.name)}</b><i>${esc(p.species || '')}${p.species ? ' · ' : ''}${soil ? 'watering history' : 'water changes'}</i></span>
    ${close}
  </header>`;
    if (!dates.length) {
      return `<div class="hxw wpw">${head}${kpiHtml}<div class="hxmsg">${esc(x.seen || soil ? empty : 'Loading…')}</div><div class="sched"><ha-icon icon="mdi:information-outline"></ha-icon><span>${esc(how)}</span></div></div>`;
    }

    /* ---- chart: one bar per gap (oldest → newest) + the gap that's still running ---- */
    const KLAB = soil ? { early: 'before the check day', ok: 'in the check window', late: 'after it was probably dry' } : { early: 'early', ok: 'on time', late: 'late' };
    const KCOL = { early: '#94a3b8', ok: BLUE, late: '#f5b83d' };
    const last = dates[dates.length - 1], today = lpcKey(new Date()), running = lpcGap(last, today);
    const cols = st.gaps.slice(-14).map((g) => ({ ...g }));
    const ymax = Math.max(5, ...cols.map((g) => g.d), running, r ? (r.dry || r.typical) + 1 : 0) + 1;
    const pc = (v) => f1(Math.min(100, (v / ymax) * 100));
    const every = Math.ceil((cols.length + 1) / 8);
    const colHtml = cols.map((g, k) => {
      const tip = `${D(g.from)} → ${D(g.to)} · ${g.d} day${g.d === 1 ? '' : 's'}${g.k ? ` · ${KLAB[g.k]}` : ''}${g.odd ? ` · unusually ${g.odd}` : ''}`;
      return `<div class="wpcol${g.win ? ' in' : ''}${g.odd ? ' odd' : ''}" style="--bc:${g.k ? KCOL[g.k] : BLUE}" title="${esc(tip)}"><span class="bar" style="height:${pc(g.d)}%"></span><b style="bottom:${pc(g.d)}%">${g.d}</b></div>`;
    }).join('');
    const nowSc = soil ? (m.wat.status === 'ok' ? BLUE : LPC_STATUS[m.wat.status] || BLUE) : (m.water.status === 'ok' || m.water.status === 'soon' ? BLUE : LPC_STATUS[m.water.status] || BLUE);
    const nowCol = `<div class="wpcol now" style="--bc:${nowSc}" title="${esc(`Since ${D(last)} · day ${running}, still going`)}"><span class="bar" style="height:${pc(Math.max(running, 0.15))}%"></span><b style="bottom:${pc(running)}%">${running}</b></div>`;
    const xl = [...cols.map((g, k) => (k % every === 0 ? D(g.to) : '')), 'now'].map((t) => `<span>${esc(t)}</span>`).join('');
    let guides = '';
    if (r && !r.guide && r.dry != null) guides += `<div class="wpband" style="bottom:${pc(r.check)}%;height:${f1(pc(r.dry) - pc(r.check))}%"></div>`;
    if (r) guides += `<div class="wpline" style="bottom:${pc(r.typical)}%"><span>${r.guide ? 'care guide' : soil ? 'typical' : 'cycle'} ${dd(r.typical)} d</span></div>`;
    const legend = [];
    if (cols.length && st.early + st.ok + st.late) {
      ['early', 'ok', 'late'].forEach((k) => { if (st[k]) legend.push(`<span class="hxpill"><i style="background:${KCOL[k]}"></i>${st[k]} ${esc(KLAB[k])}</span>`); });
    }
    if (st.odd) legend.push(`<span class="hxpill odd"><i></i>${st.odd} unusual gap${st.odd === 1 ? '' : 's'}</span>`);
    if (soil && st.n > win) legend.push(`<span class="hxpill"><i class="dim"></i>dim = older than the last ${win}</span>`);
    if (r && !r.guide && r.dry != null) legend.push(`<span class="hxpill"><i class="bd"></i>${soil ? 'check window' : 'due'}</span>`);
    const chart = `<section class="hxc wpc">
    <div class="hxch"><span class="hxct"><ha-icon icon="mdi:chart-bar"></ha-icon>Days between ${noun}s</span>
      <span class="hxrd"><b>${st.n ? `${dd(st.med)} d` : '—'}</b><i>${st.n ? `median of ${st.n} gap${st.n === 1 ? '' : 's'}` : 'needs two ' + noun + 's'}</i></span></div>
    <div class="wpp">${guides}<div class="wpcols">${colHtml}${nowCol}</div></div>
    <div class="wpx">${xl}</div>
    ${legend.length ? `<div class="hxft">${legend.join('')}</div>` : ''}
  </section>`;

    /* ---- stats ---- */
    const tr = st.trend, skip = st.odd ? ` · unusual gap${st.odd === 1 ? '' : 's'} left out` : '';
    const stats = st.n ? [
      ['Average', st.mean != null ? `${st.mean.toFixed(1).replace(/\.0$/, '')} d` : '—', `median ${dd(st.med)} d${skip}`],
      ['Range', st.min === st.max ? `${st.min} d` : `${st.min}–${st.max} d`, 'shortest – longest'],
      ['Pace', st.mean ? `≈${(30 / st.mean).toFixed(1).replace(/\.0$/, '')}` : '—', `${noun}s a month`],
      ['Consistency', st.steady ? st.steady[0] : '—', st.steady ? st.steady[1] : 'needs 3 regular gaps'],
      ['Trend', !tr ? '—' : tr.dir === 'up' ? `Longer · +${dd(tr.diff)} d` : tr.dir === 'down' ? `Shorter · −${dd(-tr.diff)} d` : 'Holding steady', !tr ? 'needs 4 regular gaps' : `last ${tr.h} vs the ${tr.h} before${skip}`],
      soil
        ? ['Soil checks', String(checks.length), checks.length ? `“still moist”, last ${D(checks[checks.length - 1])}` : 'none in the last ~10 days']
        : ['On time', st.early + st.ok + st.late ? `${st.ok + st.early} of ${st.n}` : '—', `within the ${r.typical}-day cycle`],
    ].map(([a, b, c]) => `<div class="wps"><i>${esc(a)}</i><b>${esc(b)}</b><small>${esc(c)}</small></div>`).join('') : '';

    /* ---- history list, newest first: waterings (with the gap before each) and soil checks ---- */
    const busy = this._busy[`w:${p.entity}`];
    const rows = [];
    dates.forEach((d, j) => {
      const g = j ? st.gaps[j - 1] : null;
      const sub = !g ? `First ${noun} in the log`
        : `${g.d} d after the one before${g.k ? ` · ${KLAB[g.k]}` : ''}${g.odd === 'short' ? ' · much shorter than usual — logged twice?' : g.odd === 'long' ? ' · much longer than usual — one missed?' : ''}`;
      const arm = x.arm === d;
      const del = soil ? `<button class="wpdel${arm ? ' arm' : ''}" data-act="wpdel" data-val="${ent}" data-day="${d}" ${busy ? 'disabled' : ''} aria-label="${esc(arm ? `Tap again to remove ${D(d)}` : `Remove the watering on ${D(d)}`)}" title="${arm ? 'Tap again to remove' : 'Remove this watering'}">${arm ? 'Remove?' : '<ha-icon icon="mdi:close"></ha-icon>'}</button>` : '';
      rows.push({ d, o: 1, html: `<li class="wpr${g && g.odd ? ' odd' : ''}" style="--bc:${g && g.k ? KCOL[g.k] : BLUE}"><span class="wpd"><b>${esc(WD(d))}</b><i>${esc(D(d))}</i></span><span class="wpm"><ha-icon icon="${soil ? 'mdi:watering-can' : 'mdi:water-sync'}"></ha-icon></span><span class="wpt"><b>${soil ? 'Watered' : 'Water changed'}${d === today ? ' · today' : ''}</b><i>${esc(sub)}</i></span>${g ? `<span class="wpg">${g.d} d</span>` : '<span></span>'}${del}</li>` });
    });
    checks.forEach((d) => {
      const before = dates.filter((w) => w <= d).pop();
      rows.push({ d, o: 2, html: `<li class="wpr chk"><span class="wpd"><b>${esc(WD(d))}</b><i>${esc(D(d))}</i></span><span class="wpm"><ha-icon icon="mdi:hand-water"></ha-icon></span><span class="wpt"><b>Checked · still moist</b><i>${before ? `day ${lpcGap(before, d)} after watering` : ''}</i></span><span></span>${soil ? '<span></span>' : ''}</li>` });
    });
    rows.sort((a, b) => (a.d === b.d ? b.o - a.o : a.d < b.d ? 1 : -1));
    const list = `<section class="hxc wpl"><div class="hxch"><span class="hxct"><ha-icon icon="mdi:history"></ha-icon>History</span><span class="hxrd"><i>${dates.length} ${noun}${dates.length === 1 ? '' : 's'}${checks.length ? ` · ${checks.length} soil check${checks.length === 1 ? '' : 's'}` : ''}</i></span></div>
    <ol class="wpli${soil ? ' del' : ''}">${rows.map((q) => q.html).join('')}</ol></section>`;

    return `<div class="hxw wpw">
  ${head}
  ${kpiHtml}
  ${chart}
  ${stats ? `<div class="wpsg">${stats}</div>` : ''}
  ${list}
  <div class="sched"><ha-icon icon="mdi:information-outline"></ha-icon><span>${esc(how)}</span></div>
  ${x.err ? `<div class="hxmsg err">${esc(x.err)}</div>` : ''}
  ${this._err ? `<div class="hxmsg err">${esc(this._err)}</div>` : ''}
</div>`;
  }

  /* ---------- humidifier popup: humidity + temperature history, on/off, Auto ---------- */
  _hxEnts(h) { return { sw: h.entity, power: h.power, hum: h.history_humidity || h.humidity, temp: h.temperature, auto: h.automation }; }
  _hxOpen(plantEntity) {
    const p = this._config.plants.find((x) => x.entity === plantEntity);
    if (!p || !p.humidifier || !p.humidifier.entity || !this._dlg || !this._hass) return;
    this._gd = null; this._wp = null;
    this._hx = { p, h: p.humidifier, range: this._hxRange || 24, data: null, err: null, hov: null, busy: null };
    this._hxSig = '';
    this._hxPaint();
    if (!this._dlg.open) { try { this._dlg.showModal(); } catch (e) { this._dlg.setAttribute('open', ''); } }
    clearInterval(this._hxTick);
    this._hxTick = setInterval(() => this._hxPaint(), 30000);      // keeps "Reported … ago" current
    this._hxFetch();
  }
  async _hxFetch() {
    const x = this._hx; if (!x || !this._hass) return;
    const e = this._hxEnts(x.h), ids = [e.hum, e.temp, e.sw].filter(Boolean);
    const t1 = Date.now(), t0 = t1 - x.range * 3600000, tok = (this._hxTok = (this._hxTok || 0) + 1);
    x.data = null; x.err = null; this._hxPaint();
    try {
      const r = await this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(),
        entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
      });
      if (tok !== this._hxTok || this._hx !== x) return;
      x.data = { hum: lpcHxRows(r[e.hum], true), temp: e.temp ? lpcHxRows(r[e.temp], true) : [], sw: lpcHxRows(r[e.sw], false) };
    } catch (err) {
      if (tok !== this._hxTok || this._hx !== x) return;
      x.err = (err && err.message) || 'Couldn’t load the history';
    }
    this._hxPaint();
  }
  /* new readings while the popup is open are appended, so the lines keep moving without re-fetching */
  _hxLive(hass) {
    const x = this._hx; if (!x || !x.data) return;
    const e = this._hxEnts(x.h);
    [['hum', e.hum, true], ['temp', e.temp, true], ['sw', e.sw, false]].forEach(([k, id, num]) => {
      const s = id && hass.states[id]; if (!s) return;
      const t = Date.parse(s.last_changed), arr = x.data[k], last = arr[arr.length - 1];
      if (!isFinite(t) || (last && last.t >= t)) return;
      if (num) { const v = parseFloat(s.state); arr.push({ t, v: isFinite(v) ? v : null }); } else arr.push({ t, s: s.state });
    });
  }
  async _hxDo(kind) {
    const x = this._hx; if (!x || x.busy || !this._hass) return;
    const e = this._hxEnts(x.h), id = kind === 'sw' ? e.sw : e.auto, s = id && this._hass.states[id];
    if (!s) return;
    x.busy = kind; this._hxPaint();
    await this._call(id.split('.')[0], s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: id });
    if (this._hx === x) { x.busy = null; this._hxPaint(); }
  }
  _hxPoint(ev, down) {
    const x = this._hx; if (!x || !x.data || !x.view) return;
    const plot = ev.composedPath().find((n) => n.classList && n.classList.contains('hxp'));
    if (!plot) { if (x.hov != null && (ev.pointerType === 'mouse' || down)) { x.hov = null; this._hxQueue(); } return; }
    const r = plot.getBoundingClientRect(), f = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    x.hov = x.view.t0 + f * (x.view.t1 - x.view.t0); this._hxQueue();
  }
  _hxQueue() { if (this._hxRaf) return; this._hxRaf = requestAnimationFrame(() => { this._hxRaf = 0; this._hxPaint(); }); }
  _hxPaint() { if (this._dlg && this._hx && this._hass) LwMorph.patch(this._dlg, this._hxHtml()); }
  _hxWhen(t) {
    const d = new Date(t), today = new Date().toDateString() === d.toDateString();
    const tm = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    return today ? tm : `${d.toLocaleDateString(undefined, { weekday: 'short' })} ${tm}`;
  }
  _hxNum(v, dg) { return v == null || !isFinite(v) ? '—' : v.toFixed(dg); }

  /* one history chart: line + soft fill, target band, humidifier-on spans, "sensor moved" marker, hover readout */
  _hxChart(o) {
    const x = this._hx, { t0, t1 } = x.view;
    const head = (right) => `<div class="hxch"><span class="hxct"><ha-icon icon="${o.icon}"></ha-icon>${o.title}</span>${right}</div>`;
    if (x.err) return `<section class="hxc">${head('')}<div class="hxmsg">${this._esc(x.err)}</div></section>`;
    if (!x.data) return `<section class="hxc">${head('')}<div class="hxsk"></div></section>`;
    /* readings inside the window; the one in force at the start is pinned to the left edge, the latest held to now */
    const raw = o.pts, vis = [];
    let prev = null;
    raw.forEach((p) => { if (p.t < t0) prev = p; else vis.push(p); });
    if (prev) vis.unshift({ t: t0, v: prev.v });
    const lastV = vis.length ? vis[vis.length - 1] : null;
    if (lastV && lastV.v != null && lastV.t < t1) vis.push({ t: t1, v: lastV.v });
    const vals = vis.filter((p) => p.v != null).map((p) => p.v);
    if (!vals.length) return `<section class="hxc">${head('')}<div class="hxmsg">No readings in this period</div></section>`;
    const since = o.since && o.since > t0 && o.since < t1 ? o.since : null;
    const st = lpcHxStats(vis, t0, t1, since, o.atLeast);
    let y0 = Math.min(...vals), y1 = Math.max(...vals);
    if (o.band && o.fitBand) { y0 = Math.min(y0, o.band[0]); y1 = Math.max(y1, o.band[1]); }
    y0 -= o.pad; y1 += o.pad;
    if (y1 - y0 < o.minSpan) { const c = (y0 + y1) / 2; y0 = c - o.minSpan / 2; y1 = c + o.minSpan / 2; }
    const step = lpcHxStep(y1 - y0); y0 = Math.floor(y0 / step) * step; y1 = Math.ceil(y1 / step) * step;
    const W = 600, H = 150, X = (t) => ((t - t0) / (t1 - t0)) * W, Y = (v) => H - ((v - y0) / (y1 - y0)) * H;
    const pts = lpcHxThin(vis, t0, t1, 360);
    let line = '', area = '', seg = [];
    const close = () => {
      if (!seg.length) return;
      line += `M${seg.map(([a, b]) => `${f1(a)},${f1(b)}`).join('L')}`;
      area += `M${f1(seg[0][0])},${H}L${seg.map(([a, b]) => `${f1(a)},${f1(b)}`).join('L')}L${f1(seg[seg.length - 1][0])},${H}Z`;
      seg = [];
    };
    pts.forEach((p) => { if (p.v == null) close(); else seg.push([X(p.t), Y(p.v)]); });
    close();
    const grid = [];
    for (let v = y0 + step; v < y1 - step / 10; v += step) grid.push(v);
    const pct = (v) => f1((Y(v) / H) * 100);
    /* time ticks: hourly up to 6 h, every 2 h up to 12 h, every 6 h for a day, midnights for longer ranges */
    const ticks = [], tk = new Date(t0), hs = x.range <= 6 ? 1 : x.range <= 12 ? 2 : 6;
    if (x.range <= 24) { tk.setMinutes(0, 0, 0); tk.setHours(Math.ceil(tk.getHours() / hs) * hs); } else { tk.setHours(24, 0, 0, 0); }
    for (let g = 0; g < 12 && tk.getTime() < t1; g++) {
      const t = tk.getTime();
      if (t > t0) ticks.push({ t, l: x.range <= 24 ? tk.toLocaleTimeString(undefined, x.range <= 6 ? { hour: 'numeric', minute: '2-digit' } : { hour: 'numeric' }) : tk.toLocaleDateString(undefined, { weekday: 'short' }) });
      if (x.range <= 24) tk.setHours(tk.getHours() + hs); else tk.setDate(tk.getDate() + 1);
    }
    const band = o.band ? [Math.max(o.band[0], y0), Math.min(o.band[1], y1)] : null;
    const spans = (o.spans || []).map(([a, b]) => `<rect class="on" x="${f1(X(a))}" y="0" width="${f1(Math.max(1.5, X(b) - X(a)))}" height="${H}"/><rect class="onb" x="${f1(X(a))}" y="${H - 5}" width="${f1(Math.max(1.5, X(b) - X(a)))}" height="5"/>`).join('');
    /* hover */
    let right, cur = '';
    if (x.hov != null) {
      const at = lpcHxAt(vis, x.hov);
      const v = at ? at.v : null, onAt = (o.spans || []).some(([a, b]) => x.hov >= a && x.hov <= b);
      right = `<span class="hxrd"><b>${this._hxNum(v, o.dg)}${o.unit}</b><i>${this._esc(this._hxWhen(x.hov))}${o.spans ? ` · <em class="${onAt ? 'on' : ''}">humidifier ${onAt ? 'on' : 'off'}</em>` : ''}</i></span>`;
      cur = `<span class="hxcur" style="left:${f1(((x.hov - t0) / (t1 - t0)) * 100)}%"></span>${v != null ? `<span class="hxdot" style="left:${f1(((x.hov - t0) / (t1 - t0)) * 100)}%;top:${pct(v)}%"></span>` : ''}`;
    } else {
      const now = o.now != null && isFinite(o.now) ? o.now : vals[vals.length - 1];
      right = `<span class="hxrd"><b>${this._hxNum(now, o.dg)}${o.unit}</b>${st ? `<i>low ${this._hxNum(st.lo, o.dg)} · high ${this._hxNum(st.hi, o.dg)} · avg ${this._hxNum(st.avg, o.dg)}</i>` : ''}</span>`;
    }
    const sx = since ? f1(X(since)) : null;
    return `<section class="hxc" style="--lc:${o.color}">
  ${head(right)}
  <div class="hxp">
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="hxg-${o.key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.color}" stop-opacity=".28"/><stop offset="1" stop-color="${o.color}" stop-opacity="0"/></linearGradient></defs>
      ${spans}
      ${band && band[1] > band[0] ? `<rect class="band" x="0" y="${f1(Y(band[1]))}" width="${W}" height="${f1(Y(band[0]) - Y(band[1]))}"/>` : ''}
      ${grid.map((v) => `<line class="gl" x1="0" x2="${W}" y1="${f1(Y(v))}" y2="${f1(Y(v))}"/>`).join('')}
      ${ticks.map((k) => `<line class="gv" x1="${f1(X(k.t))}" x2="${f1(X(k.t))}" y1="0" y2="${H}"/>`).join('')}
      <path class="ar" d="${area}" fill="url(#hxg-${o.key})"/>
      <path class="ln" d="${line}"/>
      ${sx != null ? `<rect class="old" x="0" y="0" width="${sx}" height="${H}"/><line class="mv" x1="${sx}" x2="${sx}" y1="0" y2="${H}"/>` : ''}
    </svg>
    ${grid.map((v) => `<span class="hxy" style="top:${pct(v)}%">${v % 1 ? v.toFixed(1) : v}</span>`).join('')}
    ${band && o.bandLabel && band[1] > band[0] ? `<span class="hxbl" style="top:${pct(band[1])}%">${o.bandLabel}</span>` : ''}
    ${sx != null && X(since) > 70 ? `<span class="hxmv" style="right:${f1(100 - (X(since) / W) * 100)}%">${this._esc(o.sinceLabel || 'Earlier readings')}</span>` : ''}
    ${cur}
  </div>
  <div class="hxx-ax">${ticks.map((k) => { const l = ((k.t - t0) / (t1 - t0)) * 100; return l > 4 && l < 96 ? `<span style="left:${f1(l)}%">${this._esc(k.l)}</span>` : ''; }).join('')}</div>
  ${o.foot ? `<div class="hxft">${o.foot}</div>` : ''}
</section>`;
  }

  _hxHtml() {
    const x = this._hx, h = x.h, hass = this._hass, e = this._hxEnts(h);
    const lo = lpcIv(h.low, 55), hi = lpcIv(h.high, 60), tlo = lpcIv(h.temp_low, 65), thi = lpcIv(h.temp_high, 75);
    const s = lpcHum(hass, h);
    const sw = hass.states[e.sw], pw = e.power ? hass.states[e.power] : null, au = e.auto ? hass.states[e.auto] : null;
    const hS = hass.states[e.hum], tS = e.temp ? hass.states[e.temp] : null;
    const hv = hS ? parseFloat(hS.state) : NaN, tv = tS ? parseFloat(tS.state) : NaN;
    const tu = (tS && tS.attributes && tS.attributes.unit_of_measurement) || '°';
    const on = !!sw && sw.state === 'on', un = s.status === 'un', auto = au ? au.state === 'on' : null;
    const w = pw ? parseFloat(pw.state) : NaN;
    const t1 = Date.now(), t0 = t1 - x.range * 3600000;
    /* when a sensor last checked in: last_reported (also bumped by unchanged readings) or last_updated */
    const repOf = (st, show) => {
      if (!show) return '';
      const at = st ? Math.max(Date.parse(st.last_reported) || 0, Date.parse(st.last_updated) || 0) : 0;
      const off = !st || st.state === 'unavailable' || st.state === 'unknown';
      const stale = !!at && t1 - at > lpcIv(h.stale_minutes, 120) * 60000;
      return `<div class="hxrep${off || stale ? ' stale' : ''}" title="${at ? this._esc(new Date(at).toLocaleString()) : ''}"><span class="d"></span>${off ? 'Sensor offline' : at ? `Reported ${lpcAgo(t1 - at)}${stale ? ' · check battery' : ''}` : 'No report yet'}</div>`;
    };
    const hRep = repOf(hS, true), rep = repOf(tS, !!e.temp);
    x.view = { t0, t1 };
    const since = h.since ? Date.parse(h.since) : null;
    const word = { run: 'Running', idle: 'Off', dry: 'On — but not running', un: 'Offline' }[s.status];
    const when = sw && isFinite(Date.parse(sw.last_changed)) ? ` since ${this._hxWhen(Date.parse(sw.last_changed))}` : '';
    const hm = !isFinite(hv) ? ['#9aa0aa', 'No reading'] : hv < lo ? ['#f5b83d', 'Too dry'] : hv <= hi ? ['#4ade80', 'Just right'] : ['#7dd3fc', 'Humid'];
    const tm = !isFinite(tv) ? ['#9aa0aa', 'No reading'] : tv < tlo ? ['#7dd3fc', 'Cool'] : tv <= thi ? ['#4ade80', 'Comfortable'] : ['#f5b83d', 'Warm'];
    const note = un ? 'The humidifier’s plug isn’t responding.'
      : s.status === 'dry' ? 'It’s switched on but isn’t drawing any power — the tank is probably empty.'
      : auto === true ? `Auto turns it on below ${lo}% and off at ${hi}%. If you switch it yourself, that holds until the air next crosses ${lo}% or ${hi}%.`
      : auto === false ? 'Auto is paused — the humidifier stays the way you leave it until you turn Auto back on.' : '';
    const d = x.data;
    const spans = d ? lpcHxSpans(d.sw, t0, t1) : [];
    const ran = spans.reduce((a, [p, q]) => a + (q - p), 0);
    const hst = d ? lpcHxStats(d.hum, t0, t1, since && since > t0 ? since : null, lo) : null;
    const humFoot = d ? `<span class="hxpill on"><i></i>Ran ${ran ? lpcDur(ran) : 'not at all'}${spans.length > 1 ? ` · ${spans.length} times` : ''}</span>${hst && hst.above != null ? `<span class="hxpill"><i class="ok"></i>At or above ${lo}% for ${Math.round(hst.above * 100)}% of the time</span>` : ''}` : '';
    const busy = x.busy;
    return `<div class="hxw">
  <header class="hxh">
    <span class="hxi${s.status === 'run' ? ' on' : ''}${s.status === 'dry' || un ? ' warn' : ''}"><ha-icon icon="${s.status === 'run' ? 'mdi:air-humidifier' : 'mdi:air-humidifier-off'}"></ha-icon></span>
    <span class="hxt"><b>${this._esc(x.p.name)} humidifier</b><i>${word}${s.status !== 'un' ? when : ''}${on && isFinite(w) ? ` · ${lpcWatts(w)} W` : ''}</i></span>
    <button class="hxclose" data-act="hxclose" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
  </header>
  <div class="hxnow">
    <div class="hxk" style="--k:${hm[0]}"><span><ha-icon icon="mdi:water-percent"></ha-icon>Humidity</span><b>${isFinite(hv) ? Math.round(hv) : '—'}<small>%</small></b><i><em>${hm[1]}</em> · target ${lo}–${hi}%</i>${hRep}</div>
    <div class="hxk" style="--k:${tm[0]}"><span><ha-icon icon="mdi:thermometer"></ha-icon>Temperature</span><b>${isFinite(tv) ? tv.toFixed(1) : '—'}<small>${this._esc(tu)}</small></b><i><em>${tm[1]}</em> · ${tlo}–${thi}${this._esc(tu)}</i>${rep}</div>
  </div>
  <div class="hxctl">
    <button class="hxsw${on ? ' on' : ''}" data-act="hxsw" ${un || busy ? 'disabled' : ''} aria-pressed="${on}">
      <span class="hxpw">${busy === 'sw' ? '<ha-icon class="spin" icon="mdi:loading"></ha-icon>' : '<ha-icon icon="mdi:power"></ha-icon>'}</span>
      <span class="hxsl"><b>${un ? 'Offline' : on ? 'On' : 'Off'}</b><i>${un ? 'Plug not responding' : `Tap to turn ${on ? 'off' : 'on'}`}</i></span>
    </button>
    ${au ? `<button class="hxau${auto ? ' on' : ''}" data-act="hxauto" role="switch" aria-checked="${!!auto}" ${busy ? 'disabled' : ''}>
      <span class="hxsl"><b>Auto</b><i>${auto ? `Keeps ${lo}–${hi}%` : 'Paused'}</i></span>
      <span class="tg">${busy === 'auto' ? '<ha-icon class="spin" icon="mdi:loading"></ha-icon>' : '<span></span>'}</span>
    </button>` : ''}
  </div>
  ${note ? `<p class="hxnote${s.status === 'dry' || un ? ' warn' : auto === false ? ' paused' : ''}"><ha-icon icon="${s.status === 'dry' ? 'mdi:water-alert-outline' : un ? 'mdi:power-plug-off-outline' : auto === false ? 'mdi:pause-circle-outline' : 'mdi:information-outline'}"></ha-icon><span>${note}</span></p>` : ''}
  <div class="hxbar"><span class="hxlbl">History</span>
    <nav class="hxr" aria-label="History range">${LPC_HX_RANGES.map(([r, l]) => `<button class="${r === x.range ? 'on' : ''}" data-act="hxrange" data-val="${r}" aria-pressed="${r === x.range}">${l}</button>`).join('')}</nav>
  </div>
  ${this._hxChart({ key: 'h', title: 'Humidity', icon: 'mdi:water-percent', color: '#38bdf8', unit: '%', dg: 0, pts: d ? d.hum : [], now: hv, band: [lo, hi], fitBand: true, bandLabel: `${lo}–${hi}% target`, pad: 3, minSpan: 10, spans, atLeast: lo, since, sinceLabel: h.since_label, foot: humFoot })}
  ${e.temp ? this._hxChart({ key: 't', title: 'Temperature', icon: 'mdi:thermometer', color: '#fb923c', unit: tu, dg: 1, pts: d ? d.temp : [], now: tv, band: [tlo, thi], fitBand: false, bandLabel: 'comfort range', pad: 1, minSpan: 4, since, sinceLabel: h.since_label })
    : ''}
  ${this._err ? `<div class="hxmsg err">${this._esc(this._err)}</div>` : ''}
</div>`;
  }

  _css() {
    return `<style>
:host { display:block; }
* { box-sizing:border-box; }
button, .btn { font:inherit; color:inherit; background:none; border:none; padding:0; cursor:pointer; -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
button:disabled { cursor:default; opacity:.5; }
ha-icon { --mdc-icon-size:18px; display:inline-flex; flex:none; }
.card { container-type:inline-size; position:relative; display:flex; flex-direction:column; gap:16px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.07); border-radius:28px; padding:22px; color:#f3f4f6; font-family:var(--ha-font-family-body, Roboto, sans-serif); }
.lbl { font-size:12px; letter-spacing:.14em; font-weight:700; color:#8b919c; text-transform:uppercase; }
.none { font-size:14px; color:#6b7280; }
/* ---- top: agenda + grow lights ---- */
.ag { display:grid; grid-template-columns:minmax(260px,380px) minmax(0,1fr); gap:12px; min-width:0; }
.agt { width:100%; display:flex; flex-direction:column; align-items:flex-start; gap:12px; padding:14px 16px; border-radius:20px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06); min-width:0; }
.agt.hot { background:linear-gradient(145deg, rgba(245,184,61,0.14), rgba(245,184,61,0.03)); border-color:rgba(245,184,61,0.38); }
.agh { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.agn { font-size:36px; font-weight:800; line-height:1; font-variant-numeric:tabular-nums; color:#f3f4f6; }
.agt.hot .agn, .agt.hot .agx b { color:#f5b83d; }
.agx { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1; }
.agx b { font-size:19px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.season { margin-top:auto; display:inline-flex; align-items:center; gap:5px; padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:600; color:var(--sn); background:color-mix(in srgb, var(--sn) 10%, transparent); border:1px solid color-mix(in srgb, var(--sn) 24%, transparent); white-space:nowrap; }
.season ha-icon { --mdc-icon-size:16px; }
.agl { display:flex; flex-wrap:wrap; gap:8px; }
.agd { display:flex; gap:10px; min-width:0; align-items:stretch; overflow-x:auto; scrollbar-width:none; overscroll-behavior-x:contain; -webkit-overflow-scrolling:touch; }
.agd::-webkit-scrollbar { display:none; }
.day { flex:1 1 0; min-width:160px; max-width:280px; display:flex; flex-direction:column; gap:7px; padding:12px 12px; border-radius:18px; background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.045); }
.day.quiet { max-width:none; background:none; border-style:dashed; }
.dl { font-size:12px; letter-spacing:.1em; font-weight:700; color:#8b919c; text-transform:uppercase; white-space:nowrap; }
.ev { display:flex; align-items:center; gap:8px; min-width:0; padding:8px 10px 8px 9px; border-radius:12px; text-align:left; background:rgba(255,255,255,0.045); border:1px solid rgba(255,255,255,0.05); transition:background .15s; }
.ev:hover { background:rgba(255,255,255,0.08); }
.ev ha-icon { --mdc-icon-size:17px; color:var(--pc); }
.ev.k-soil ha-icon, .ev.k-water ha-icon { color:#7dd3fc; }
.ev > span { display:flex; flex-direction:column; min-width:0; line-height:1.2; }
.ev b { font-size:14px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ev i { font-style:normal; font-size:12px; color:#9aa0aa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.agl .ev { padding:8px 12px 8px 10px; }
.ev.due { background:color-mix(in srgb, var(--sc) 13%, transparent); border-color:color-mix(in srgb, var(--sc) 40%, transparent); }
.ev.due i { color:var(--sc); font-weight:600; }
.ev.due ha-icon { color:var(--sc); }
/* ---- grow lights panel ---- */
.gl { display:grid; grid-template-columns:minmax(240px,1fr) minmax(0,1.6fr) minmax(250px,1fr); gap:14px 18px; align-items:start; padding:18px 20px 20px; border-radius:24px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06); scroll-margin:90px; min-width:0; transition:background .3s, border-color .3s; }
.gl.lit { background:linear-gradient(180deg, rgba(253,230,138,0.08), rgba(255,255,255,0.03)); border-color:rgba(253,230,138,0.28); }
.ghd, .gbw { display:flex; flex-direction:column; gap:10px; min-width:0; }
.glh { display:flex; align-items:center; gap:8px; }
.glh .lbl { flex:1; }
.gw { font-size:14px; font-weight:700; color:#fde68a; font-variant-numeric:tabular-nums; }
.sch { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:600; color:#cbd5e1; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.07); white-space:nowrap; }
.sch ha-icon { --mdc-icon-size:15px; color:#8b919c; }
.sch.paused, .sch.paused ha-icon { color:#f59e0b; }
.sch.armed { border-color:rgba(245,184,61,0.55); background:rgba(245,184,61,0.12); color:#fde68a; }
.gls { display:flex; flex-direction:column; gap:1px; }
.gls b { font-size:22px; font-weight:700; }
.gl.lit .gls b { color:#fde68a; }
.gls i { font-style:normal; font-size:14px; color:#9aa0aa; }
.gtr { position:relative; height:10px; border-radius:5px; background:rgba(255,255,255,.07); margin-top:2px; }
.gtr .win { position:absolute; top:0; bottom:0; border-radius:5px; background:rgba(253,230,138,.28); }
.gl.lit .gtr .win { background:linear-gradient(90deg,#fde68a,#f5b83d); }
.gtr .now { position:absolute; top:-4px; width:3px; height:18px; border-radius:1px; background:#f3f4f6; box-shadow:0 0 6px rgba(255,255,255,.7); }
.glb { position:relative; height:14px; margin-top:0; font-size:11.5px; color:#6b7280; }
.glb span { position:absolute; transform:translateX(-50%); white-space:nowrap; }
.gtl { display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; }
.gt { position:relative; display:flex; flex-direction:column; gap:6px; padding:12px 12px 12px; border-radius:18px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.06); min-width:0; transition:background .25s, border-color .25s; }
.gt.on { background:linear-gradient(145deg, rgba(253,230,138,0.12), rgba(253,230,138,0.03)); border-color:rgba(253,230,138,0.3); }
.gt.warn { border-color:rgba(245,184,61,0.55); }
.gtb { display:flex; align-items:center; gap:12px; width:100%; text-align:left; }
.gtb:active:not(:disabled) .gi { transform:scale(.92); }
.gi { width:40px; height:40px; flex:none; border-radius:13px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); color:#6b7280; transition:all .25s; }
.gi ha-icon { --mdc-icon-size:21px; }
.gt.on .gi { background:rgba(253,230,138,0.2); color:#fde68a; box-shadow:0 0 16px -3px rgba(253,230,138,.65); }
.gt.un .gi { color:#f59e0b; }
.gt.busy .gi { color:#c4b5fd; background:rgba(167,139,250,0.14); animation:bz 1.4s ease-in-out infinite; }
.gtx { display:flex; flex-direction:column; min-width:0; line-height:1.2; }
.gtx b { font-size:15px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.gtx em { font-style:normal; font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:#8b919c; }
.gt.on .gtx em { color:#fde68a; } .gt.un .gtx em { color:#f59e0b; } .gt.busy .gtx em { color:#c4b5fd; }
.gft { display:flex; align-items:center; gap:4px; min-width:0; margin-right:-4px; }
.gft .gsub { flex:1; min-width:0; }
.ginfo { flex:none; width:32px; height:30px; border-radius:8px; display:flex; align-items:center; justify-content:center; color:#6b7280; }
.ginfo:hover { color:#e5e7eb; background:rgba(255,255,255,0.06); }
.ginfo ha-icon { --mdc-icon-size:17px; }
.gsub { font-size:12.5px; line-height:1.3; color:#9aa0aa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.gsub.wn { color:#f5b83d; font-weight:600; white-space:normal; }
.gsub.bz { color:#c4b5fd; font-weight:600; }
.gfix { align-self:flex-start; padding:8px 14px; border-radius:12px; font-size:13px; font-weight:700; color:#140f24; background:#f5b83d; }
.gbr { border-radius:16px; background:rgba(0,0,0,0.16); border:1px solid rgba(255,255,255,0.05); }
.gbs { display:flex; align-items:center; gap:9px; width:100%; padding:12px 14px; font-size:13.5px; color:#9aa0aa; text-align:left; }
.gbs ha-icon { --mdc-icon-size:17px; color:#8b919c; }
.gbs span { flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.gbs b { font-weight:700; color:#e5e7eb; white-space:nowrap; font-variant-numeric:tabular-nums; }
.gbs .chev { transition:transform .25s; } .gbr.open .gbs .chev { transform:rotate(180deg); }
.gsl { display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:10px; padding:0 12px 14px; }
.lv { display:flex; flex-direction:column; gap:6px; padding:11px 13px 10px; border-radius:14px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.05); min-width:0; }
.lv.chg { border-color:rgba(253,230,138,0.45); }
.lvh { display:flex; justify-content:space-between; align-items:baseline; gap:8px; font-size:13px; }
.lvh b { font-weight:700; } .lvh span { color:#9aa0aa; font-variant-numeric:tabular-nums; white-space:nowrap; }
.lvh em { font-style:normal; font-weight:700; color:#f3f4f6; } .lv.chg .lvh em { color:#fde68a; }
.lv input[type=range] { width:100%; margin:4px 0 0; accent-color:#fde68a; height:24px; cursor:pointer; touch-action:pan-y; }
.lv input[type=range]:disabled { opacity:.45; cursor:default; }
.tk { display:flex; justify-content:space-between; font-size:10.5px; color:#6b7280; font-variant-numeric:tabular-nums; padding:0 2px; }
.lv > i { font-style:normal; font-size:11.5px; color:#9aa0aa; }
.ap { grid-column:1 / -1; display:flex; justify-content:flex-end; gap:8px; }
.ap button { padding:10px 16px; border-radius:12px; font-size:13.5px; font-weight:700; }
.ap .cx { background:rgba(255,255,255,0.06); color:#c9cdd4; }
.ap .go { background:#fde68a; color:#140f24; }
.gms { display:flex; align-items:center; gap:9px; padding:11px 13px; border-radius:16px; font-size:14px; color:#9aa0aa; background:rgba(255,255,255,0.035); }
.gms.on, .gms.on b { color:#fde68a; }
/* ---- plant chips + carousel ---- */
.rh { display:flex; align-items:center; gap:8px; min-width:0; }
.pn { position:relative; flex:1; min-width:0; display:flex; align-items:center; gap:6px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; overscroll-behavior-x:contain; padding:2px 0; }
.pn::-webkit-scrollbar { display:none; }
.ng { display:inline-flex; align-items:center; gap:5px; flex:none; margin:0 2px 0 10px; font-size:11px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:#6b7280; white-space:nowrap; }
.ng:first-child { margin-left:0; }
.ng ha-icon { --mdc-icon-size:15px; }
.nc { position:relative; flex:none; display:inline-flex; align-items:center; gap:7px; padding:8px 13px 8px 11px; border-radius:12px; font-size:13px; font-weight:600; color:#aab1bc; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.05); white-space:nowrap; transition:background .2s, color .2s, border-color .2s; }
.nc .d { width:8px; height:8px; border-radius:50%; background:var(--pc); opacity:.75; }
.nc.vis { color:#f3f4f6; background:color-mix(in srgb, var(--pc) 13%, rgba(255,255,255,0.04)); border-color:color-mix(in srgb, var(--pc) 38%, transparent); }
.nc.vis .d { opacity:1; box-shadow:0 0 6px var(--pc); }
.nc .due { position:absolute; top:-2px; right:-2px; width:8px; height:8px; border-radius:50%; background:#f5b83d; box-shadow:0 0 0 2px #15181e; }
.arr { display:flex; gap:4px; flex:none; }
.arr button { width:38px; height:38px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.06); color:#cbd5e1; }
.arr button:hover:not(:disabled) { background:rgba(255,255,255,0.1); }
.arr button:disabled { opacity:.3; }
.arr ha-icon { --mdc-icon-size:22px; }
@media (hover:none) { .arr { display:none; } }
.rail { position:relative; display:grid; grid-auto-flow:column; grid-auto-columns:calc((100% - 32px) / 3); gap:16px; align-items:start; overflow-x:auto; overflow-y:hidden; scroll-snap-type:x mandatory; scroll-padding-left:0; overscroll-behavior-x:contain; -webkit-overflow-scrolling:touch; padding-bottom:8px; scrollbar-width:thin; scrollbar-color:rgba(255,255,255,0.14) transparent; }
.rail::-webkit-scrollbar { height:6px; } .rail::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.14); border-radius:3px; } .rail::-webkit-scrollbar-track { background:transparent; }
/* ---- plant tile ---- */
.tile { position:relative; display:flex; flex-direction:column; min-width:0; scroll-snap-align:start; border-radius:24px; overflow:hidden; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); transition:border-color .3s, box-shadow .3s; }
.tile.s-overdue { border-color:rgba(248,113,113,0.35); }
.tile.s-due, .tile.s-unlogged { border-color:rgba(245,184,61,0.32); }
.tile.ping { animation:ping 1.4s ease; }
.art { position:relative; height:250px; background:radial-gradient(120% 80% at 50% 105%, color-mix(in srgb, var(--pc) 16%, transparent), transparent 60%), linear-gradient(180deg, #171c27, #0f131a); }
.art.lit.on { background:radial-gradient(90% 75% at 50% 0%, rgba(253,230,138,.20), transparent 62%), radial-gradient(120% 80% at 50% 105%, color-mix(in srgb, var(--pc) 16%, transparent), transparent 60%), linear-gradient(180deg, #1c1d22, #0f131a); }
.art::after { content:''; position:absolute; left:0; right:0; bottom:0; height:1px; background:rgba(255,255,255,0.06); }
.art svg { position:absolute; inset:14px 0 0; width:100%; height:calc(100% - 14px); }
.art .fallback { position:absolute; inset:0; margin:auto; --mdc-icon-size:72px; color:var(--pc); width:72px; height:72px; }
.sway { transform-box:fill-box; transform-origin:50% 100%; animation:sway 8s ease-in-out infinite; animation-delay:calc(var(--d) * -1); }
.beam { animation:beam 4.5s ease-in-out infinite; }
.tile.just .art::before { content:''; position:absolute; inset:0; z-index:1; background:radial-gradient(60% 50% at 50% 70%, rgba(74,222,128,.42), transparent 70%); animation:fed 1.5s ease-out forwards; pointer-events:none; }
.pill { position:absolute; top:12px; z-index:2; display:inline-flex; align-items:center; gap:6px; max-width:calc(50% - 14px); padding:6px 11px; border-radius:999px; font-size:12.5px; font-weight:700; background:rgba(10,12,16,.62); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); border:1px solid rgba(255,255,255,.08); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.pill.st { left:12px; color:var(--sc); }
.pill .dot { width:8px; height:8px; flex:none; border-radius:50%; background:var(--sc); box-shadow:0 0 8px var(--sc); }
.tile.s-ok .pill .dot, .tile.s-paused .pill .dot, .tile.s-settle .pill .dot { box-shadow:none; }
.pill.where { right:12px; color:#cbd5e1; font-weight:600; }
.pill.where ha-icon { --mdc-icon-size:15px; color:#9aa0aa; }
.art.lit.on .pill.where { color:#fde68a; border-color:rgba(253,230,138,.35); } .art.lit.on .pill.where ha-icon { color:#f5b83d; }
.body { display:flex; flex-direction:column; gap:14px; padding:16px 16px 14px; }
.head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.nm { min-width:0; display:flex; flex-direction:column; gap:3px; }
h3 { margin:0; font-size:20px; font-weight:700; letter-spacing:-.01em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.sp { font-size:13px; color:#9aa0aa; font-style:italic; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ring { position:relative; flex:none; width:62px; height:62px; }
.ring svg { width:100%; height:100%; }
.rt { fill:none; stroke:rgba(255,255,255,0.08); stroke-width:5; }
.rf { fill:none; stroke:var(--sc); stroke-width:5; stroke-linecap:round; transition:stroke-dasharray .4s; }
.rc { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1; }
.rc b { font-size:17px; font-weight:800; font-variant-numeric:tabular-nums; color:#f3f4f6; }
.rc b ha-icon { --mdc-icon-size:20px; color:#94a3b8; }
.rc i { font-style:normal; font-size:9.5px; letter-spacing:.08em; text-transform:uppercase; color:#8b919c; margin-top:3px; }
.facts { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; margin:0; }
.facts > div { padding:9px 11px; border-radius:13px; background:rgba(255,255,255,0.035); min-width:0; }
.facts > .dose { grid-column:1 / -1; display:flex; align-items:baseline; gap:8px; }
.facts dt { font-size:10.5px; letter-spacing:.12em; text-transform:uppercase; font-weight:700; color:#8b919c; white-space:nowrap; }
.facts dd { margin:3px 0 0; font-size:14px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.facts > .dose dd { margin:0; }
.facts dd i { font-style:normal; font-weight:500; color:#9aa0aa; }
/* ---- countdown rings (water + feed) under the drawing ---- */
.rings { display:flex; gap:10px; flex:none; }
.rg { display:flex; flex-direction:column; align-items:center; gap:4px; }
.rgl { display:inline-flex; align-items:center; gap:4px; font-size:10px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.rgl ha-icon { --mdc-icon-size:12px; }
.rg.k-water .rgl ha-icon { color:#38bdf8; } .rg.k-feed .rgl ha-icon { color:#4ade80; }
/* ---- trackers: Watering / Fresh water / Feeding, one layout ---- */
.trk { --tc:#4ade80; display:flex; flex-direction:column; gap:10px; padding:12px; border-radius:16px; background:color-mix(in srgb, var(--tc) 6%, rgba(255,255,255,0.02)); border:1px solid color-mix(in srgb, var(--tc) 18%, transparent); transition:background .25s, border-color .25s; }
.trk.k-water { --tc:#38bdf8; }
.trk.s-due, .trk.s-overdue, .trk.s-unlogged { background:color-mix(in srgb, var(--sc) 10%, transparent); border-color:color-mix(in srgb, var(--sc) 45%, transparent); }
.th { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:10px; }
.ti { width:34px; height:34px; border-radius:11px; display:flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--tc) 16%, transparent); color:var(--tc); }
.trk.s-due .ti, .trk.s-overdue .ti { background:color-mix(in srgb, var(--sc) 18%, transparent); color:var(--sc); }
.tt { min-width:0; display:flex; flex-direction:column; gap:3px; }
.tt b { font-size:14px; font-weight:600; color:#e5e7eb; line-height:1.3; }
.tt em { font-style:normal; color:var(--tc); }
.trk.s-due em, .trk.s-overdue em, .trk.s-unlogged em, .trk.s-paused em, .trk.s-settle em, .trk.s-checked em, .trk.s-missing em { color:var(--sc); }
.tt i { font-style:normal; font-size:12px; line-height:1.35; color:#9aa0aa; }
.tb { display:flex; flex-direction:column; align-items:flex-end; gap:2px; white-space:nowrap; font-variant-numeric:tabular-nums; }
.tb b { font-size:14px; font-weight:700; color:var(--tc); }
.tb.lrn b { color:#cbd5e1; }
.tb i { font-style:normal; font-size:10px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.ta { display:flex; gap:8px; }
.ta .btn { height:42px; }
.ta .tgo { flex:1; min-width:0; }
.ta .moist { padding:0 12px; }
.trk.pop { cursor:pointer; -webkit-tap-highlight-color:transparent; }
.trk.pop .th { grid-template-columns:auto minmax(0,1fr) auto auto; }
.trk.pop:hover { background:color-mix(in srgb, var(--tc) 10%, rgba(255,255,255,0.03)); border-color:color-mix(in srgb, var(--tc) 32%, transparent); }
.trk.pop.s-due:hover, .trk.pop.s-overdue:hover, .trk.pop.s-unlogged:hover { background:color-mix(in srgb, var(--sc) 15%, transparent); }
.trk.pop:focus-visible { outline:2px solid var(--tc); outline-offset:2px; }
.trk.pop:active:not(:has(button:active, label:active)) { transform:scale(.99); }
.tpx { display:flex; align-items:center; margin-right:-4px; color:#6b7280; transition:color .2s, transform .2s; }
.tpx ha-icon { --mdc-icon-size:18px; }
.trk.pop:hover .tpx { color:var(--tc); transform:translateX(2px); }
.trk.k-water .btn.go { background:linear-gradient(145deg,#38bdf8,#0284c7); color:#03182a; box-shadow:0 6px 20px -8px rgba(56,189,248,.7); }
/* ---- light (only when something's wrong) + humidifier rows ---- */
.glr, .hum { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:10px; width:100%; padding:10px 12px; border-radius:15px; text-align:left; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.06); transition:background .25s, border-color .25s; }
.gli, .hui { width:32px; height:32px; border-radius:10px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); color:#6b7280; transition:all .25s; }
.glt, .hut { min-width:0; display:flex; flex-direction:column; gap:3px; }
.glt b, .hut b { font-size:13.5px; font-weight:600; color:#e5e7eb; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.glt em, .hut em { font-style:normal; color:#9aa0aa; }
.glt i, .hut i { font-style:normal; font-size:12px; line-height:1.35; color:#9aa0aa; }
.glw { display:flex; flex-direction:column; align-items:flex-end; gap:2px; font-variant-numeric:tabular-nums; white-space:nowrap; }
.glw b { font-size:13px; font-weight:700; color:#fde68a; }
.glw i { font-style:normal; font-size:11px; color:#9aa0aa; }
.glr.on { background:linear-gradient(145deg, rgba(253,230,138,0.10), rgba(253,230,138,0.025)); border-color:rgba(253,230,138,0.28); }
.glr.on .gli { background:rgba(253,230,138,0.18); color:#fde68a; }
.glr.on em { color:#fde68a; }
.glr.un em, .glr.un .gli { color:#f59e0b; }
.glr.warn { border-color:rgba(245,184,61,0.5); } .glr.warn i { color:#f5b83d; }
.hum { background:rgba(56,189,248,0.04); border-color:rgba(56,189,248,0.12); }
.hum.h-run { background:rgba(56,189,248,0.08); border-color:rgba(56,189,248,0.26); }
.hum.h-run .hui { background:rgba(56,189,248,0.18); color:#7dd3fc; } .hum.h-run em { color:#7dd3fc; }
.hum.h-dry, .hum.h-un { border-color:rgba(245,184,61,0.45); } .hum.h-dry em, .hum.h-dry i, .hum.h-dry .hui, .hum.h-un em { color:#f5b83d; }
.hum .hux { width:30px; height:30px; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#7dd3fc; background:rgba(56,189,248,0.10); }
.hum .hux ha-icon { --mdc-icon-size:17px; }
.hum:hover { background:rgba(56,189,248,0.10); }
.water { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:10px; padding:10px 10px 10px 12px; border-radius:15px; background:rgba(56,189,248,0.07); border:1px solid rgba(56,189,248,0.18); }
.water.s-overdue, .water.s-due { background:rgba(56,189,248,0.14); border-color:rgba(56,189,248,0.45); }
.wi { width:32px; height:32px; border-radius:10px; display:flex; align-items:center; justify-content:center; background:rgba(56,189,248,0.16); color:#38bdf8; }
.wt { min-width:0; display:flex; flex-direction:column; gap:3px; }
.wt b { font-size:13.5px; font-weight:600; color:#e0f2fe; } .wt em { font-style:normal; color:var(--sc); }
.water.s-ok .wt em, .water.s-soon .wt em { color:#7dd3fc; }
.wt i { font-style:normal; font-size:12px; color:#9aa0aa; }
.wbar { position:relative; display:block; height:3px; border-radius:2px; background:rgba(255,255,255,0.08); overflow:hidden; }
.wbar span { display:block; height:100%; background:#38bdf8; }
/* ---- watering log (soil plants) ---- */
.wat { display:flex; flex-direction:column; gap:10px; padding:11px 12px 12px; border-radius:15px; background:rgba(56,189,248,0.05); border:1px solid rgba(56,189,248,0.15); transition:background .25s, border-color .25s; }
.wat.s-due { background:rgba(56,189,248,0.11); border-color:rgba(56,189,248,0.42); }
.wat.s-overdue { background:rgba(248,113,113,0.08); border-color:rgba(248,113,113,0.45); }
.wat.lrn.s-due { background:rgba(245,184,61,0.07); border-color:rgba(245,184,61,0.32); }
.wat.s-ok .wt em, .wat.s-checked .wt em { color:#7dd3fc; }
.wat.s-unlogged .wt em { color:#e5e7eb; }
.wat.s-overdue .wi { background:rgba(248,113,113,0.16); color:#f87171; }
.wh { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:10px; }
.wat .wt b { line-height:1.3; }
.wat .wt i { line-height:1.3; }
.wat .wbar { margin-top:2px; }
.wat .wbar i { position:absolute; top:0; bottom:0; width:2px; margin-left:-1px; background:#f5b83d; }
.wtyp { display:flex; flex-direction:column; align-items:flex-end; gap:2px; white-space:nowrap; font-variant-numeric:tabular-nums; }
.wtyp b { font-size:14px; font-weight:700; color:#7dd3fc; }
.wtyp i { font-style:normal; font-size:10px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.wtyp.lrn b { color:#cbd5e1; }
.wgaps { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
.wgl { font-size:10px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:#8b919c; margin-right:3px; }
.wg { min-width:24px; padding:2px 6px; border-radius:7px; text-align:center; font-size:12px; font-weight:700; font-variant-numeric:tabular-nums; background:rgba(255,255,255,0.05); color:#6b7280; }
.wg.in { background:rgba(56,189,248,0.14); color:#bae6fd; }
.wacts { display:flex; gap:8px; }
.wacts .wgo { flex:1; min-width:0; }
.wacts .pick { width:40px; flex:none; }
.acts { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:8px; }
.btn { position:relative; height:46px; border-radius:14px; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:0 14px; background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.08); color:#e5e7eb; font-size:14px; font-weight:700; white-space:nowrap; transition:background .15s, transform .1s; }
.btn:hover:not(:disabled) { background:rgba(255,255,255,0.11); }
.btn:active:not(:disabled) { transform:scale(.97); }
.btn.go { background:linear-gradient(145deg,#4ade80,#16a34a); border-color:transparent; color:#04210e; box-shadow:0 6px 20px -8px rgba(74,222,128,.7); }
.btn.sec { font-weight:600; color:#cbd5e1; padding:0 13px; }
.btn.wbtn { height:38px; font-size:13px; padding:0 12px; border-radius:14px; }
.btn.wbtn.go { background:linear-gradient(145deg,#38bdf8,#0284c7); color:#03182a; box-shadow:0 6px 20px -8px rgba(56,189,248,.7); }
.pick { width:46px; padding:0; }
.btn.wbtn.pick { padding:0; }
.pick input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; color-scheme:dark; }
.pick input::-webkit-calendar-picker-indicator { position:absolute; inset:0; width:100%; height:100%; cursor:pointer; }
.foot { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; }
.seg { display:inline-flex; gap:3px; padding:3px; border-radius:13px; background:rgba(0,0,0,0.25); border:1px solid rgba(255,255,255,0.06); }
.seg button { display:inline-flex; align-items:center; gap:5px; padding:6px 10px; border-radius:10px; font-size:12.5px; font-weight:600; color:#9aa0aa; }
.seg button ha-icon { --mdc-icon-size:14px; }
.seg button.on { background:rgba(255,255,255,0.10); color:#f3f4f6; }
.seg button.on.lit { background:rgba(245,184,61,0.18); color:#fde68a; }
.more { display:inline-flex; align-items:center; gap:6px; padding:7px 10px; border-radius:11px; font-size:13px; font-weight:600; color:#9aa0aa; }
.more:hover { background:rgba(255,255,255,0.05); color:#e5e7eb; }
.more ha-icon { --mdc-icon-size:16px; }
/* ---- care guide (popup) ---- */
.guide { display:flex; flex-direction:column; gap:10px; }
.chips { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; }
.gc { display:flex; flex-direction:column; align-items:flex-start; gap:3px; min-width:0; padding:10px 10px 9px 11px; border-radius:14px; text-align:left; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); box-shadow:0 1px 0 rgba(255,255,255,0.04) inset, 0 2px 6px -3px rgba(0,0,0,.5); transition:background .15s, border-color .15s, transform .1s; }
.gc:hover { background:rgba(255,255,255,0.08); }
.gc:active { transform:scale(.97); }
.gc.on { background:color-mix(in srgb, var(--gk) 14%, transparent); border-color:color-mix(in srgb, var(--gk) 50%, transparent); }
.gh { display:flex; flex-direction:column; align-items:flex-start; gap:7px; width:100%; margin-bottom:1px; }
.gh > .mt, .gh > .lb, .gh > .td { order:-1; }
.gh i { max-width:100%; font-style:normal; font-size:9.5px; letter-spacing:.08em; text-transform:uppercase; font-weight:700; color:#8b919c; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.gc.on .gh i { color:var(--gk); }
.gc b { font-size:14px; font-weight:700; line-height:1.2; color:#f3f4f6; }
.gc small { font-size:11.5px; line-height:1.3; color:#9aa0aa; }
.mt { position:relative; flex:none; width:13px; height:20px; border-radius:2px 2px 5px 5px; overflow:hidden; background:linear-gradient(180deg, #4a3423, #2b1d14); box-shadow:inset 0 0 0 1px rgba(255,255,255,.14); }
.mt > span { position:absolute; left:0; right:0; top:0; background:linear-gradient(180deg, #e2b07a, #c08a52); }
.mt.wet { display:flex; align-items:center; justify-content:center; background:linear-gradient(180deg, #7dd3fc, #0284c7); }
.mt.wet ha-icon { --mdc-icon-size:11px; color:#e0f2fe; }
.lb { display:inline-flex; align-items:flex-end; gap:2px; height:15px; flex:none; }
.lb > span { width:4px; border-radius:1px; background:rgba(255,255,255,.14); }
.lb > span.f { background:#fde68a; box-shadow:0 0 5px rgba(253,230,138,.5); }
.td { display:inline-flex; gap:3px; flex:none; }
.td > span { width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,.14); }
.td > span.f { background:var(--gk); }
.gx { display:flex; align-items:flex-start; gap:10px; padding:11px 12px; border-radius:13px; background:color-mix(in srgb, var(--gk, #9aa0aa) 7%, rgba(255,255,255,0.03)); border:1px solid color-mix(in srgb, var(--gk, #9aa0aa) 22%, transparent); font-size:12.5px; line-height:1.5; color:#cbd5e1; }
.gx ha-icon { --mdc-icon-size:17px; color:var(--gk); margin-top:1px; }
.gx b { color:#f3f4f6; font-weight:600; }
.gx i { color:#9aa0aa; }
.gx.hint { padding:8px 12px; background:none; border:1px dashed rgba(255,255,255,0.10); color:#8b919c; }
.gx.hint ha-icon { color:#8b919c; }
.steps { list-style:none; margin:2px 0 0; padding:0; display:flex; flex-direction:column; }
.steps li { display:grid; grid-template-columns:28px minmax(0,1fr); gap:10px; padding:10px 0; border-top:1px solid rgba(255,255,255,0.05); }
.steps li:first-child { border-top:none; }
.si { width:28px; height:28px; border-radius:9px; display:flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--pc) 15%, transparent); color:var(--pc); }
.si ha-icon { --mdc-icon-size:16px; }
.steps b { display:block; font-size:10.5px; letter-spacing:.12em; text-transform:uppercase; font-weight:700; color:#8b919c; margin:1px 0 3px; }
.steps p { margin:0; font-size:13px; line-height:1.5; color:#d1d5db; }
.sched { display:flex; gap:8px; padding:9px 11px; border-radius:12px; background:rgba(255,255,255,0.035); font-size:12px; line-height:1.45; color:#9aa0aa; }
.sched b { color:#e5e7eb; }
.sched ha-icon { --mdc-icon-size:15px; margin-top:1px; }
.care ul, .guide ul { margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:7px; }
.guide ul li { position:relative; padding-left:16px; font-size:13px; line-height:1.45; color:#cbd5e1; }
.guide ul li::before { content:''; position:absolute; left:3px; top:7px; width:6px; height:6px; border-radius:50%; background:var(--pc); opacity:.8; }
.gdi { background:color-mix(in srgb, var(--pc) 16%, transparent); color:var(--pc); }
.gdx { display:flex; flex-wrap:wrap; gap:4px 16px; }
/* ---- watering history popup ---- */
.wpi { background:rgba(56,189,248,0.16); color:#38bdf8; }
.wpk { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }
.wpk .hxk b { font-size:26px; }
.wpk .hxk b small { font-size:13px; margin-left:4px; }
.wpk .hxk i { white-space:normal; line-height:1.35; }
.wpc .hxch { min-height:0; align-items:center; }
.wpp { position:relative; height:150px; margin:18px 0 0; border-bottom:1px solid rgba(255,255,255,0.10); }
.wpband { position:absolute; left:0; right:0; background:rgba(74,222,128,0.08); border-top:1px dashed rgba(74,222,128,0.3); border-bottom:1px dashed rgba(74,222,128,0.3); pointer-events:none; }
.wpline { position:absolute; left:0; right:0; height:0; border-top:1px dashed rgba(255,255,255,0.35); pointer-events:none; }
.wpline span { position:absolute; right:0; bottom:2px; font-size:10.5px; font-weight:600; color:#9aa0aa; background:#191c22; padding:0 4px; border-radius:4px; }
.wpcols { position:absolute; inset:0; display:flex; align-items:stretch; gap:6px; padding:0 2px; }
.wpcol { position:relative; flex:1 1 0; min-width:0; max-width:56px; }
.wpcol .bar { position:absolute; left:12%; right:12%; bottom:0; border-radius:6px 6px 2px 2px; background:color-mix(in srgb, var(--bc) 40%, transparent); transition:height .3s; }
.wpcol.in .bar { background:var(--bc); box-shadow:0 0 14px -4px var(--bc); }
.wpcol.odd .bar { outline:2px dashed #f5b83d; outline-offset:2px; }
.wpcol.now .bar { background:repeating-linear-gradient(-45deg, color-mix(in srgb, var(--bc) 30%, transparent) 0 4px, transparent 4px 8px); border:1.5px dashed var(--bc); border-bottom:none; }
.wpcol b { position:absolute; left:0; right:0; margin-bottom:3px; text-align:center; font-size:11.5px; font-weight:700; font-variant-numeric:tabular-nums; color:#e5e7eb; }
.wpcol:not(.in):not(.now) b { color:#8b919c; }
.wpcol.now b { color:var(--bc); }
.wpx { display:flex; gap:6px; padding:0 2px; }
.wpx span { flex:1 1 0; min-width:0; max-width:56px; text-align:center; font-size:10.5px; color:#6b7280; white-space:nowrap; overflow:visible; }
.wpx span:last-child { color:#9aa0aa; font-weight:600; }
.hxpill.odd i { background:none; outline:2px dashed #f5b83d; outline-offset:-1px; border-radius:2px; }
.hxpill i.dim { background:rgba(56,189,248,0.4); }
.hxpill i.bd { background:rgba(74,222,128,0.25); border:1px dashed rgba(74,222,128,0.5); }
.wpsg { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; }
.wps { display:flex; flex-direction:column; gap:2px; padding:10px 12px; border-radius:14px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.05); min-width:0; }
.wps i { font-style:normal; font-size:10.5px; letter-spacing:.12em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.wps b { font-size:16px; font-weight:700; color:#f3f4f6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.wps small { font-size:11.5px; color:#9aa0aa; line-height:1.3; }
.wpli { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; }
.wpr { display:grid; grid-template-columns:52px 28px minmax(0,1fr) auto; align-items:center; gap:10px; padding:9px 2px; border-top:1px solid rgba(255,255,255,0.05); }
.wpli.del .wpr { grid-template-columns:52px 28px minmax(0,1fr) auto 34px; }
.wpr:first-child { border-top:none; }
.wpd { display:flex; flex-direction:column; line-height:1.2; }
.wpd b { font-size:11px; letter-spacing:.08em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.wpd i { font-style:normal; font-size:13.5px; font-weight:600; color:#e5e7eb; white-space:nowrap; }
.wpm { width:28px; height:28px; border-radius:9px; display:flex; align-items:center; justify-content:center; background:rgba(56,189,248,0.14); color:#38bdf8; }
.wpm ha-icon { --mdc-icon-size:16px; }
.wpr.chk .wpm { background:rgba(125,211,252,0.08); color:#7dd3fc; }
.wpt { display:flex; flex-direction:column; gap:2px; min-width:0; }
.wpt b { font-size:13.5px; font-weight:600; color:#e5e7eb; }
.wpr.chk .wpt b { color:#9aa0aa; font-weight:500; }
.wpt i { font-style:normal; font-size:12px; line-height:1.35; color:#9aa0aa; }
.wpr.odd .wpt i { color:#f5b83d; }
.wpg { padding:3px 8px; border-radius:8px; font-size:12px; font-weight:700; font-variant-numeric:tabular-nums; white-space:nowrap; background:color-mix(in srgb, var(--bc) 16%, transparent); color:color-mix(in srgb, var(--bc) 70%, #fff); }
.wpr.odd .wpg { outline:1.5px dashed #f5b83d; }
.wpdel { justify-self:end; min-width:30px; height:30px; padding:0 6px; border-radius:9px; display:flex; align-items:center; justify-content:center; color:#6b7280; font-size:12px; font-weight:700; white-space:nowrap; transition:background .15s, color .15s; }
.wpdel:hover { background:rgba(248,113,113,0.10); color:#f87171; }
.wpdel ha-icon { --mdc-icon-size:16px; }
.wpdel.arm { background:rgba(248,113,113,0.18); color:#fecaca; }
.wpli.del .wpr:has(.wpdel.arm) { grid-template-columns:52px 28px minmax(0,1fr) auto auto; }
.clear { display:block; font-size:12.5px; font-weight:600; color:#f87171; padding:4px 2px; }
.undo { position:sticky; bottom:12px; z-index:5; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 14px; border-radius:16px; background:rgba(16,40,26,.92); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); border:1px solid rgba(74,222,128,0.35); font-size:14px; color:#d1fae5; box-shadow:0 10px 30px -10px rgba(0,0,0,.6); }
.undo span { display:flex; align-items:center; gap:8px; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.undo ha-icon { color:#4ade80; }
.undo button { color:#4ade80; font-weight:700; padding:4px 6px; }
.err { padding:9px 12px; border-radius:12px; background:rgba(248,113,113,0.12); color:#fecaca; font-size:13px; }
.sk { height:420px; border-radius:20px; background:linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.08), rgba(255,255,255,0.04)); background-size:200% 100%; animation:sh 1.4s linear infinite; }
.spin { animation:rot 1s linear infinite; }
/* ---- sizes: how many tiles show at once, how the top section folds ---- */
@container (max-width: 1150px) { .rail { grid-auto-columns:calc((100% - 16px) / 2); } }
@container (max-width: 1100px) { .ag { grid-template-columns:minmax(0,1fr); } }
@container (max-width: 1000px) {
  .gl { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
  .gl .gtl { grid-column:1 / -1; grid-row:2; }
  .gl .gbw { grid-column:2; grid-row:1; }
}
@container (max-width: 900px) {
}
@container (max-width: 640px) {
  .card { padding:16px; border-radius:28px; gap:14px; }
  .gl { grid-template-columns:minmax(0,1fr); order:5; }
  .gl .gtl, .gl .gbw { grid-column:auto; grid-row:auto; }
  .rail { grid-auto-columns:92%; gap:12px; }
  .art { height:220px; }
  .day { flex:none; width:160px; }
  .body { padding:14px 12px 12px; gap:12px; }
  .ring { width:54px; height:54px; }
  .rings { gap:8px; }
  .trk { padding:10px; gap:9px; }
  .th { gap:8px; }
  .ti { width:30px; height:30px; }
  .tt b { font-size:13.5px; }
  .ta { gap:6px; }
  .ta .btn { height:40px; font-size:13px; }
  .ta .btn.sec { padding:0 10px; }
  .ta .pick { width:40px; }
  .ta .tgo { padding:0 8px; gap:5px; }
  .day.quiet { width:auto; flex:1; }
  .agn { font-size:32px; }
  .chips { gap:6px; }
}
@container (max-width: 380px) { .rail { grid-auto-columns:94%; } }
/* ---- humidifier popup (a <dialog> beside the card, so it sits above the whole dashboard). The HA iOS app draws edge
 * to edge, so the popup is laid out inside the safe area: 12px below the status bar, 12px above the home indicator. */
dialog.hx { --hx-t:calc(env(safe-area-inset-top, 0px) + 12px); --hx-b:calc(env(safe-area-inset-bottom, 0px) + 12px); inset:var(--hx-t) 0 var(--hx-b); padding:0; margin:auto; border:none; background:transparent; color:#f3f4f6; width:min(720px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px))); max-width:none; max-height:calc(100dvh - var(--hx-t) - var(--hx-b)); overflow:visible; font-family:var(--ha-font-family-body, Roboto, sans-serif); }
dialog.hx::backdrop { background:rgba(4,6,10,.62); -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px); }
dialog.hx[open] { animation:hxin .22s cubic-bezier(.2,.8,.2,1); }
.hxw { display:flex; flex-direction:column; gap:14px; max-height:calc(100dvh - var(--hx-t) - var(--hx-b)); overflow-y:auto; overscroll-behavior:contain; padding:18px; border-radius:26px; background:#14171d; border:1px solid rgba(255,255,255,0.08); box-shadow:0 30px 80px -20px rgba(0,0,0,.8); }
.hxh { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:12px; }
.hxi { width:44px; height:44px; border-radius:14px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); color:#9aa0aa; }
.hxi ha-icon { --mdc-icon-size:24px; }
.hxi.on { background:rgba(56,189,248,0.18); color:#7dd3fc; box-shadow:0 0 22px -4px rgba(56,189,248,.6); }
.hxi.warn { background:rgba(245,184,61,0.16); color:#f5b83d; }
.hxt { display:flex; flex-direction:column; gap:3px; min-width:0; }
.hxt b { font-size:19px; font-weight:700; letter-spacing:-.01em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hxt i { font-style:normal; font-size:13px; color:#9aa0aa; }
.hxclose { width:40px; height:40px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); color:#cbd5e1; }
.hxclose:hover { background:rgba(255,255,255,0.11); }
.hxnow { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px; }
.hxk { display:flex; flex-direction:column; gap:4px; padding:12px 14px; border-radius:16px; background:color-mix(in srgb, var(--k) 8%, rgba(255,255,255,0.03)); border:1px solid color-mix(in srgb, var(--k) 24%, transparent); min-width:0; }
.hxk > span { display:flex; align-items:center; gap:6px; font-size:11px; letter-spacing:.12em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.hxk > span ha-icon { --mdc-icon-size:15px; color:var(--k); }
.hxk b { font-size:30px; font-weight:700; letter-spacing:-.02em; line-height:1.05; font-variant-numeric:tabular-nums; }
.hxk b small { font-size:16px; font-weight:600; color:#9aa0aa; margin-left:2px; }
.hxk i { font-style:normal; font-size:12.5px; color:#9aa0aa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hxk i em { font-style:normal; font-weight:700; color:var(--k); }
.hxrep { display:flex; align-items:center; gap:6px; margin-top:3px; font-size:11.5px; color:#8b919c; }
.hxrep .d { width:6px; height:6px; border-radius:50%; background:#4ade80; flex:none; }
.hxrep.stale { color:#f5b83d; } .hxrep.stale .d { background:#f5b83d; }
.hxctl { display:grid; grid-template-columns:minmax(0,1.4fr) minmax(0,1fr); gap:10px; }
.hxsw, .hxau { display:flex; align-items:center; gap:12px; min-height:64px; padding:10px 14px; border-radius:18px; text-align:left; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); transition:background .2s, border-color .2s, transform .1s; }
.hxsw:active:not(:disabled), .hxau:active:not(:disabled) { transform:scale(.98); }
.hxpw { width:42px; height:42px; flex:none; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.08); color:#cbd5e1; transition:all .2s; }
.hxpw ha-icon { --mdc-icon-size:22px; }
.hxsl { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1; }
.hxsl b { font-size:16px; font-weight:700; }
.hxsl i { font-style:normal; font-size:12px; color:#9aa0aa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hxsw.on { background:linear-gradient(145deg, rgba(56,189,248,0.20), rgba(56,189,248,0.06)); border-color:rgba(56,189,248,0.45); }
.hxsw.on .hxpw { background:linear-gradient(145deg,#38bdf8,#0284c7); color:#03182a; box-shadow:0 6px 20px -6px rgba(56,189,248,.8); }
.hxsw.on b { color:#e0f2fe; }
.tg { position:relative; flex:none; width:46px; height:28px; border-radius:999px; background:rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; transition:background .2s; }
.tg > span { position:absolute; left:3px; top:3px; width:22px; height:22px; border-radius:50%; background:#cbd5e1; transition:transform .2s, background .2s; }
.tg ha-icon { --mdc-icon-size:18px; color:#e5e7eb; }
.hxau.on .tg { background:#4ade80; } .hxau.on .tg > span { transform:translateX(18px); background:#04210e; }
.hxau.on b { color:#bbf7d0; }
.hxau:not(.on) { border-color:rgba(245,184,61,0.35); } .hxau:not(.on) i { color:#f5b83d; }
.hxnote { display:flex; gap:9px; margin:-2px 0 0; padding:10px 12px; border-radius:13px; background:rgba(255,255,255,0.035); font-size:12.5px; line-height:1.5; color:#aab1bc; }
.hxnote ha-icon { --mdc-icon-size:16px; color:#8b919c; margin-top:1px; }
.hxnote.warn { background:rgba(245,184,61,0.10); color:#fde68a; } .hxnote.warn ha-icon { color:#f5b83d; }
.hxnote.paused { background:rgba(245,184,61,0.06); } .hxnote.paused ha-icon { color:#f5b83d; }
.hxbar { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:2px; }
.hxlbl { font-size:11px; letter-spacing:.14em; font-weight:700; color:#8b919c; text-transform:uppercase; }
.hxr { display:inline-flex; gap:3px; padding:3px; border-radius:13px; background:rgba(0,0,0,0.3); border:1px solid rgba(255,255,255,0.06); }
.hxr button { padding:6px 12px; border-radius:10px; font-size:12.5px; font-weight:600; color:#9aa0aa; }
.hxr button.on { background:rgba(255,255,255,0.11); color:#f3f4f6; }
.hxc { display:flex; flex-direction:column; gap:8px; padding:12px 12px 10px; border-radius:18px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); }
.hxch { display:flex; align-items:flex-end; justify-content:space-between; gap:10px; min-height:36px; }
.hxct { display:flex; align-items:center; gap:7px; font-size:14px; font-weight:700; color:#e5e7eb; }
.hxct ha-icon { --mdc-icon-size:17px; color:var(--lc, #9aa0aa); }
.hxrd { display:flex; flex-direction:column; align-items:flex-end; gap:1px; text-align:right; font-variant-numeric:tabular-nums; min-width:0; }
.hxrd b { font-size:20px; font-weight:700; color:var(--lc); line-height:1.1; }
.hxrd i { font-style:normal; font-size:11.5px; color:#9aa0aa; white-space:nowrap; }
.hxrd em { font-style:normal; font-weight:600; } .hxrd em.on { color:#7dd3fc; }
.hxp { position:relative; height:150px; touch-action:pan-y; cursor:crosshair; -webkit-user-select:none; user-select:none; }
.hxp svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.hxp .ln { fill:none; stroke:var(--lc); stroke-width:2.2; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
.hxp .gl, .hxp .gv { stroke:rgba(255,255,255,0.06); stroke-width:1; vector-effect:non-scaling-stroke; }
.hxp .gv { stroke-dasharray:2 4; }
.hxp .band { fill:rgba(74,222,128,0.09); }
.hxp .on { fill:rgba(56,189,248,0.10); }
.hxp .onb { fill:rgba(56,189,248,0.75); }
.hxp .old { fill:rgba(20,23,29,0.62); }
.hxp .mv { stroke:rgba(255,255,255,0.35); stroke-width:1; stroke-dasharray:3 3; vector-effect:non-scaling-stroke; }
.hxy, .hxbl, .hxmv { position:absolute; pointer-events:none; font-size:10.5px; font-variant-numeric:tabular-nums; line-height:1; }
.hxy { left:2px; transform:translateY(-120%); color:#6b7280; }
.hxbl { right:4px; transform:translateY(3px); color:#4ade80; font-weight:600; opacity:.85; }
.hxmv { top:4px; margin-right:6px; color:#8b919c; font-weight:600; white-space:nowrap; }
.hxcur { position:absolute; top:0; bottom:0; width:1px; background:rgba(255,255,255,0.45); pointer-events:none; }
.hxdot { position:absolute; width:11px; height:11px; margin:-5.5px 0 0 -5.5px; border-radius:50%; background:var(--lc); border:2px solid #14171d; box-shadow:0 0 0 1px var(--lc); pointer-events:none; }
.hxx-ax { position:relative; height:14px; }
.hxx-ax span { position:absolute; top:0; transform:translateX(-50%); font-size:10.5px; color:#6b7280; white-space:nowrap; }
.hxft { display:flex; flex-wrap:wrap; gap:6px; }
.hxpill { display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border-radius:999px; background:rgba(255,255,255,0.045); font-size:12px; color:#aab1bc; }
.hxpill i { width:8px; height:8px; border-radius:2px; background:rgba(56,189,248,0.75); }
.hxpill i.ok { border-radius:50%; background:#4ade80; }
.hxsk { height:164px; border-radius:12px; background:linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.07), rgba(255,255,255,0.03)); background-size:200% 100%; animation:sh 1.4s linear infinite; }
.hxmsg { padding:28px 10px; text-align:center; font-size:13px; color:#9aa0aa; }
.hxmsg.err { padding:9px 12px; border-radius:12px; background:rgba(248,113,113,0.12); color:#fecaca; text-align:left; }
@media (max-width: 520px) {
  .hxw { padding:14px; gap:12px; border-radius:22px; }
  .hxk b { font-size:26px; }
  .hxk i { white-space:normal; line-height:1.35; }
  .wpk { grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
  .wpk .hxk { padding:10px 12px; }
  .wpk .hxk b { font-size:22px; }
  .wpsg { grid-template-columns:repeat(2, minmax(0,1fr)); }
  .wpp { height:130px; }
  .wpcols, .wpx { gap:4px; }
  .wpr { grid-template-columns:46px 26px minmax(0,1fr) auto; gap:8px; }
  .wpli.del .wpr { grid-template-columns:46px 26px minmax(0,1fr) auto 30px; }
  .wpli.del .wpr:has(.wpdel.arm) { grid-template-columns:46px 26px minmax(0,1fr) auto auto; }
  .hxctl { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
  .hxsw, .hxau { padding:10px 11px; gap:9px; }
  .hxpw { width:38px; height:38px; }
  .hxp { height:130px; }
  .hxr button { padding:6px 9px; }
}
@keyframes hxin { from { opacity:0; transform:translateY(12px) scale(.98); } }
@media (prefers-reduced-motion: reduce) { dialog.hx[open], .hxsk { animation:none; } }
@keyframes sway { 0%,100% { transform:rotate(-.9deg); } 50% { transform:rotate(.9deg); } }
@keyframes bz { 50% { opacity:.55; } }
@keyframes beam { 0%,100% { opacity:.8; } 50% { opacity:1; } }
@keyframes fed { 0% { opacity:0; transform:scale(.8); } 30% { opacity:1; } 100% { opacity:0; transform:scale(1.15); } }
@keyframes ping { 0%,100% { box-shadow:0 0 0 0 transparent; } 30% { box-shadow:0 0 0 3px var(--sc), 0 0 30px -4px var(--sc); } }
@keyframes sh { to { background-position:-200% 0; } }
@keyframes rot { to { transform:rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .sway, .beam, .sk, .spin, .tile.ping, .tile.just .art::before { animation:none; } }
</style>`;
  }
}

/* =========================================================================================
 * GROW LIGHTS CARD — every grow light in one panel: shared schedule bar, one row per light (tap to switch it,
 * chart icon for history), wattage and estimated brightness vs. target, Auto/Paused schedule chip, total draw.
 * =======================================================================================*/
class LinwoodGrowLightsCard extends HTMLElement {
  setConfig(config) {
    lpcCheckLights(config && config.lights, 'lights');
    this._config = config; this._arm = 0; this._sig = ''; this._pend = {};
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.addEventListener('click', (ev) => this._click(ev));
      // brightness sliders: remember the picked level until Apply / Cancel (nothing is sent while dragging)
      this.shadowRoot.addEventListener('input', (ev) => {
        const el = ev.composedPath().find((x) => x.dataset && x.dataset.act === 'lvl');
        if (!el) return;
        const key = `${el.dataset.i}:${el.dataset.bar}`;
        this._pend[key] = LPC_LEVELS[Number(el.value) - 1];
        this._paint();
      });
    }
    this._paint();
  }
  /* bar → level the slider should show: what you picked, else the saved target */
  _pick(i, b) { const k = `${i}:${b.l.id}`; return this._pend[k] != null ? this._pend[k] : b.target; }
  _dirty(i, s) { return s.bars.some((b) => b.target != null && this._pick(i, b) !== b.target); }
  connectedCallback() { clearInterval(this._tm); this._tm = setInterval(() => this._paint(), 30000); this._paint(); }
  disconnectedCallback() { clearInterval(this._tm); }
  set hass(hass) {
    this._hass = hass;
    const c = this._config;
    const sig = (c.schedule && hass.states[c.schedule] ? hass.states[c.schedule].state : '-')
      + (c.master && hass.states[c.master] ? hass.states[c.master].state : '-') + lpcLightSig(hass, c.lights);
    if (sig !== this._sig) { this._sig = sig; this._paint(); }
  }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 'auto' }; }

  _click(ev) {
    const el = ev.composedPath().find((x) => x.dataset && x.dataset.act);
    if (!el || el.disabled || !this._hass) return;
    const { act, val } = el.dataset;
    if (act === 'toggle') {
      const l = this._config.lights[Number(el.dataset.i)];
      if (!l) return;
      if (lpcToggleLight(this._hass, l)) lpcHaptic(this);
    } else if (act === 'fix') {
      this.dispatchEvent(new CustomEvent('haptic', { detail: 'medium', bubbles: true, composed: true }));
      this._hass.callService('script', 'turn_on', { entity_id: val });
    } else if (act === 'apply' || act === 'cancel') {
      const i = Number(el.dataset.i), l = this._config.lights[i];
      if (!l) return;
      if (act === 'apply' && l.levels_script) { lpcHaptic(this); lpcApplyLevels(this._hass, l, (b) => this._pick(i, b)); }
      // Apply keeps the picks showing until the saved targets catch up (pruned in _paint); Cancel drops them
      if (act === 'cancel') Object.keys(this._pend).filter((k) => k.startsWith(`${i}:`)).forEach((k) => delete this._pend[k]);
      this._paint();
    } else if (act === 'master') {
      if (lpcToggleEntity(this._hass, val)) lpcHaptic(this);
    } else if (act === 'more') {
      this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: val }, bubbles: true, composed: true }));
    } else if (act === 'sched') {
      // two taps within 4 s: pausing the schedule leaves the lights as they are until it is resumed
      if (Date.now() - this._arm < 4000) {
        this._arm = 0;
        const s = this._hass.states[val];
        this._hass.callService('automation', s && s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: val });
      } else { this._arm = Date.now(); clearTimeout(this._armT); this._armT = setTimeout(() => this._paint(), 4100); }
      this._paint();
    }
  }

  _paint() {
    if (!this.shadowRoot || !this._config) return;
    const c = this._config, h = this._hass, esc = lpcEsc;
    if (!h) { LwMorph.patch(this.shadowRoot, `${this._css()}<div class="card"><div class="sk"></div></div>`); return; }
    const { ON, OFF, L, onN, unN, auto, head, sub, total, bl, bw, np } = lpcSchedule(h, c);
    const hl = lpcHl;
    // a picked level that the saved target has caught up with (after Apply) is no longer pending
    L.forEach((s, i) => { if (s.group) s.bars.forEach((b) => { const k = `${i}:${b.l.id}`; if (this._pend[k] != null && this._pend[k] === b.target) delete this._pend[k]; }); });
    const lab = (x, t, tx, cls = '') => `<span class="${cls}" style="left:${f1(x)}%;transform:translateX(-${tx}%)">${t}</span>`;
    const rows = L.map((s, i) => {
      if (s.group) return this._groupRow(s, i);
      const l = s.l;
      const word = lpcLightWord(s);
      const how = s.rf ? 'switched by RF' : '';
      const bits = [l.plants, l.height ? `${l.height}″ above the mantel` : l.note, how].filter(Boolean).join(' · ');
      const msg = lpcLightMsg(s);
      const right = s.on && s.watts != null
        ? `<span class="w"><b>${lpcWatts(s.watts)} W</b>${s.target ? `<i>${s.level ? `≈${s.level}%` : '—'} · set ${s.target}%</i>` : ''}</span>`
        : s.target ? `<span class="w"><i>set ${s.target}%</i></span>` : '';
      const icon = s.un || s.nopower ? 'mdi:lightbulb-alert-outline' : s.busy ? 'mdi:remote' : s.on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
      const bad = s.warn || s.nopower;
      const canTap = !s.un && !s.busy && (!s.rf || !!l.power_script);
      const fix = s.rf && s.warn && l.fix ? `<button class="fix" data-act="fix" data-val="${esc(l.fix)}" aria-label="Fix ${esc(l.name)} brightness">Fix</button>` : '';
      const info = s.rf && l.power ? l.power : l.entity;     // an RF light's history is its draw; its plug just sits at "on"
      return `<div class="lt${s.on ? ' on' : ''}${s.un || s.nopower ? ' un' : ''}${bad ? ' warn' : ''}${s.busy ? ' busy' : ''}"><button class="row" data-act="toggle" data-i="${i}" aria-pressed="${s.on}" ${canTap ? '' : 'disabled'}><span class="bulb"><ha-icon icon="${icon}"></ha-icon></span><span class="tx"><b>${esc(l.name)} <em>${word}</em></b>${bits ? `<i>${esc(bits)}</i>` : ''}${msg ? `<i class="${bad ? 'wn' : 'bz'}">${esc(msg)}</i>` : ''}</span>${right}</button>${fix}<button class="info" data-act="more" data-val="${esc(info)}" aria-label="${esc(l.name)} details"><ha-icon icon="mdi:chart-line"></ha-icon></button></div>`;
    }).join('');
    const ms = c.master ? h.states[c.master] : null;
    const mOn = !!ms && ms.state === 'on', mUn = !ms || ms.state === 'unavailable';
    const master = c.master ? `<button class="ch mst${mOn ? ' on' : ''}" data-act="master" data-val="${esc(c.master)}" ${mUn ? 'disabled' : ''}><ha-icon icon="${mOn ? 'mdi:power' : 'mdi:power-off'}"></ha-icon><span><i>All grow lights</i><b>${mUn ? 'Unavailable' : mOn ? 'On · tap to turn all off' : 'Off · tap to turn all on'}</b></span><em>Same as the ${hl(ON)} / ${hl(OFF)} schedule</em></button>` : '';
    const armed = Date.now() - this._arm < 4000;
    const schLabel = armed ? (auto ? 'Tap again to pause' : 'Tap again to resume') : auto ? `Auto · ${hl(ON)}–${hl(OFF)}` : 'Paused';
    LwMorph.patch(this.shadowRoot, `${this._css()}
<div class="card${onN ? ' lit' : ''}">
  <div class="top"><span class="ttl">${esc(c.title || 'Grow lights')}</span><span class="pl${onN ? ' on' : ''}${unN && !onN ? ' un' : ''}"><span class="d"></span>${onN ? `${onN} OF ${L.length} ON` : unN === L.length ? 'OFFLINE' : 'OFF'}</span></div>
  <div class="hd"><b>${head}</b><i>${esc(sub)}</i></div>
  <div class="bar"><div class="tr"><div class="win" style="left:${f1(bl)}%;width:${f1(bw)}%"></div><div class="now" style="left:calc(${f1(np)}% - 1.5px)"></div></div>
    <div class="lbl">${lab(0, '12 AM', 0, 'edge')}${lab(bl, hl(ON), 50)}${lab(bl + bw, hl(OFF), 50)}${lab(100, '12 AM', 100, 'edge')}</div></div>
  <div class="list">${rows}</div>
  <div class="foot">
    ${master}
    ${c.schedule ? `<button class="ch${auto ? '' : ' paused'}${armed ? ' armed' : ''}" data-act="sched" data-val="${esc(c.schedule)}"><ha-icon icon="${auto ? 'mdi:calendar-clock' : 'mdi:calendar-remove'}"></ha-icon><span><i>Schedule</i><b>${esc(schLabel)}</b></span></button>` : ''}
    <div class="ch"><ha-icon icon="mdi:flash-outline"></ha-icon><span><i>Drawing now</i><b>${onN ? `${Math.round(total)} W` : '0 W'}</b></span></div>
  </div>
</div>`);
  }

  /* one row for a group of RF bars: shared on/off, per-bar draw, sliders + Apply */
  _groupRow(s, i) {
    const esc = lpcEsc, l = s.l;
    const short = (b) => String(b.l.name || b.l.id).replace(/ bar$/i, '');
    const word = s.un ? 'Offline' : s.busy ? 'Adjusting' : s.nopower ? 'No power' : s.on ? 'On' : 'Off';
    const hts = s.bars.filter((b) => b.l.height).map((b) => `${short(b)} ${b.l.height}″`).join(' · ');
    const bits = [l.plants, hts ? `${hts} above the mantel` : '', 'switched together by RF'].filter(Boolean).join(' · ');
    const msg = lpcGroupMsg(s);
    const bad = s.warn || s.nopower || s.someUn;
    const icon = s.un || s.nopower ? 'mdi:lightbulb-alert-outline' : s.busy ? 'mdi:remote' : s.on ? 'mdi:lightbulb-group' : 'mdi:lightbulb-group-outline';
    const canTap = !s.un && !s.busy && !!l.power_script;
    const right = s.on && s.watts != null ? `<span class="w"><b>${lpcWatts(s.watts)} W</b><i>${s.bars.filter((b) => b.on).length} of ${s.bars.length} lit</i></span>` : '';
    // the fix script also powers up a cut plug, so it's offered for that too
    const fix = (s.warn || (s.nopower && !s.busy)) && l.fix ? `<button class="fix" data-act="fix" data-val="${esc(l.fix)}" aria-label="Fix ${esc(l.name)}">Fix</button>` : '';
    const chart = (s.bars[0] && (s.bars[0].l.power || s.bars[0].l.entity)) || '';
    const dirty = !s.busy && this._dirty(i, s);
    const sliders = l.levels_script ? s.bars.map((b) => {
      const pick = this._pick(i, b) || 100;
      const changed = b.target != null && pick !== b.target;
      const now = s.busy ? 'adjusting…' : b.un ? 'offline' : b.nopower ? 'no power' : b.on ? (b.level ? `now ≈${b.level}% · ${lpcWatts(b.watts)} W` : 'now dark') : 'standby';
      return `<div class="lv${changed ? ' chg' : ''}"><div class="lvh"><b>${esc(b.l.name || b.l.id)}</b><span>${changed ? `${b.target}% → ` : ''}<em>${pick}%</em></span></div>`
        + `<input type="range" min="1" max="4" step="1" value="${Math.max(1, LPC_LEVELS.indexOf(pick) + 1)}" data-act="lvl" data-i="${i}" data-bar="${esc(b.l.id)}" aria-label="${esc(b.l.name || b.l.id)} brightness" ${s.busy || s.un ? 'disabled' : ''}>`
        + `<div class="tk">${LPC_LEVELS.map((x) => `<span>${x}%</span>`).join('')}</div><i>${esc(now)}</i></div>`;
    }).join('') : '';
    const apply = dirty ? `<div class="ap"><button class="cx" data-act="cancel" data-i="${i}">Cancel</button><button class="go" data-act="apply" data-i="${i}">Apply · ${s.bars.map((b) => `${esc(short(b))} ${this._pick(i, b)}%`).join(' / ')}</button></div>` : '';
    return `<div class="lt grp${s.on ? ' on' : ''}${s.un || s.nopower ? ' un' : ''}${bad ? ' warn' : ''}${s.busy ? ' busy' : ''}"><button class="row" data-act="toggle" data-i="${i}" aria-pressed="${s.on}" ${canTap ? '' : 'disabled'}><span class="bulb"><ha-icon icon="${icon}"></ha-icon></span><span class="tx"><b>${esc(l.name || 'Bars')} <em>${word}</em></b>${bits ? `<i>${esc(bits)}</i>` : ''}${msg ? `<i class="${bad ? 'wn' : 'bz'}">${esc(msg)}</i>` : ''}</span>${right}</button>${fix}<button class="info" data-act="more" data-val="${esc(chart)}" aria-label="${esc(l.name || 'Bars')} details"><ha-icon icon="mdi:chart-line"></ha-icon></button>${sliders ? `<div class="lvls">${sliders}${apply}</div>` : ''}</div>`;
  }

  _css() {
    return `<style>
:host { display:block; }
* { box-sizing:border-box; }
button { font:inherit; color:inherit; background:none; border:none; padding:0; cursor:pointer; -webkit-tap-highlight-color:transparent; touch-action:manipulation; text-align:left; }
button:disabled { cursor:default; }
ha-icon { --mdc-icon-size:18px; display:inline-flex; flex:none; }
.lt.grp { grid-auto-flow:row; grid-template-columns:minmax(0,1fr) auto auto; }
.lvls { grid-column:1 / -1; display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px; padding:2px 12px 14px; }
.lv { display:flex; flex-direction:column; gap:6px; padding:11px 13px 10px; border-radius:14px; background:rgba(0,0,0,0.18); border:1px solid rgba(255,255,255,0.05); min-width:0; }
.lv.chg { border-color:rgba(253,230,138,0.45); }
.lvh { display:flex; justify-content:space-between; align-items:baseline; gap:8px; font-size:13px; }
.lvh b { font-weight:700; } .lvh span { color:#9aa0aa; font-variant-numeric:tabular-nums; white-space:nowrap; }
.lvh em { font-style:normal; font-weight:700; color:#f3f4f6; } .lv.chg .lvh em { color:#fde68a; }
.lv input[type=range] { width:100%; margin:4px 0 0; accent-color:#fde68a; height:24px; cursor:pointer; touch-action:pan-y; }
.lv input[type=range]:disabled { opacity:.45; cursor:default; }
.tk { display:flex; justify-content:space-between; font-size:10.5px; color:#6b7280; font-variant-numeric:tabular-nums; padding:0 2px; }
.lv > i { font-style:normal; font-size:11.5px; color:#9aa0aa; }
.ap { grid-column:1 / -1; display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap; }
.ap button { padding:10px 16px; border-radius:12px; font-size:13.5px; font-weight:700; text-align:center; }
.ap .cx { background:rgba(255,255,255,0.06); color:#c9cdd4; }
.ap .go { background:#fde68a; color:#140f24; }
.ap button:active { transform:scale(.97); }
.card { container-type:inline-size; display:flex; flex-direction:column; gap:16px; padding:22px; border-radius:28px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.07); color:#f3f4f6; font-family:var(--ha-font-family-body, Roboto, sans-serif); transition:background .3s, border-color .3s; }
.card.lit { background:linear-gradient(180deg, rgba(253,230,138,0.07), rgba(255,255,255,0.03)); border-color:rgba(253,230,138,0.30); }
.top { display:flex; justify-content:space-between; align-items:center; gap:12px; }
.ttl { font-size:13px; letter-spacing:.14em; font-weight:600; color:#8b919c; text-transform:uppercase; }
.pl { display:inline-flex; align-items:center; gap:8px; padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:700; letter-spacing:.06em; background:rgba(255,255,255,.06); color:#9aa0aa; white-space:nowrap; }
.pl .d { width:8px; height:8px; border-radius:50%; background:#6b7280; }
.pl.on { background:rgba(253,230,138,.14); color:#fde68a; } .pl.on .d { background:#fde68a; box-shadow:0 0 10px #fde68a; }
.pl.un .d { background:#f59e0b; }
.hd { display:flex; flex-direction:column; gap:4px; }
.hd b { font-size:22px; font-weight:700; }
.card.lit .hd b { color:#fde68a; }
.hd i { font-style:normal; font-size:14px; color:#9aa0aa; }
.tr { position:relative; height:10px; border-radius:5px; background:rgba(255,255,255,.07); }
.win { position:absolute; top:0; bottom:0; border-radius:5px; background:rgba(253,230,138,.3); }
.card.lit .win { background:linear-gradient(90deg,#fde68a,#f5b83d); }
.now { position:absolute; top:-4px; width:3px; height:18px; border-radius:2px; background:#f3f4f6; box-shadow:0 0 8px rgba(255,255,255,.7); }
.lbl { position:relative; height:14px; margin-top:8px; font-size:11.5px; color:#6b7280; }
.lbl span { position:absolute; white-space:nowrap; }
.list { display:flex; flex-direction:column; gap:8px; }
.lt { display:grid; grid-template-columns:minmax(0,1fr); grid-auto-flow:column; grid-auto-columns:auto; align-items:stretch; border-radius:18px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.06); transition:background .25s, border-color .25s; overflow:hidden; }
.lt.on { background:linear-gradient(145deg, rgba(253,230,138,0.11), rgba(253,230,138,0.025)); border-color:rgba(253,230,138,0.28); }
.lt.warn { border-color:rgba(245,184,61,0.55); }
.row { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:12px; padding:12px 6px 12px 12px; min-height:64px; }
.row:active:not(:disabled) .bulb { transform:scale(.92); }
.bulb { width:40px; height:40px; border-radius:13px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); color:#6b7280; transition:all .25s; }
.bulb ha-icon { --mdc-icon-size:21px; }
.lt.on .bulb { background:rgba(253,230,138,0.2); color:#fde68a; box-shadow:0 0 20px -3px rgba(253,230,138,.65); }
.lt.un .bulb { color:#f59e0b; }
.tx { min-width:0; display:flex; flex-direction:column; gap:3px; }
.tx b { font-size:15px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tx em { font-style:normal; font-size:12px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#8b919c; margin-left:6px; }
.lt.on .tx em { color:#fde68a; } .lt.un .tx em { color:#f59e0b; }
.tx i { font-style:normal; font-size:12.5px; line-height:1.35; color:#9aa0aa; }
.tx i.wn { color:#f5b83d; font-weight:600; }
.tx i.bz { color:#c4b5fd; font-weight:600; }
.lt.busy .bulb { color:#c4b5fd; background:rgba(167,139,250,0.14); animation:bz 1.4s ease-in-out infinite; }
.lt.busy .tx em { color:#c4b5fd; }
.fix { align-self:center; margin-right:6px; padding:8px 14px; border-radius:12px; font-size:13px; font-weight:700; color:#140f24; background:#f5b83d; text-align:center; }
.fix:active { transform:scale(.95); }
.mst { grid-column:1 / -1; flex-wrap:wrap; text-align:left; }
.mst em { flex-basis:100%; margin-left:28px; font-style:normal; font-size:11.5px; color:#6b7280; }
.mst.on { background:rgba(253,230,138,0.10); border-color:rgba(253,230,138,0.30); }
.mst.on ha-icon, .mst.on b { color:#fde68a; }
.mst:disabled { opacity:.5; }
.w { display:flex; flex-direction:column; align-items:flex-end; gap:2px; white-space:nowrap; font-variant-numeric:tabular-nums; }
.w b { font-size:14px; font-weight:700; color:#fde68a; }
.w i { font-style:normal; font-size:11.5px; color:#9aa0aa; }
.info { width:44px; display:flex; align-items:center; justify-content:center; color:#6b7280; border-left:1px solid rgba(255,255,255,0.05); }
.info:hover { color:#e5e7eb; background:rgba(255,255,255,0.04); }
.info ha-icon { --mdc-icon-size:17px; }
.foot { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px; }
.ch { display:flex; align-items:center; gap:10px; padding:11px 13px; border-radius:16px; background:rgba(255,255,255,0.045); border:1px solid rgba(255,255,255,0.06); min-width:0; }
.ch ha-icon { color:#6b7280; }
.ch span { display:flex; flex-direction:column; gap:2px; min-width:0; }
.ch i { font-style:normal; font-size:10.5px; letter-spacing:.12em; text-transform:uppercase; font-weight:700; color:#8b919c; }
.ch b { font-size:14px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ch.paused ha-icon, .ch.paused b { color:#f59e0b; }
.ch.armed { border-color:rgba(245,184,61,0.55); background:rgba(245,184,61,0.10); } .ch.armed b { color:#fde68a; }
.sk { height:320px; border-radius:20px; background:linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.08), rgba(255,255,255,0.04)); background-size:200% 100%; animation:sh 1.4s linear infinite; }
@container (max-width: 420px) { .lbl .edge { display:none; } .tx em { margin-left:4px; } }
@keyframes sh { to { background-position:-200% 0; } }
@keyframes bz { 50% { opacity:.55; } }
@media (prefers-reduced-motion: reduce) { * { transition:none !important; animation:none !important; } }
</style>`;
  }
}

/* =========================================================================================
 * PLANT STATUS PILLS — sits beside the Plant Care title, styled like the Home header's pills (52 px, dot or icon +
 * label). Due today (green dot when clear, amber / red when something's due), the next thing coming up this week, and
 * the season. Tapping Due today or Next jumps the plant card's carousel to that plant. Reads the plant card's config
 * (shared through window.__lpcConfig, or the copy it keeps in localStorage), so it needs no settings of its own.
 *   type: custom:linwood-plant-pills
 * =======================================================================================*/
const lpcDeepFind = (start, tag, maxDepth = 9) => {
  let level = [start];
  for (let d = 0; d <= maxDepth && level.length; d++) {
    const next = [];
    for (const n of level) {
      for (const k of (n.children ? Array.from(n.children) : [])) {
        if (k.localName === tag) return k;
        next.push(k);
        if (k.shadowRoot) next.push(k.shadowRoot);
      }
    }
    level = next;
  }
  return null;
};
class LinwoodPlantPills extends HTMLElement {
  setConfig(config) { this._cfg = config || {}; this._sig = ''; if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }); this.shadowRoot.addEventListener('click', (ev) => this._click(ev)); } this._paint(); }
  set hass(hass) {
    this._hass = hass;
    const cfg = this._plantCfg();
    if (!cfg) return;
    const ids = cfg.plants.flatMap((p) => [p.entity, p.location, p.water && p.water.entity, p.moved, p.watering && p.watering.log, p.watering && p.watering.checked]).filter(Boolean);
    const sig = ids.map((e) => { const s = hass.states[e]; return s ? s.state : '-'; }).join('|') + new Date().toDateString() + (cfg === window.__lpcConfig ? 'c' : 's');
    if (sig !== this._sig) { this._sig = sig; this._paint(); }
  }
  connectedCallback() { clearInterval(this._tm); this._tm = setInterval(() => { this._sig = ''; if (this._hass) this.hass = this._hass; }, 600000); }
  disconnectedCallback() { clearInterval(this._tm); }
  getCardSize() { return 1; }
  _plantCfg() {
    let cfg = window.__lpcConfig;
    if (!cfg) { try { cfg = JSON.parse(localStorage.getItem(LPC_STORE) || 'null'); } catch (e) { cfg = null; } }
    return cfg && Array.isArray(cfg.plants) ? cfg : null;
  }
  _click(ev) {
    const el = ev.composedPath().find((x) => x.dataset && x.dataset.jump);
    if (!el) return;
    let node = this, pc = null;
    for (let i = 0; i < 6 && node && !pc; i++) { const root = node.getRootNode(); pc = lpcDeepFind(root, 'linwood-plant-card'); node = root.host; }
    if (pc && typeof pc._jump === 'function') pc._jump(el.dataset.jump);
  }
  _paint() {
    if (!this.shadowRoot) return;
    const cfg = this._plantCfg(), h = this._hass, esc = lpcEsc;
    if (!cfg || !h) { LwMorph.patch(this.shadowRoot, `${this._css()}<div class="row"></div>`); return; }
    const grow = lpcGrowMonths(cfg), season = lpcSeason(grow);
    const models = cfg.plants.map((p, i) => ({ ...lpcModel(h, cfg, p, season), i }));
    const ev = lpcEvents(models);
    const today = ev.filter((e) => e.day === 0), later = ev.filter((e) => e.day > 0);
    const due = today.filter((e) => lpcNeeds(e.st));
    const late = due.some((e) => e.st === 'overdue');
    const dot = late ? '#f87171' : due.length ? '#f5b83d' : today.length ? '#9aa0aa' : '#22c55e';
    const what = (e) => `${e.m.p.name || 'Plant'} · ${e.txt.toLowerCase()}`;
    const dueTxt = !today.length ? 'Nothing due today' : today.length <= 2 ? today.map(what).join(', ') : `${due.length || today.length} due today`;
    const dueTip = today.length ? today.map(what).join('\n') : 'All caught up';
    const KI = { feed: ['mdi:bottle-tonic-plus-outline', '#4ade80'], soil: ['mdi:watering-can-outline', '#38bdf8'], water: ['mdi:water-sync', '#38bdf8'] };
    const n = later[0];
    let next = '';
    if (n) {
      const sameDay = later.filter((e) => e.day === n.day);
      const dt = new Date(); dt.setHours(12, 0, 0, 0); dt.setDate(dt.getDate() + n.day);
      const when = n.day === 1 ? 'Tomorrow' : dt.toLocaleDateString(undefined, { weekday: 'short' });
      const ki = KI[n.kind];
      const week = later.map((e) => { const d = new Date(); d.setDate(d.getDate() + e.day); return `${e.day === 1 ? 'Tomorrow' : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}: ${what(e)}`; }).join('\n');
      next = `<button class="pill" data-jump="lpc-${n.m.i}" title="${esc(`Coming up\n${week}`)}"><ha-icon icon="${ki[0]}" style="color:${ki[1]}"></ha-icon><b>${esc(n.m.p.name || 'Plant')}</b><span>${esc(n.txt.toLowerCase())} · ${esc(when)}${sameDay.length > 1 ? ` · +${sameDay.length - 1}` : ''}</span></button>`;
    } else next = `<div class="pill"><ha-icon icon="mdi:calendar-check-outline" style="color:#9aa0aa"></ha-icon><span>Nothing else this week</span></div>`;
    const sn = season === 'growing' ? ['mdi:white-balance-sunny', '#4ade80', 'Growing season'] : ['mdi:weather-night', '#94a3b8', 'Resting season'];
    const snTip = season === 'growing' ? 'Everything on its full feeding schedule' : 'Window plants slow down · grow-light plants keep feeding';
    LwMorph.patch(this.shadowRoot, `${this._css()}
<div class="row">
  <button class="pill" ${today.length ? `data-jump="lpc-${today[0].m.i}"` : ''} title="${esc(dueTip)}"><i style="background:${dot};box-shadow:0 0 10px ${dot}"></i><b>${esc(dueTxt)}</b></button>
  ${next}
  <div class="pill" title="${esc(snTip)}"><ha-icon icon="${sn[0]}" style="color:${sn[1]}"></ha-icon><b>${sn[2]}</b><span>${esc(lpcRange(grow, season))}</span></div>
</div>`);
  }
  _css() {
    return `<style>
:host { display:block; }
.row { display:flex; flex-wrap:wrap; justify-content:flex-end; align-items:center; gap:12px; font-family:var(--ha-font-family-body, Roboto, sans-serif); color:#f3f4f6; }
.pill { display:flex; align-items:center; gap:10px; height:52px; padding:0 18px; border-radius:18px; background:rgba(255,255,255,0.045); border:1px solid rgba(255,255,255,0.07); white-space:nowrap; font:inherit; color:inherit; cursor:default; -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
button.pill[data-jump] { cursor:pointer; transition:background .15s; }
button.pill[data-jump]:hover { background:rgba(255,255,255,0.08); }
.pill ha-icon { --mdc-icon-size:24px; display:inline-flex; }
.pill i { width:10px; height:10px; border-radius:50%; flex:none; }
.pill b { font-size:15px; font-weight:600; }
.pill span { font-size:15px; color:#9aa0aa; }
@media (max-width: 700px) {
  .row { justify-content:flex-start; flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; gap:8px; margin:0 -12px; padding:0 12px; }
  .row::-webkit-scrollbar { display:none; }
  .pill { flex:none; height:44px; padding:0 14px; border-radius:15px; gap:8px; }
  .pill ha-icon { --mdc-icon-size:20px; }
  .pill b, .pill span { font-size:14px; }
}
</style>`;
  }
}

LinwoodPlantCard.lpcArt = 2;      // drawings v2 built in (the separate Linwood Plant Art add-on stands down)
LinwoodPlantCard.lpcSafe = 1;     // popup safe-area spacing built in (the separate Safe Area add-on stands down)
if (!customElements.get('linwood-plant-card')) customElements.define('linwood-plant-card', LinwoodPlantCard);
if (!customElements.get('linwood-grow-lights-card')) customElements.define('linwood-grow-lights-card', LinwoodGrowLightsCard);
if (!customElements.get('linwood-plant-pills')) customElements.define('linwood-plant-pills', LinwoodPlantPills);
window.customCards = window.customCards || [];
if (!window.customCards.find((c) => c.type === 'linwood-plant-card')) window.customCards.push({ type: 'linwood-plant-card', name: 'Linwood Plant Card', description: 'Illustrated plant-care tracker: feeding schedules, a learning watering log, water changes, locations, grow lights and a care guide', preview: false });
if (!window.customCards.find((c) => c.type === 'linwood-plant-pills')) window.customCards.push({ type: 'linwood-plant-pills', name: 'Linwood Plant Pills', description: 'Due today, next up and season pills for the Plant Care header', preview: false });
if (!window.customCards.find((c) => c.type === 'linwood-grow-lights-card')) window.customCards.push({ type: 'linwood-grow-lights-card', name: 'Linwood Grow Lights Card', description: 'Every grow light in one panel: schedule, toggles, wattage and brightness', preview: false });
})();
