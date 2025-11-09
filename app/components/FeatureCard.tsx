type Props = {
  title: string;
  desc: string;
  emoji: string;
};

export default function FeatureCard({ title, desc, emoji }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
      <div className="text-3xl">{emoji}</div>
      <div className="mt-3 font-bold text-gray-900">{title}</div>
      <div className="mt-1 text-gray-600 text-sm leading-6">{desc}</div>
    </div>
  );
}



