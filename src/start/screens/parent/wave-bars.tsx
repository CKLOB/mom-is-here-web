import { View } from '../../rn';

export function WaveBars({ heights }: { heights: number[] }) {
  return (
    <>
      {heights.map((h, i) => (
        <View key={i} className="w-1.5 rounded-chip bg-accent" style={{ height: h }} />
      ))}
    </>
  );
}
