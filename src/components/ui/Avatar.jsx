const colors = [
  'bg-blue-500', 'bg-green-500', 'bg-amber-500', 'bg-purple-500',
  'bg-pink-500', 'bg-teal-500', 'bg-indigo-500', 'bg-rose-500',
];

export default function Avatar({ name, size = 'sm' }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const colorIdx = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % colors.length;
  const sz = size === 'lg' ? 'w-10 h-10 text-sm' : 'w-6 h-6 text-[10px]';
  return (
    <div className={`${sz} ${colors[colorIdx]} rounded-full flex items-center justify-center text-white font-medium shrink-0`}>
      {initials}
    </div>
  );
}
