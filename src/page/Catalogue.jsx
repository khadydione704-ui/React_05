import { useState } from "react";
import Details from "./Details";

export default function Catalogue() {

  const [articles, setArticles] = useState([
    {id: 1, nom: "Ordinateur Portable Pro 14", categorie: "Informatique", prix: 450000, description: "Processeur rapide, 16 Go de RAM et SSD 512 Go. Idéal pour le développement."},
    {id: 2, nom: "Écran IPS 27 pouces", categorie: "Périphériques", prix: 135000, description: "Écran IPS haute résolution de 27 pouces."},
    {id: 3, nom: "Clavier Mécanique Sans Fil", categorie: "Accessoires", prix: 45000, description: "Clavier mécanique sans fil."}
  ]);

  const [articleSelectionne, setArticleSelectionne] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("");
  const [prix, setPrix] = useState("");
  const [description, setDescription] = useState("");

  function ajouterArticle(e) {
    e.preventDefault();
    const nouvelArticle = {
      id: Date.now(),
      nom: nom,
      categorie: categorie,
      prix: Number(prix),
      description: description
    };

    setArticles([...articles, nouvelArticle]);
    setNom("");
    setCategorie("");
    setPrix("");
    setDescription("");
    setAfficherFormulaire(false);
  }

  // Afficher les détails
  if (articleSelectionne !== null) {
    return (
      <Details
        article={articleSelectionne}
        retour={() => setArticleSelectionne(null)}
      />
    );
  }

  // Afficher le formulaire
  if (afficherFormulaire) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <h1 className="text-xl font-bold text-slate-900 mb-5">
          Ajouter un nouvel article
        </h1>
        <form onSubmit={ajouterArticle}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Nom de l'article
            </label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Ex: Souris"
              required
              className="w-full border border-slate-300 rounded p-2 text-sm"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Catégorie
            </label>

            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              required
              className="w-full border border-slate-300 rounded p-2 text-sm"
            >

              <option value="Informatique">Informatique</option>
              <option value="Périphériques">Périphériques</option>
              <option value="Accessoires">Accessoires</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Prix (en FCFA)
            </label>

            <input
              type="number"
              min="1"
              value={prix}
              onChange={(e) => setPrix(e.target.value)}
              placeholder="Ex: 15000"
              required
              className="w-full border border-slate-300 rounded p-2 text-sm"
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Caractéristiques principales..."
              required
              rows="3"
              className="w-full border border-slate-300 rounded p-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={() => setAfficherFormulaire(false)}
              className="text-sm text-slate-600 px-3 py-2"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded"
            >
              Enregistrer l'article
            </button>

          </div>

        </form>

      </div>
    );
  }

  // Afficher le catalogue
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Notre Catalogue
        </h1>
        <button
          onClick={() => setAfficherFormulaire(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded"
        >
          + Nouvel article
        </button>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

        {articles.map((article) => (

          <div
            key={article.id}
            className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm"
          >

            <p className="text-xs font-semibold text-emerald-600 mb-2 uppercase">
              {article.categorie}
            </p>

            <h2 className="text-sm font-bold text-slate-800 mb-2">
              {article.nom}
            </h2>

            <p className="text-xs text-slate-600 mb-4">
              {article.prix.toLocaleString("fr-FR")} FCFA
            </p>

<button
  onClick={() => setArticleSelectionne(article)}
  className="w-full bg-slate-900 hover:bg-emerald-600 text-white text-xs py-2 rounded transition duration-300"
>
  Voir les détails
</button>

          </div>

        ))}

      </div>

    </div>
  );
}
