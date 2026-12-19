import { ComparisonSlider } from "../components/comparison-slider.tsx";

const Box = ({ label, from, to }) => (
  <div className="flex h-[220px] w-[min(460px,90vw)] items-center justify-center bg-gradient-to-br" style={{ ["--tw-gradient-from"]: from, ["--tw-gradient-to"]: to }}>
    <span className="text-lg font-semibold text-white">{label}</span>
  </div>
);

export function Demo() {
  return (
    <ComparisonSlider
      label="对比"
      before={<Box label="改造前" from="#1e3a8a" to="#0f172a" />}
      after={<Box label="改造后" from="#be185d" to="#111827" />}
    />
  );
}
