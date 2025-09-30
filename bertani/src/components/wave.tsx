import React from "react";

const Wave = () => {
  return (
    <div className={`relative w-full  h-1/4  flex flex-col`}>
      <div className="h-full">
        <svg
          className="waves top-0 p-0 m-0"
          viewBox="0 0 2 1"
          preserveAspectRatio="none"
          width="100%"
        >
          <defs>
            <path
              id="w"
              d="
                            m0 1v-.5
                            q.5.5 1 0
                            t1 0 1 0 1 0
                            v1z"
            />
          </defs>
            <g>
            <use className="wave-item" href="#w" y=".0" fill="#1e5238" />
            <use className="wave-item" href="#w" y=".1" fill="#238a5e" />
            <use className="wave-item" href="#w" y=".2" fill="#2db47c" />
            </g>
        </svg>
      </div>

      <style jsx>{`
        .wave-item {
          animation: move-forever 2s linear infinite;
        }

        .wave-item:nth-of-type(2) {
          animation-duration: 2.5s;
          animation-delay: -1.5s;
        }

        .wave-item:nth-of-type(1) {
          animation-duration: 5s;
        }

        @keyframes move-forever {
          0% {
            transform: translate(-2px, 0);
          }
          100% {
            transform: translate(0px, 0);
          }
        }

        .waves {
          width: 100%;
          height: 100%;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default Wave;
