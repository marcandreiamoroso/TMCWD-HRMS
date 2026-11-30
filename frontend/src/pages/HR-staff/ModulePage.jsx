function ModulePage({ title }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>

      <p className="text-sm text-slate-500 mt-1">
        Manage and view {title.toLowerCase()} information.
      </p>

      <div className="mt-6 bg-white rounded-xl border border-slate-200 p-8">
        <p className="text-slate-500 text-sm">
          This module is currently under development.
        </p>
      </div>
    </div>
  );
}

export default ModulePage;
