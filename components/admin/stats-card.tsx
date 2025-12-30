interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  accentColor?: 'blue' | 'green' | 'yellow' | 'red';
}

const accentColors = {
  blue: 'border-blue-200 bg-blue-50',
  green: 'border-green-200 bg-green-50',
  yellow: 'border-yellow-200 bg-yellow-50',
  red: 'border-red-200 bg-red-50',
};

export default function StatsCard({
  title,
  value,
  description,
  accentColor = 'blue',
}: StatsCardProps) {
  return (
    <div
      className={`rounded-xl bg-white border ${accentColors[accentColor]} p-6 shadow-sm flex flex-col gap-1`}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-blue-500">
        {title}
      </p>
      <p className="text-2xl font-semibold text-blue-900">{value}</p>
      {description && (
        <p className="text-xs text-blue-500 mt-1">{description}</p>
      )}
    </div>
  );
}

