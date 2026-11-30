/**
 * Latar belakang taman buku cerita 2D dekoratif.
 * Menggunakan aria-hidden karena murni visual pendukung suasana.
 */
export function StorybookBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Matahari lembut */}
      <svg
        className="absolute top-3 right-4 sm:top-5 sm:right-10 w-20 h-20 sm:w-28 sm:h-28 opacity-90 anim-float"
        viewBox="0 0 120 120"
      >
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="#FDE047"
          stroke="#F59E0B"
          strokeWidth="4"
        />
      </svg>

      {/* Awan */}
      <svg
        className="absolute top-8 left-4 sm:left-16 w-32 sm:w-44 opacity-85 anim-cloud"
        viewBox="0 0 200 90"
      >
        <path
          d="M35 72 H165 C180 72 190 61 190 48 C190 36 181 27 169 26 C165 11 150 4 134 9 C125 2 108 3 100 14 C86 6 66 13 61 28 C44 26 28 38 28 53 C28 64 30 72 35 72 Z"
          fill="#FFFFFF"
          stroke="#BAE6FD"
          strokeWidth="3"
        />
      </svg>

      {/* Bukit hijau */}
      <svg
        className="absolute bottom-0 left-0 w-full h-36 sm:h-48"
        preserveAspectRatio="none"
        viewBox="0 0 1440 240"
      >
        <path
          d="M0,120 Q360,40 720,115 T1440,95 L1440,240 L0,240 Z"
          fill="#86EFAC"
        />
        <path
          d="M0,165 Q420,95 880,165 T1440,145 L1440,240 L0,240 Z"
          fill="#4ADE80"
        />
      </svg>
    </div>
  );
}
