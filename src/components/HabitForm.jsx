import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const HabitForm = () => {
  const { addHabit } = useHabit();
  const { register, handleSubmit, reset } = useForm();

  const onCommit = (values) => {
    addHabit(values);
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onCommit)} className="space-y-4">
      <div>
        <label className="block text-xs text-slate-600 mb-1">Habit Name</label>
        <input
          {...register("name", { required: true })}
          placeholder="e.g. Morning Exercise"
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Daily Goal</label>
          <input
            {...register("goalValue")}
            defaultValue="30"
            type="number"
            className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Unit</label>
          <select
            {...register("unit")}
            className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500 bg-white"
          >
            <option value="Minutes">Minutes</option>
            <option value="Pages">Pages</option>
            <option value="Times">Times</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Start Date</label>
          <input
            {...register("startDate")}
            type="date"
            defaultValue="2026-04-01"
            className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Category</label>
          <select
            {...register("category")}
            className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500 bg-white"
          >
            <option value="Mindset">Mindset</option>
            <option value="Health">Health</option>
            <option value="Productivity">Productivity</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs text-slate-600 mb-1">Motivation</label>
        <textarea
          {...register("motivation")}
          placeholder="Why is this important to you?"
          rows="3"
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-indigo-500 resize-none"
        ></textarea>
      </div>

      <div>
        <label className="block text-xs text-slate-600 mb-2">Priority Level</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="radio" value="Low" {...register("priority")} className="accent-indigo-600" /> Low
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="radio" value="Medium" {...register("priority")} className="accent-indigo-600" /> Medium
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="radio" value="High" {...register("priority")} className="accent-indigo-600" /> High
          </label>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-md transition-colors"
        >
          Create Habit
        </button>
      </div>
    </form>
  );
};

export default HabitForm;