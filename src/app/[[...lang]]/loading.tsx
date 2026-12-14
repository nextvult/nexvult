// Shown instantly while a route (e.g. language switch) is being prepared. Same N mark as the splash.
export default function Loading() {
  return (
    <div className="nx-route-loading" role="status" aria-label="Loading">
      <svg viewBox="0 0 112 96" fill="none" className="nx-loader-logo" aria-hidden="true">
        <path
          className="nx-loader-arch"
          pathLength={1}
          d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
        />
        <path className="nx-loader-blade" d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" />
      </svg>
    </div>
  );
}
