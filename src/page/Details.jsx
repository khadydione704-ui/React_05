export default function Details({ article, retour }) {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900 mb-2">
        {article.nom}
      </h1>
      <p className="text-sm font-semibold text-emerald-600 mb-5">
        {article.prix.toLocaleString("fr-FR")} FCFA
      </p>
      <p className="text-sm text-slate-600 mb-5">
        {article.description}
      </p>
      <button
        onClick={retour}
        className="text-sm text-slate-700 hover:text-emerald-600"
      >
        ← Retour au catalogue
      </button>
    </div>
  );
}
