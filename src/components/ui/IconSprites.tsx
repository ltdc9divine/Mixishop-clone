/** Shared SVG icon sprite — matches original MixiShop theme symbols */
export default function IconSprites() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }} aria-hidden="true">
      <defs>
        <symbol
          className="icon icon-arrow"
          id="icon-arrow"
          viewBox="0 0 490.8 490.8"
          aria-hidden="true"
          focusable="false"
          role="presentation"
        >
          <path
            d="M135.685 3.128c-4.237-4.093-10.99-3.975-15.083.262-3.992 4.134-3.992 10.687 0 14.82l227.115 227.136-227.136 227.115c-4.237 4.093-4.354 10.845-.262 15.083 4.093 4.237 10.845 4.354 15.083.262.089-.086.176-.173.262-.262l234.667-234.667c4.164-4.165 4.164-10.917 0-15.083L135.685 3.128z"
            fill="currentColor"
          />
        </symbol>
      </defs>
    </svg>
  );
}

export function IconArrow({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 490.8 490.8"
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M135.685 3.128c-4.237-4.093-10.99-3.975-15.083.262-3.992 4.134-3.992 10.687 0 14.82l227.115 227.136-227.136 227.115c-4.237 4.093-4.354 10.845-.262 15.083 4.093 4.237 10.845 4.354 15.083.262.089-.086.176-.173.262-.262l234.667-234.667c4.164-4.165 4.164-10.917 0-15.083L135.685 3.128z"
        fill="currentColor"
      />
    </svg>
  );
}
