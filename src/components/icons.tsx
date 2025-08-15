import type { SVGProps } from "react";

export function WeddingRingsIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        {...props}
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        >
          <path d="M12 18a6 6 0 1 1 0-12a6 6 0 0 1 0 12z"></path>
          <path d="M17.65 14.35a6 6 0 1 1-8.5-8.5"></path>
        </g>
      </svg>
    );
}

export function FlowerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12 21.5c4.694 0 8.5-3.806 8.5-8.5S16.694 4.5 12 4.5S3.5 8.306 3.5 13S7.306 21.5 12 21.5zM12 6a7 7 0 1 0 0 14a7 7 0 0 0 0-14zm0 2.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9zM12 10a3 3 0 1 0 0 6a3 3 0 0 0 0-6zm0 1.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3z"
      ></path>
    </svg>
  );
}
