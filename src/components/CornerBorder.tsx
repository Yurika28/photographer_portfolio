type Props = {
  color?: string;
  size?: string;
};

export default function CornerBorder({
  color = "border-black",
  size = "w-4 h-4",
}: Props) {
  return (
    <>
      <div className={`absolute top-0 left-0 ${size} border-t-2 border-l-2 ${color}`} />
      <div className={`absolute bottom-0 left-0 ${size} border-b-2 border-l-2 ${color}`} />
      <div className={`absolute top-0 right-0 ${size} border-t-2 border-r-2 ${color}`} />
      <div className={`absolute bottom-0 right-0 ${size} border-b-2 border-r-2 ${color}`} />
    </>
  );
}
