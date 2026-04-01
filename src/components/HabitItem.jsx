import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(habit);

  const today = new Date().toISOString().split("T")[0]; 
  const isDoneToday = habit.completedDates.includes(today);
  const streak = getStreak(habit.completedDates);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 transition-all">
      {editing ? (
        <div className="flex gap-2">
          <input
            className="flex-1 border border-slate-300 rounded px-2 py-1 text-sm"
            value={editData.name || ""}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
          />
          <button onClick={handleSave} className="bg-indigo-600 text-white px-3 py-1 rounded text-sm">Save</button>
        </div>
      ) : (
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">
                {habit.category || "General"}
              </span>
              <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {habit.priority || "Medium"}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-slate-800 font-medium text-sm flex items-center gap-1">
                {streak} <span className="text-orange-500 text-xs">^^</span>
              </span>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider">Streak</span>
            </div>
          </div>

          <h3 className="text-lg text-slate-800 mb-4">{habit.name}</h3>

          <div className="flex justify-between items-center mt-auto">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Goal</p>
              <p className="text-xs text-slate-600 font-medium">
                {habit.goalValue || 0} {habit.unit ? habit.unit.toLowerCase() : "mins"}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setEditing(true)}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
              >
                Edit
              </button>
              <button 
                onClick={() => deleteHabit(habit.id)}
                className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors"
              >
                Delete
              </button>
              <button 
                onClick={() => toggleHabit(habit.id)}
                className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                  isDoneToday 
                    ? "bg-slate-100 text-slate-600 border border-slate-200" 
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {isDoneToday ? "Completed" : "Complete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitItem;