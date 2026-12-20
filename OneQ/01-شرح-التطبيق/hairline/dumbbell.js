/**
 * Dumbbell: a dumbbell lying on a rubber mat, resting on its plates at a slight
 * angle. As the pointer comes near it lifts off the mat and turns toward the
 * viewer; let go and it settles back. The handle is the bright mark at rest
 * (where a hand would go); once lifted, the bright passes to the two big plates.
 * The slider is how high it lifts, in world units.
 *
 * The pattern: one continuous answer. A ground-plane hit test (rule 01), a
 * clamped falloff (03), springs for where (08), and parts re-ordered back to
 * front whenever the turn changes which end is nearer (06).
 */
const {
  Cam, clamp, fit, hull, lerp, poly, proj, prism, put, rad, rings, solid, spring, stepS, unproj,
  disposer, mk, flatDot, place, pointer, register, facing,
} = HL;

// parts along the bar: [x0, x1, radius, kind]
const PARTS = [
  [-36, -33, 5, "cap"], [-33, -29, 15, "plate"], [-28.5, -24.5, 18, "big"], [-24.5, -21.5, 5.5, "collar"],
  [-21.5, 21.5, 2.6, "bar"],
  [21.5, 24.5, 5.5, "collar"], [24.5, 28.5, 18, "big"], [29, 33, 15, "plate"], [33, 36, 5, "cap"],
];
const ZC = 18, N = 28, REST_YAW = -10, LIFT_YAW = 14;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let LIFT = value;

  const C = Cam(45, 0.5, 1.86);
  fit(C, [[-62, -42, -3], [62, 42, 0], [-40, -20, ZC + 40 + 18], [40, 20, ZC + 40 + 18], [62, -42, 0], [-62, 42, 0]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the mat: a thin rounded plate with four bolts
  const [mat, matIn] = rings(-62, -42, 62, 42, 9, 1.8);
  put(solid(g), prism(P, front, mat, matIn, -3, 0));
  for (const [x, y] of [[-52, -32], [52, -32], [-52, 32], [52, 32]]) place(flatDot(g, C, 1.2, "dot off"), P(x, y, 0));

  // one group per part; groups are re-ordered back to front as the bar turns
  const layer = mk("g", {}, g);
  const parts = PARTS.map(([x0, x1, r, kind]) => {
    const grp = mk("g", {}, layer);
    const sil = mk("path", { class: "sil" }, grp), face = mk("path", { class: "nf lo" }, grp);
    const hub = kind === "big" || kind === "plate" ? mk("path", { class: "nf lo" }, grp) : null;
    return { x0, x1, r, kind, grp, sil, face, hub, mid: (x0 + x1) / 2 };
  });

  /** world point of a local bar point (along u, across v, up w), turned by yaw and lifted by h */
  const W = (u, v, w, yaw, h) => { const c = Math.cos(rad(yaw)), s = Math.sin(rad(yaw)); return [u * c - v * s, u * s + v * c, w + ZC + h]; };
  const ring = (u, r, yaw, h) => { const out = []; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; out.push(P(...W(u, r * Math.cos(a), r * Math.sin(a), yaw, h))); } return out; };
  const depth = (u, yaw) => { const p = W(u, 0, 0, yaw, 0); return p[0] + p[1]; };

  let order = "";
  let last = "";
  function draw(yaw, h) {
    const key = yaw.toFixed(2) + "," + h.toFixed(2);
    if (key === last) return; last = key;
    const nearEnd = depth(1, yaw) > depth(-1, yaw) ? 1 : -1;     // which way along the bar faces the viewer
    for (const p of parts) {
      const a = ring(p.x0, p.r, yaw, h), b = ring(p.x1, p.r, yaw, h);
      p.sil.setAttribute("d", poly(hull(a.concat(b))));
      p.face.setAttribute("d", poly(nearEnd > 0 ? b : a));
      if (p.hub) p.hub.setAttribute("d", poly(ring(nearEnd > 0 ? p.x1 : p.x0, 5.2, yaw, h)));
    }
    const sorted = parts.slice().sort((p, q) => depth(p.mid, yaw) - depth(q.mid, yaw));
    const o = sorted.map((p) => p.mid).join(",");
    if (o !== order) { order = o; sorted.forEach((p) => layer.appendChild(p.grp)); }
  }

  const lift = spring(0), yaw = spring(REST_YAW);
  const B = register(stage, (dt) => {
    const m1 = stepS(lift, dt), m2 = stepS(yaw, dt);
    draw(yaw.x, lift.x);
    return m1 || m2;
  });
  bag.add(B.unregister);

  let up = null;
  function setBright(on) {
    if (on === up) return; up = on;
    for (const p of parts) p.sil.classList.toggle("hi", on ? p.kind === "big" : p.kind === "bar");
    read.textContent = on ? "lift" : "rest";
  }
  setBright(false);
  draw(REST_YAW, 0);

  /** the reach: full inside 26 units of the bar's middle, a floor at 60, nothing past 84 (against the ground, which never moves) */
  function answer([sx, sy]) {
    const [x, y] = unproj(C, sx, sy, 0), d = Math.hypot(x, y * 1.4);
    const k = d < 26 ? 1 : d < 60 ? lerp(1, 0.28, (d - 26) / 34) : d < 84 ? lerp(0.28, 0, (d - 60) / 24) : 0;
    lift.t = clamp(LIFT * k, 0, 40); yaw.t = lerp(REST_YAW, LIFT_YAW, clamp(k, 0, 1));
    setBright(k > 0.5); B.wake();
  }
  bag.add(pointer(stage, { move: answer, leave: () => { lift.t = 0; yaw.t = REST_YAW; setBright(false); B.wake(); } }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { LIFT = v; }, destroy: bag.dispose };
}

hairline({
  name: "dumbbell",
  means: "A dumbbell on a mat: bring the pointer near and it lifts and turns toward you; let go and it settles back.",
  rules: [1, 3, 5, 8],
  range: [14, 26, 38],
  tour: [[200, 175], [150, 150], [250, 195], null],
  mount,
});
