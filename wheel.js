(() => {
  const elements = window.WHEEL_ELEMENTS;
  const target = window.WHEEL_TARGET;
  const rotor = document.getElementById("wheel-rotor");
  const svg = document.getElementById("wheel");
  const button = document.getElementById("spin-button");
  const result = document.getElementById("result");
  const resultPanel = document.getElementById("result-panel");
  const resultDescription = document.getElementById("result-description");
  const resultReference = document.getElementById("result-reference");
  const honorableMentions = document.getElementById("honorable-mentions");
  const honorableMentionsBody = document.getElementById("honorable-mentions-body");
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
    resultPanel.hidden = false;
    resultDescription.hidden = true;
    resultReference.hidden = true;
    honorableMentions.hidden = true;
    button.disabled = true;
  }

  if (
    !Array.isArray(elements) ||
    elements.length === 0 ||
    elements.length > 10 ||
    elements.some((element) =>
      typeof element !== "object" ||
      element === null ||
      typeof element.label !== "string" ||
      element.label.trim() === "" ||
      typeof element.description !== "string" ||
      element.description.trim() === "" ||
      typeof element.reference !== "string" ||
      element.reference.trim() === ""
    )
  ) {
    showError("Configure 1–10 elements with labels, descriptions, and references in wheel-elements.js.");
    return;
  }

  if (typeof target !== "string") {
    showError("Set WHEEL_TARGET to one of the configured element labels.");
    return;
  }

  const targetIndex = elements.findIndex((element) => element.label === target);
  if (targetIndex === -1) {
    showError("Set WHEEL_TARGET to one of the configured element labels.");
    return;
  }

  const targetElement = elements[targetIndex];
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
    const labelPosition = point(angle, 110);
    const flip = angle > 90 && angle < 270;
    const rotation = angle + 90 + (flip ? 180 : 0);
    const label = makeSvg("text", {
      x: labelPosition.x,
      y: labelPosition.y,
      transform: `rotate(${rotation} ${labelPosition.x} ${labelPosition.y})`,
      fill: "#0f172a",
      "text-anchor": "middle",
      "dominant-baseline": "middle",
      "font-size": elements.length > 6 ? "15" : "20",
      "font-weight": "700",
      "pointer-events": "none"
    });
    label.textContent = element.label;
    svg.appendChild(label);
  }

  function makeReferenceLink(element) {
    const link = document.createElement("a");
    link.href = element.reference;
    link.textContent = "Reference";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "reference-link";
    link.setAttribute("aria-label", `Reference for ${element.label}`);
    return link;
  }

  function showHonorableMentions() {
    honorableMentionsBody.textContent = "";
    elements.forEach((element, index) => {
      if (index === targetIndex) {
        return;
      }

      const row = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = element.label;
      const description = document.createElement("td");
      const descriptionText = document.createElement("span");
      descriptionText.textContent = element.description;
      description.appendChild(descriptionText);
      description.appendChild(makeReferenceLink(element));
      row.appendChild(label);
      row.appendChild(description);
      honorableMentionsBody.appendChild(row);
    });
    honorableMentions.hidden = false;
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

  svg.setAttribute("aria-label", `Wheel with ${elements.length} elements`);

  button.addEventListener("click", () => {
    if (spinning) {
      return;
    }

    spinning = true;
    button.disabled = true;
    result.textContent = "Spinning…";
    resultPanel.hidden = false;
    resultDescription.hidden = true;
    resultReference.hidden = true;
    resultReference.textContent = "";
    honorableMentions.hidden = true;

    const targetCenter = (targetIndex + 0.5) * segmentAngle;
    const desiredModulo = (360 - (targetCenter % 360)) % 360;
    const currentModulo = ((currentRotation % 360) + 360) % 360;
    const alignment = (desiredModulo - currentModulo + 360) % 360;
    currentRotation += 6 * 360 + alignment;
    rotor.style.transform = `rotate(${currentRotation}deg)`;

    window.setTimeout(() => {
      spinning = false;
      button.disabled = false;
      result.textContent = `Today's Doomsday scenario is: ${targetElement.label}`;
      resultDescription.textContent = targetElement.description;
      resultDescription.hidden = false;
      resultReference.textContent = "";
      resultReference.appendChild(makeReferenceLink(targetElement));
      resultReference.hidden = false;
      showHonorableMentions();
    }, 4100);
  });
})();
