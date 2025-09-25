"use client";

export default function HelloComponent() {
  return (
    <div className="relative my-6 flex w-96 flex-col rounded-lg border border-slate-200 bg-white shadow-xs">
      <div className="p-4">
        <h6 className="mb-2 text-xl font-semibold text-slate-800">
          Website Review Check
        </h6>
        <p className="leading-normal font-light text-slate-600">
          The place is close to Barceloneta Beach and bus stop just 2 min by
          walk and near to &quot;Naviglio&quot; where you can enjoy the main
          night life in Barcelona.
        </p>
      </div>
      <div className="mt-2 px-4 pt-0 pb-4">
        <button
          className="rounded-md border border-transparent bg-slate-800 px-4 py-2 text-center text-sm text-white shadow-md transition-all hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
        >
          Read more
        </button>
      </div>
    </div>
  );
}
