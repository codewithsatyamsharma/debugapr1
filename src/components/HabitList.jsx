import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll } = useHabit();

  if (!habits || habits.length === 0) {
    return (
      <div className="text-slate-500 text-center py-10 text-sm">
        No active habits yet. Create one to get started!
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];
  const completedToday = habits.filter((elem) =>
    elem.completedDates.includes(today)
  ).length;

  const progressPercent = Math.round((completedToday / habits.length) * 100);

  const topCategory = habits.reduce((acc, h) => {
    if (h.category) {
      acc[h.category] = (acc[h.category] || 0) + 1;
    }
    return acc;
  }, {});

  const mainFocus = Object.keys(topCategory).length > 0
    ? Object.keys(topCategory).reduce((a, b) =>
        topCategory[a] > topCategory[b] ? a : b
      )
    : "None";

  const highPriorityCount = habits.filter(h => h.priority === "High").length;

  const visibleHabits = showAll ? habits : habits.slice(0, 3);

  return (
    <div className="max-w-xl mx-auto pb-20">
      
      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Daily Progress
        </p>
        <div className="flex justify-between items-end mb-3">
          <h2 className="text-2xl font-semibold text-slate-800">Keep going</h2>
          <span className="text-slate-500 text-sm font-medium">{completedToday} / {habits.length}</span>
        </div>
        
        <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
          <div 
            className="bg-indigo-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Focus</p>
            <p className="text-sm text-slate-700 font-medium">{mainFocus}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Priority</p>
            <p className="text-sm text-slate-700 font-medium">{highPriorityCount} High Tasks</p>
          </div>
        </div>
      </div>

      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
        Your Routine
      </h3>

      <div className="space-y-3">
        {visibleHabits.map((habit) => (
          <HabitItem key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
};

export default HabitList;