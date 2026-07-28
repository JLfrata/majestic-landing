type HorizonDividerProps = {
  tone?: "linen" | "teal";
  flip?: boolean;
};

/**
 * Elemento de assinatura da página: uma linha de horizonte ondulada que remete
 * ao encontro do mar com a areia em Florianópolis, e simbolicamente ao
 * equilíbrio entre os cuidados de estética, corpo e mente oferecidos pela
 * clínica. Reaparece (em variações) entre as seções, como um fio condutor.
 */
export default function HorizonDivider({
  tone = "linen",
  flip = false,
}: HorizonDividerProps) {
  const strokeSoft = tone === "linen" ? "#C7BEAC" : "#2C5049";
  const strokeMid = tone === "linen" ? "#A9B8A6" : "#7C9186";
  const strokeStrong = tone === "linen" ? "#B08D57" : "#C9AC7C";

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="h-10 w-full md:h-14"
      >
        <path
          d="M0 40 C 150 10, 300 55, 450 30 C 600 10, 750 50, 900 28 C 1000 14, 1100 40, 1200 25"
          fill="none"
          stroke={strokeSoft}
          strokeWidth="1.5"
          opacity="0.6"
        />
        <path
          d="M0 30 C 180 5, 320 45, 480 22 C 620 4, 760 40, 920 20 C 1020 8, 1110 30, 1200 16"
          fill="none"
          stroke={strokeMid}
          strokeWidth="1.5"
          opacity="0.8"
        />
        <path
          d="M0 20 C 200 45, 340 2, 500 24 C 650 44, 780 6, 940 22 C 1030 32, 1120 12, 1200 22"
          fill="none"
          stroke={strokeStrong}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
