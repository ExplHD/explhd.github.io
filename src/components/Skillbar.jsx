export default function SkillBar({ name, percentage, colorClass }) {
  return (
    <div className="space-y-2">
      {/* Label Nama Skill & Persentase */}
      <div className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
        <span>{name}</span>
        <span>{percentage}%</span>
      </div>
      
      {/* Track Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
        {/* Fill Progress Bar dengan warna gradasi dinamis */}
        <div 
          className={`${colorClass} h-full rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}