import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#060806',
        }}
      >
        <svg width="108" height="93" viewBox="0 0 112 96" fill="none">
          <path
            d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
            fill="#F4F6F1"
          />
          <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" fill="#B5FF1D" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
