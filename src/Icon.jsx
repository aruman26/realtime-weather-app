const CLOUD = '<path d="M7 15h10.5a3.5 3.5 0 0 0 .4-6.98A5.5 5.5 0 0 0 7.3 6.8 4.2 4.2 0 0 0 7 15z"/>';

const PATHS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  partly: '<circle cx="8" cy="8" r="3"/><path d="M8 1.5v1M1.5 8h1M3.4 3.4l.7.7M12.6 3.4l-.7.7"/><path d="M8 20h9.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.3 12.3 3.9 3.9 0 0 0 8 20z"/>',
  cloud: '<path d="M7 19h10.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.4 10.3 4.4 4.4 0 0 0 7 19z"/>',
  fog: CLOUD + '<path d="M4 18h16M7 21h10"/>',
  rain: CLOUD + '<path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  snow: CLOUD + '<path d="M8 18.5v.01M12 20.5v.01M16 18.5v.01M10 21v.01M14 18v.01"/>',
  storm: CLOUD + '<path d="M12.5 15L10 18.5h3.5L11 22"/>',
};

export function iconName(id) {
  if (id >= 200 && id < 300) return "storm";
  if (id >= 300 && id < 600) return "rain";
  if (id >= 600 && id < 700) return "snow";
  if (id >= 700 && id < 800) return "fog";
  if (id === 800) return "sun";
  if (id <= 802) return "partly";
  return "cloud";
}

export default function Icon({ id }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PATHS[iconName(id)] }} />;
}
