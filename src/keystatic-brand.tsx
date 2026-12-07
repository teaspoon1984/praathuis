// The house logo from the site, shown next to "Praathuis" in the editor's top-left corner.
// The editor's colours and font are in public/keystatic-theme.css.
export function BrandMark({ colorScheme }: { colorScheme: 'light' | 'dark' }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="66 5 69 68"
      aria-hidden="true"
      fill={colorScheme === 'dark' ? '#f7dcd4' : '#3a3330'}
    >
      <polygon points="100.554,5.126 66.21,43.151 100.554,43.151 134.899,43.151" />
      <rect x="73.995" y="38.665" width="5.282" height="34.343" />
      <rect x="121.219" y="38.665" width="5.282" height="34.343" />
      <rect x="85.222" y="49.091" width="30.051" height="23.918" />
    </svg>
  );
}
