(() => {
  const svg = document.querySelector(".llm-illustration .stage-svg");
  const inv = svg.getScreenCTM().inverse();
  const out = { overlaps: [], overflow: [], cardOverflow: [], lineText: [], shapeOverflow: [], smallText: [], artifactOverflow: [] };
  const coords = (el) => {
    const b = el.getBBox(),
      m = inv.multiply(el.getScreenCTM());
    const pts = [
      [b.x, b.y],
      [b.x + b.width, b.y],
      [b.x, b.y + b.height],
      [b.x + b.width, b.y + b.height],
    ].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
    return {
      x: Math.min(...pts.map((p) => p.x)),
      y: Math.min(...pts.map((p) => p.y)),
      w: Math.max(...pts.map((p) => p.x)) - Math.min(...pts.map((p) => p.x)),
      h: Math.max(...pts.map((p) => p.y)) - Math.min(...pts.map((p) => p.y)),
    };
  };
  const visible = (el) => {
    for (let n = el; n && n !== svg; n = n.parentElement) {
      if (getComputedStyle(n).display === "none" || Number(getComputedStyle(n).opacity) < 0.1) return false;
    }
    return true;
  };
  const texts = [...svg.querySelectorAll("text")].filter((el) => el.textContent.trim() && visible(el)).map((el) => ({ el, text: el.textContent.trim(), ...coords(el) }));
  for (const t of texts) if (parseFloat(getComputedStyle(t.el).fontSize) < 11.5) out.smallText.push({ text: t.text });
  for (const t of texts) if (t.x < 36 || t.y < 16 || t.x + t.w > 764 || t.y + t.h > 484) out.overflow.push(t);
  for (let i = 0; i < texts.length; i++)
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i],
        b = texts[j],
        w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x),
        h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (w > 2 && h > 2 && (w * h) / Math.min(a.w * a.h, b.w * b.h) > 0.1) out.overlaps.push({ a: a.text, b: b.text, boxA: a, boxB: b, w, h });
    }
  const fills = [...svg.querySelectorAll("rect,polygon,path")]
    .filter((e) => {
      const st = getComputedStyle(e);
      return st.fill !== "none" && st.fill !== "rgba(0, 0, 0, 0)" && parseFloat(st.fillOpacity) > 0.8 && parseFloat(st.opacity) > 0.8 && visible(e) && !e.closest("defs");
    })
    .map((el) => ({ el, ...coords(el) }));
  for (const path of svg.querySelectorAll("path[marker-end],polyline[marker-end]")) {
    if (!visible(path)) continue;
    const mat = inv.multiply(path.getScreenCTM()),
      len = path.getTotalLength();
    for (const t of texts) {
      if (t.el.parentElement.parentElement === path.parentElement) continue;
      for (let d = 0; d <= len; d += 3) {
        const raw = path.getPointAtLength(d),
          pt = new DOMPoint(raw.x, raw.y).matrixTransform(mat);
        if (pt.x > t.x + 2 && pt.x < t.x + t.w - 2 && pt.y > t.y + 2 && pt.y < t.y + t.h - 2) {
          const covered = fills.some(
            (f) => f.el !== path && path.compareDocumentPosition(f.el) & Node.DOCUMENT_POSITION_FOLLOWING && pt.x > f.x + 1 && pt.x < f.x + f.w - 1 && pt.y > f.y + 1 && pt.y < f.y + f.h - 1,
          );
          if (!covered) {
            out.lineText.push({ text: t.text, x: pt.x, y: pt.y, path: path.getAttribute("d") });
            break;
          }
        }
      }
    }
  }
  for (const group of svg.querySelectorAll("g")) {
    const box = [...group.children].find((e) => e.tagName === "rect" && e.getAttribute("rx") === "15" && e.getAttribute("stroke-width") === "1.85");
    if (!box) continue;
    const b = coords(box);
    for (const el of group.children) {
      if (el.tagName !== "text" || !visible(el)) continue;
      const t = coords(el);
      if (t.x < b.x + 2 || t.x + t.w > b.x + b.w - 2 || t.y < b.y || t.y + t.h > b.y + b.h) out.artifactOverflow.push({ text: el.textContent, box: b, textBox: t });
    }
  }
  for (const t of texts) delete t.el;
  for (const card of svg.querySelectorAll("[data-box]")) {
    const [x, y, w, h] = card.dataset.box.split(",").map(Number);
    for (const text of card.querySelectorAll("text")) {
      const t = coords(text);
      if (t.x < x - 1 || t.x + t.w > x + w + 1 || t.y < y - 1 || t.y + t.h > y + h + 1)
        out.cardOverflow.push({ card: card.dataset.qaCard, text: text.textContent, ...t, container: [x, y, w, h] });
    }
  }
  for (const el of svg.querySelectorAll("path,rect,polygon,circle,ellipse,text,line,polyline,foreignObject")) {
    if (
      el.closest("defs") ||
      el.closest("[mask]") ||
      !visible(el) ||
      typeof el.getBBox !== "function" ||
      (el.tagName === "rect" && el.parentElement === svg && el.getAttribute("fill")?.startsWith("url(")) ||
      el.closest("g")?.querySelector('rect[x="20"][y="12"]')
    )
      continue;
    const b = coords(el);
    if (b.x < 36 || b.y < 16 || b.x + b.w > 764 || b.y + b.h > 484) out.shapeOverflow.push({ tag: el.tagName, text: el.textContent, box: b });
  }
  return out;
})();
