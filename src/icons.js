export function importIcons(fileName, imageDiv, weatherCondition, dimension1, dimension2) {
    import (`./assets/WeatherIcons-main/SVG/2nd Set - Color/${fileName}.svg`).then((module) => {
    let icon = new Image(dimension1, dimension2);
    icon.src = module.default;
    icon.alt = `An icon depicting ${weatherCondition} weather.`;
    icon.classList.add("icon");
    imageDiv.appendChild(icon);
    });
}