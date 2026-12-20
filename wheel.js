(() => {
  const elements = window.WHEEL_ELEMENTS;
  const target = window.WHEEL_TARGET;
  const rotor = document.getElementById("wheel-rotor");
  const svg = document.getElementById("wheel");
  const button = document.getElementById("spin-button");
  const result = document.getElementById("result");
  const namespace = "http://www.w3.org/2000/svg";
  const colors = [
    "#f87171",
    "#fb923c",
    "#fbbf24",
    "#a3e635",
    "#34d399",
    "#22d3ee",
    "#60a5fa",
    "#a78bfa",
    "#f472b6",
    "#fb7185"
  ];
  const center = 200;
  const radius = 180;
  let currentRotation = 0;
  let spinning = false;

  function showError(message) {
    result.textContent = message;
    result.classList.add("error");
    button.disabled = true;
  }

  if (
    !Array.isArray(elements) ||
    elements.length === 0 ||
    elements.length > 10 ||
    elements.some((element) => typeof element !== "string" || element.trim() === "")
  ) {
    showError("Configure 1–10 non-empty elements in wheel-elements.js.");
    return;
  }

  if (typeof target !== "string" || !elements.includes(target)) {
    showError("Set WHEEL_TARGET to one of the configured elements.");
    return;
  }

  const targetIndex = elements.indexOf(target);
  const segmentAngle = 360 / elements.length;

  function point(angle, distance) {
    const radians = angle * Math.PI / 180;
    return {
      x: center + distance * Math.sin(radians),
      y: center - distance * Math.cos(radians)
    };
  }

  function makeSvg(name, attributes) {
    const node = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function addSegment(startAngle, endAngle, index) {
    const start = point(startAngle, radius);
    const end = point(endAngle, radius);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    const path = makeSvg("path", {
      d: `M ${center} ${center} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`,
      fill: colors[index % colors.length],
      stroke: "#0f172a",
      "stroke-width": "2"
    });
    svg.appendChild(path);
  }

  function addLabel(element, angle) {
    const labelPosition = point(angle, radius + 12);
    const flip = angle > 180;
    const rotation = angle + (flip ? 90 : -90);
    const label = makeSvg("text", {
      x: labelPosition.x,
      y: labelPosition.y,
      transform: `rotate(${rotation} ${labelPosition.x} ${labelPosition.y})`,
      fill: "#f8fafc",
      stroke: "#0f172a",
      "stroke-width": "2",
      "paint-order": "stroke",
      "text-anchor": flip ? "start" : "end",
      "dominant-baseline": "middle",
      "font-size": elements.length > 6 ? "15" : "20",
      "font-weight": "700",
      "pointer-events": "none"
    });
    label.textContent = element;
    svg.appendChild(label);
  }

  if (elements.length === 1) {
    svg.appendChild(makeSvg("circle", {
      cx: center,
      cy: center,
      r: radius,
      fill: colors[0],
      stroke: "#0f172a",
      "stroke-width": "2"
    }));
  } else {
    elements.forEach((element, index) => {
      addSegment(index * segmentAngle, (index + 1) * segmentAngle, index);
    });
  }

  elements.forEach((element, index) => {
    addLabel(element, (index + 0.5) * segmentAngle);
  });

  svg.setAttribute("aria-label", `Wheel with ${elements.length} elements. Target: ${target}`);
  result.textContent = `Target: ${target}`;

  button.addEventListener("click", () => {
    if (spinning) {
      return;
    }

    spinning = true;
    button.disabled = true;
    result.textContent = "Spinning…";

    const targetCenter = (targetIndex + 0.5) * segmentAngle;
    const desiredModulo = (360 - (targetCenter % 360)) % 360;
    const currentModulo = ((currentRotation % 360) + 360) % 360;
    const alignment = (desiredModulo - currentModulo + 360) % 360;
    currentRotation += 6 * 360 + alignment;
    rotor.style.transform = `rotate(${currentRotation}deg)`;

    window.setTimeout(() => {
      spinning = false;
      button.disabled = false;
      result.textContent = `Today's doomsday scenario is: ${target}`;
    }, 4100);
  });
})();
