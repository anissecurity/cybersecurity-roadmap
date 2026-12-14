(() => {
  const canvas = document.getElementById("security-globe");
  const stage = document.getElementById("globe-stage");
  const context = canvas instanceof HTMLCanvasElement ? canvas.getContext("2d", { alpha: true }) : null;

  if (canvas instanceof HTMLCanvasElement && stage && context) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isLowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
    let canAnimate = !reducedMotion.matches && !isLowPower;
    const rows = 12;
    const columns = 22;
    const vertices = [];
    const edges = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let rotation = 0;
    let targetTiltX = -0.1;
    let targetTiltY = 0;
    let tiltX = targetTiltX;
    let tiltY = 0;
    let frame = 0;
    let lastFrameTime = 0;
    let isVisible = true;

    for (let row = 0; row <= rows; row += 1) {
      const latitude = (row / rows) * Math.PI;
      for (let column = 0; column < columns; column += 1) {
        const longitude = (column / columns) * Math.PI * 2;
        vertices.push({
          x: Math.sin(latitude) * Math.cos(longitude),
          y: Math.cos(latitude),
          z: Math.sin(latitude) * Math.sin(longitude),
          row,
          column
        });
        const index = row * columns + column;
        edges.push([index, row * columns + ((column + 1) % columns)]);
        if (row < rows) edges.push([index, index + columns]);
      }
    }

    function project(point, angle, xTilt, yTilt, radius, centerX, centerY) {
      const cosY = Math.cos(angle + yTilt);
      const sinY = Math.sin(angle + yTilt);
      const x = point.x * cosY + point.z * sinY;
      const z = -point.x * sinY + point.z * cosY;
      const cosX = Math.cos(xTilt);
      const sinX = Math.sin(xTilt);
      const y = point.y * cosX - z * sinX;
      const depth = point.y * sinX + z * cosX;
      const perspective = 3.2 / (3.8 - depth * 0.72);
      return {
        x: centerX + x * radius * perspective,
        y: centerY + y * radius * perspective,
        depth
      };
    }

    function draw() {
      if (width <= 0 || height <= 0) return;

      context.clearRect(0, 0, width, height);
      const centerX = width * 0.5;
      const centerY = height * 0.51;
      const radius = Math.min(width, height) * 0.365;
      const points = vertices.map((point) => project(point, rotation, tiltX, tiltY, radius, centerX, centerY));
      const ambient = context.createRadialGradient(centerX, centerY, radius * 0.08, centerX, centerY, radius * 1.48);
      ambient.addColorStop(0, "rgba(181, 222, 91, 0.12)");
      ambient.addColorStop(0.55, "rgba(119, 160, 74, 0.035)");
      ambient.addColorStop(1, "rgba(7, 11, 13, 0)");
      context.fillStyle = ambient;
      context.fillRect(0, 0, width, height);

      context.beginPath();
      context.setLineDash([3, 5]);
      context.lineWidth = 0.8;
      context.strokeStyle = "rgba(204, 239, 154, 0.24)";
      for (let step = 0; step <= 100; step += 1) {
        const angle = (step / 100) * Math.PI * 2;
        const orbit = project(
          { x: Math.cos(angle) * 1.23, y: Math.sin(angle) * 0.22, z: Math.sin(angle) * 1.16 },
          rotation * 0.55,
          tiltX,
          tiltY,
          radius,
          centerX,
          centerY
        );
        if (step === 0) context.moveTo(orbit.x, orbit.y);
        else context.lineTo(orbit.x, orbit.y);
      }
      context.stroke();
      context.setLineDash([]);

      for (const [start, end] of edges) {
        const first = points[start];
        const second = points[end];
        const depth = (first.depth + second.depth) / 2;
        const alpha = depth > 0 ? 0.16 + depth * 0.2 : 0.045 + (depth + 1) * 0.035;
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.lineWidth = depth > 0 ? 0.75 : 0.5;
        context.strokeStyle = `rgba(185, 218, 132, ${alpha.toFixed(3)})`;
        context.stroke();
      }

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        if (point.depth < -0.38) continue;
        const vertex = vertices[index];
        const isSignal = (vertex.row * 7 + vertex.column * 11) % 29 === 0;
        const size = isSignal ? 2.2 : 1.05 + Math.max(0, point.depth) * 0.55;
        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fillStyle = isSignal ? "#e5bd75" : "#c7ff7b";
        if (isSignal) {
          context.shadowColor = "rgba(228, 176, 91, 0.85)";
          context.shadowBlur = 10;
        }
        context.fill();
        context.shadowBlur = 0;
      }

      context.beginPath();
      context.arc(centerX, centerY, 2, 0, Math.PI * 2);
      context.fillStyle = "rgba(240, 248, 224, 0.72)";
      context.fill();
    }

    function resize() {
      const bounds = stage.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    }

    function animate(time) {
      if (!isVisible || document.hidden || !canAnimate) {
        frame = 0;
        draw();
        return;
      }
      const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 40) : 16;
      lastFrameTime = time;
      rotation += elapsed * 0.00022;
      tiltX += (targetTiltX - tiltX) * 0.035;
      tiltY += (targetTiltY - tiltY) * 0.035;
      draw();
      frame = window.requestAnimationFrame(animate);
    }

    function startAnimation() {
      if (canAnimate && isVisible && !document.hidden && frame === 0) {
        frame = window.requestAnimationFrame(animate);
      } else {
        draw();
      }
    }

    function stopAnimation() {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrameTime = 0;
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startAnimation();
      else stopAnimation();
    });
    observer.observe(stage);
    new ResizeObserver(resize).observe(stage);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    });

    if (canAnimate) {
      stage.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = stage.getBoundingClientRect();
        targetTiltY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32;
        targetTiltX = -0.1 + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.22;
      });
      stage.addEventListener("pointerleave", () => {
        targetTiltX = -0.1;
        targetTiltY = 0;
      });
    }

    reducedMotion.addEventListener("change", (event) => {
      canAnimate = !event.matches && !isLowPower;
      if (!canAnimate) stopAnimation();
      else startAnimation();
    });

    resize();
  }

  const tiltCards = document.querySelectorAll("[data-tilt-card]");
  const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  for (const card of tiltCards) {
    card.addEventListener("pointermove", (event) => {
      if (reducedMotionPreference.matches || event.pointerType !== "mouse") return;
      const bounds = card.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-vertical * 5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(horizontal * 6).toFixed(2)}deg`);
      card.style.setProperty("--pointer-x", `${((horizontal + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--pointer-y", `${((vertical + 0.5) * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--pointer-x", "75%");
      card.style.setProperty("--pointer-y", "22%");
    });
  }

  const progressButtons = Array.from(document.querySelectorAll(".progress-step"));
  const progressCount = document.getElementById("progress-count");
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = document.getElementById("progress-track");
  const progressStatus = document.getElementById("progress-status");
  const resetButton = document.getElementById("progress-reset");
  const storageKey = "anissecurity-roadmap-progress-v1";

  if (!progressButtons.length || !progressCount || !progressFill || !progressTrack || !progressStatus || !resetButton) return;

  const completed = new Set();
  let canPersistProgress = true;

  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) {
      for (const phase of saved) {
        if (Number.isInteger(phase) && phase >= 0 && phase < progressButtons.length) completed.add(phase);
      }
    }
  } catch {
    canPersistProgress = false;
  }

  function updateProgress(message) {
    const count = completed.size;
    progressCount.textContent = `${count} of ${progressButtons.length} phases complete`;
    progressFill.style.width = `${(count / progressButtons.length) * 100}%`;
    progressTrack.setAttribute("aria-valuenow", String(count));

    for (const button of progressButtons) {
      const phase = Number(button.dataset.phase);
      const isComplete = completed.has(phase);
      button.setAttribute("aria-pressed", String(isComplete));
      const name = button.querySelector("span:nth-child(2)")?.textContent?.trim() || `phase ${phase + 1}`;
      button.setAttribute("aria-label", `${isComplete ? "Set" : "Mark"} phase ${phase + 1}, ${name}, ${isComplete ? "incomplete" : "complete"}`);
    }

    if (message) progressStatus.textContent = message;
    else if (count === progressButtons.length) progressStatus.textContent = "Every step is yours. Be proud of how far you have come.";
    else if (count > 0) progressStatus.textContent = `${count} phase${count === 1 ? "" : "s"} complete. Keep going at your own pace.`;
    else progressStatus.textContent = "Start with one small step. You have got this.";
  }

  function saveProgress() {
    if (!canPersistProgress) {
      updateProgress("Your progress is updated for this visit, but this browser is not saving it.");
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(completed).sort()));
      updateProgress();
    } catch {
      canPersistProgress = false;
      updateProgress("Your progress is updated for this visit, but this browser is not saving it.");
    }
  }

  for (const button of progressButtons) {
    button.addEventListener("click", () => {
      const phase = Number(button.dataset.phase);
      if (!Number.isInteger(phase) || phase < 0 || phase >= progressButtons.length) return;
      if (completed.has(phase)) completed.delete(phase);
      else completed.add(phase);
      saveProgress();
    });
  }

  resetButton.addEventListener("click", () => {
    completed.clear();
    if (canPersistProgress) {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        canPersistProgress = false;
      }
    }
    updateProgress(canPersistProgress ? "A fresh start. Choose one small step." : "Progress reset for this visit; browser storage is unavailable.");
  });

  updateProgress();
  if (!canPersistProgress) {
    updateProgress("Progress is ready, but this browser does not allow saving it.");
  }
})();
