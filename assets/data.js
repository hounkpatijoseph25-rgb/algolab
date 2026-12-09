function code(src) {
  const esc = src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return '<pre class="code"><code>' + esc + "</code></pre>";
}

const CHAPTERS = [
  {
    id: "tad",
    num: 1,
    title: "Type abstrait & structure de données",
    tag: "Fondations",
    color: "#6d5efc",
    blurb: "Comprendre la différence entre le « quoi » (le TAD) et le « comment » (la structure).",
    content: `
<h2>Le type abstrait de données (TAD)</h2>
<p>Un <strong>type abstrait de données</strong> est une <strong>spécification mathématique</strong> : il décrit un ensemble de données et les opérations qu'on peut faire dessus, <strong>sans dire comment</strong> elles sont stockées ni réalisées.</p>
<p>Autrement dit, le TAD répond à la question <strong>« quoi ? »</strong> : quelles données, quelles opérations, avec quelle complexité attendue. Il ne dit rien sur le <strong>« comment »</strong>.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Le TAD, c'est la <em>commande au restaurant</em> : « je veux une pizza ». Tu décris le résultat attendu. La structure de données, c'est la <em>cuisine</em> : au feu de bois ou au four électrique ? Le client s'en fiche, tant que la pizza arrive. Le TAD = la commande. La structure = la recette technique.</div>

<h2>La structure de données</h2>
<p>Une <strong>structure de données</strong> est une <strong>manière concrète d'organiser</strong> les données en mémoire pour les traiter facilement : créer, stocker, accéder, extraire, supprimer.</p>
<p>Exemple : la <strong>liste chaînée</strong> est une structure de données qui permet de <strong>réaliser</strong> le TAD « liste ».</p>

<table>
  <thead><tr><th>Type abstrait (TAD)</th><th>Structure de données possible</th></tr></thead>
  <tbody>
    <tr><td>Liste</td><td>Tableau, liste chaînée, liste doublement chaînée</td></tr>
    <tr><td>File (FIFO)</td><td>Tableau circulaire, liste chaînée</td></tr>
    <tr><td>Pile (LIFO)</td><td>Tableau, liste chaînée</td></tr>
    <tr><td>Ensemble</td><td>Table de hachage, arbre binaire de recherche</td></tr>
  </tbody>
</table>

<div class="callout tip"><strong>La règle d'or</strong><br/>TAD = <strong>abstraction / spécification</strong> (le <em>quoi</em>).<br/>Structure = <strong>réalisation / implémentation</strong> (le <em>comment</em>).<br/>Le rapport entre les deux est celui entre la <strong>théorie</strong> et la <strong>pratique</strong>.</div>

<h2>Comment choisir une structure ?</h2>
<p>Le choix dépend de :</p>
<ul>
  <li>le TAD à représenter (liste, file, ensemble…),</li>
  <li>les <strong>contraintes</strong> (taille fixe ou variable, mémoire disponible),</li>
  <li>les <strong>objectifs</strong> (accès rapide ? insertion rapide ? parcours ordonné ?).</li>
</ul>
<p>C'est pour cela qu'on mesure la performance avec la <strong>complexité</strong> (chapitre suivant).</p>

<div class="callout"><strong>À retenir</strong><br/>Un TAD ne dépend d'aucun langage. Une même abstraction (ex. « liste ») peut être concrétisée de plusieurs façons, chacune avec ses avantages et inconvénients.</div>
`
  },
  {
    id: "complexite",
    num: 2,
    title: "Complexité algorithmique (Big O)",
    tag: "Fondations",
    color: "#12b5a5",
    blurb: "Mesurer le coût d'un algorithme et comparer les solutions possibles.",
    content: `
<h2>Qu'est-ce que la complexité ?</h2>
<p>La <strong>complexité</strong> mesure la quantité de ressources (surtout le <strong>temps</strong>) nécessaire à un algorithme en fonction de la taille <code>n</code> des données d'entrée. On utilise la notation <strong>Grand O</strong> : <code>O(f(n))</code>.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Chercher un nom dans un annuaire :<br/>• <strong>feuilleter page par page</strong> = <code>O(n)</code> (le temps grandit avec le nombre de pages) ;<br/>• <strong>ouvrir au milieu puis réduire</strong> = <code>O(log n)</code> (on divise par 2 à chaque fois) ;<br/>• <strong>lire la 1re page</strong> = <code>O(1)</code> (toujours pareil, peu importe la taille).</div>

<h2>Les complexités à connaître</h2>
<table>
  <thead><tr><th>Notation</th><th>Nom</th><th>Exemple concret</th><th>n = 1 000 000</th></tr></thead>
  <tbody>
    <tr><td><code>O(1)</code></td><td>constant</td><td>accéder à <code>tab[i]</code></td><td>1 opération</td></tr>
    <tr><td><code>O(log n)</code></td><td>logarithmique</td><td>recherche binaire</td><td>~20 opérations</td></tr>
    <tr><td><code>O(n)</code></td><td>linéaire</td><td>parcourir un tableau</td><td>1 000 000</td></tr>
    <tr><td><code>O(n log n)</code></td><td>quasi-linéaire</td><td>tri fusion / rapide</td><td>~20 000 000</td></tr>
    <tr><td><code>O(n²)</code></td><td>quadratique</td><td>tri à bulles</td><td>1 000 000 000 000</td></tr>
  </tbody>
</table>

<div class="widget" data-widget="cx"><div class="widget-title"><span class="dot"></span>Visualiser la croissance (n de 1 à 100)</div><div class="cx-bars" id="cx-bars"></div><div class="widget-msg">Plus la barre est longue, plus l'algorithme devient lent quand les données grandissent.</div></div>

<h2>Comment compter le coût ?</h2>
<p>On compte les <strong>opérations élémentaires</strong> (comparaisons, affectations, additions…) et on garde le <strong>terme dominant</strong>, en ignorant les constantes.</p>
<p>Exemple : un algorithme fait <code>3n + 5</code> opérations → on retient <code>O(n)</code>, car quand <code>n</code> devient grand, c'est le <code>n</code> qui compte.</p>
<div class="callout tip"><strong>Astuce</strong><br/>On ne cherche pas le temps exact en secondes (cela dépend de la machine). On cherche <strong>comment le temps évolue</strong> quand on double la taille des données.</div>

<div class="callout"><strong>À retenir</strong><br/><code>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²)</code>.<br/>Un algorithme en <code>O(log n)</code> est <strong>bien plus rapide</strong> qu'un <code>O(n)</code> pour de grandes données.</div>
`
  },
  {
    id: "tableaux",
    num: 3,
    title: "Les tableaux",
    tag: "Structures contiguës",
    color: "#3b82f6",
    blurb: "Stocker des éléments de même type dans des cases côte à côte en mémoire.",
    content: `
<h2>Définition</h2>
<p>Un <strong>tableau</strong> est une structure de données qui stocke des éléments de <strong>même type</strong> dans un espace mémoire <strong>contigu</strong> (des cases collées les unes aux autres).</p>
<p>Chaque case s'appelle une <strong>cellule</strong>. On accède à une cellule par le <strong>nom du tableau + un indice</strong> (son numéro de position).</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Un tableau, c'est une <strong>rangée de casiers numérotés</strong> dans un vestiaire. Tu connais le numéro du casier → tu y vas directement. Pas besoin d'ouvrir les autres casiers.</div>

<h2>Tableau statique ou dynamique ?</h2>
<table>
  <thead><tr><th></th><th>Statique</th><th>Dynamique</th></tr></thead>
  <tbody>
    <tr><td>Taille</td><td>fixe, définie à la création</td><td>variable, peut grandir/rétrécir</td></tr>
    <tr><td>Accès</td><td><code>O(1)</code></td><td>souvent <code>O(1)</code>, parfois <code>O(n)</code></td></tr>
    <tr><td>Insertion / suppression</td><td>difficile (décalage)</td><td>plus souple</td></tr>
  </tbody>
</table>

<h2>Déclaration</h2>
${code(`Tableau Note[5] en Réel
Tableau Age[10] en Entier
Tableau Nom[25] en Caractère

// La première cellule peut être 0 ou 1 selon la convention
// (dans ce cours on utilise souvent 0)`)}
<p><em>Note : l'indice 0 désigne souvent la première case car il correspond à un décalage nul en mémoire (0 case de plus).</em></p>

<h2>Lire et écrire une cellule</h2>
${code(`tab[3] <- 42          // écriture directe
Lire(tab[3])          // lecture au clavier
x <- tab[3]           // récupérer la valeur dans une variable
Ecrire(tab[3])        // afficher la valeur`)}
<div class="callout tip"><strong>Accès en O(1)</strong><br/>Comme les cases sont contiguës et qu'on connaît l'indice, l'ordinateur calcule directement l'adresse de la case : <code>adresse = début + indice × taille</code>. C'est instantané, quelle que soit la taille du tableau.</div>

<h2>Parcourir un tableau</h2>
${code(`Pour i de 0 à n-1 Faire
   Ecrire(tab[i])
FinPour`)}
<div class="widget" data-widget="array"><div class="widget-title"><span class="dot"></span>Accès magique en O(1)</div></div>

<div class="callout warn"><strong>Attention</strong><br/>Un tableau a des <strong>inconvénients</strong> : taille fixe (statique), insertion/suppression coûteuses (il faut décaler les cases), et dépendance à l'ordre physique en mémoire. Cela motive les <strong>listes chaînées</strong>.</div>
`
  },
  {
    id: "enregistrements",
    num: 4,
    title: "Les enregistrements",
    tag: "Structures contiguës",
    color: "#8b5cf6",
    blurb: "Regrouper des données de types différents (nom, âge, sexe…) dans une seule variable.",
    content: `
<h2>Définition</h2>
<p>Un <strong>enregistrement</strong> (ou structure) regroupe plusieurs données de <strong>types différents</strong> dans <strong>une seule unité</strong>. Chaque donnée s'appelle un <strong>champ</strong> et possède un nom.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Une <strong>fiche d'identité</strong> : elle contient un nom (texte), un âge (entier), une taille (réel)… des informations de natures différentes réunies dans une même fiche. Un enregistrement, c'est exactement cette fiche.</div>

<h2>Déclaration d'un type</h2>
${code(`STRUCTURE Point
   x en Entier
   y en Entier
FIN STRUCTURE

STRUCTURE Personne
   nom en Chaîne
   age en Entier
   sexe en Caractère
FIN STRUCTURE`)}
<p>On crée ensuite une <strong>variable</strong> de ce type :</p>
${code(`P1 en Personne
A  en Point`)}
<p>La variable <code>P1</code> possède alors automatiquement les champs <code>nom</code>, <code>age</code>, <code>sexe</code>.</p>

<h2>Accéder aux champs : le point « . »</h2>
${code(`P1.nom  <- "Moussa"
P1.age  <- 19
P1.sexe <- 'M'

Ecrire("Je suis ", P1.nom, ", j'ai ", P1.age, " ans")`)}
<div class="callout tip"><strong>Complexité</strong><br/>L'accès à un champ se fait en <code>O(1)</code> : l'emplacement du champ est fixe à l'intérieur de la structure.</div>

<h2>Imbriquer des enregistrements</h2>
<p>Un champ peut lui-même être un enregistrement. Exemple d'une <strong>Heure</strong> réutilisée dans un autre type :</p>
${code(`STRUCTURE Heure
   h  en Entier
   mn en Entier
   s  en Entier
FIN STRUCTURE

STRUCTURE Rendez-vous
   titre en Chaîne
   debut en Heure       // un champ de type Heure !
FIN STRUCTURE

// Accès imbriqué :
RD.debut.h  <- 14
RD.debut.mn <- 30`)}
<div class="callout"><strong>Lien avec les épreuves</strong><br/>Le contrôle 2023-2024 demande justement une structure <code>Heure</code>, puis une structure <code>Panier</code> qui contient une <code>Heure</code>. Tu vois ici exactement le mécanisme à réutiliser.</div>
`
  },
  {
    id: "recherche",
    num: 5,
    title: "La recherche : linéaire vs binaire",
    tag: "Algorithmes",
    color: "#0ea5e9",
    blurb: "Trouver une valeur dans un tableau, de la méthode simple à la méthode ultra-rapide.",
    content: `
<h2>La recherche séquentielle (linéaire)</h2>
<p>On parcourt le tableau <strong>case par case</strong>, du début à la fin, jusqu'à trouver la valeur. On s'arrête dès qu'on la trouve.</p>
${code(`FONCTION RechSeq(tab[n] en Entier, valeur en Entier)
Variables i en Entier
Début
   i <- 0
   TANT QUE i < n FAIRE
      SI tab[i] = valeur ALORS
         RETOURNER i        // trouvé, on renvoie l'indice
      FINSI
      i <- i + 1
   FINTANTQUE
   RETOURNER -1            // non trouvé
FIN`)}
<p><strong>Complexité :</strong> <code>O(n)</code> dans le pire cas (la valeur est à la fin ou absente).</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Chercher ses clés dans une pièce en ouvrant <strong>tous les tiroirs un par un</strong>. Simple, mais long si le tiroir est le dernier.</div>

<h2>La recherche binaire (dichotomique)</h2>
<p><strong>Condition indispensable : le tableau doit être TRIÉ.</strong> On regarde l'élément du <strong>milieu</strong>. S'il est trop petit, on cherche à droite ; s'il est trop grand, on cherche à gauche. On élimine ainsi <strong>la moitié</strong> à chaque étape.</p>
${code(`FONCTION RechDicho(tab[n] en Entier, valeur en Entier)
Variables debut, fin, milieu en Entier
Début
   debut <- 0
   fin   <- n - 1
   TANT QUE debut <= fin FAIRE
      milieu <- (debut + fin) DIV 2
      SI tab[milieu] = valeur ALORS
         RETOURNER milieu
      SINON SI tab[milieu] < valeur ALORS
         debut <- milieu + 1      // on cherche à droite
      SINON
         fin <- milieu - 1        // on cherche à gauche
      FINSI
   FINTANTQUE
   RETOURNER -1
FIN`)}
<p><strong>Complexité :</strong> <code>O(log n)</code>. Pour 1 000 000 d'éléments : environ <strong>20 comparaisons</strong> seulement au lieu d'un million !</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Chercher un mot dans un <strong>dictionnaire</strong> : tu ouvres au milieu, tu compares, puis tu prends la moitié gauche ou droite. Tu ne lis jamais tout le livre.</div>

<div class="widget" data-widget="search"><div class="widget-title"><span class="dot"></span>Course : linéaire vs binaire</div></div>

<h2>Comparaison</h2>
<table>
  <thead><tr><th>Critère</th><th>Séquentielle</th><th>Binaire</th></tr></thead>
  <tbody>
    <tr><td>Tableau trié requis</td><td>Non</td><td><strong>Oui</strong></td></tr>
    <tr><td>Complexité</td><td><code>O(n)</code></td><td><code>O(log n)</code></td></tr>
    <tr><td>Idéal pour</td><td>petits tableaux, non triés</td><td>grands tableaux triés</td></tr>
  </tbody>
</table>
<div class="callout warn"><strong>Piège classique</strong><br/>La recherche binaire sur un tableau <strong>non trié donne un résultat faux</strong> : elle peut éliminer la moitié qui contenait la valeur. Trie d'abord !</div>
`
  },
  {
    id: "tris",
    num: 6,
    title: "Les algorithmes de tri",
    tag: "Algorithmes",
    color: "#f59e0b",
    blurb: "Ranger un tableau dans l'ordre, du tri simple au tri rapide.",
    content: `
<h2>Pourquoi trier ?</h2>
<p><strong>Trier</strong> un tableau, c'est organiser son contenu selon un <strong>critère de comparaison</strong> (ordre croissant, décroissant…). Trier permet de :</p>
<ul>
  <li>rendre les données <strong>lisibles</strong>,</li>
  <li>rendre la <strong>recherche</strong> très rapide (recherche binaire),</li>
  <li>faciliter les suppressions/ajouts,</li>
  <li>préparer d'autres traitements.</li>
</ul>

<h2>Les principaux tris</h2>
<table>
  <thead><tr><th>Tri</th><th>Principe</th><th>Complexité moyenne</th></tr></thead>
  <tbody>
    <tr><td>Sélection</td><td>chercher le plus petit et le placer au début</td><td><code>O(n²)</code></td></tr>
    <tr><td>Insertion</td><td>insérer chaque élément à sa bonne place dans la partie déjà triée</td><td><code>O(n²)</code></td></tr>
    <tr><td>Bulles</td><td>échanger les voisins mal ordonnés, répéter</td><td><code>O(n²)</code></td></tr>
    <tr><td>Rapide (quicksort)</td><td>choisir un pivot et partitionner</td><td><code>O(n log n)</code></td></tr>
    <tr><td>Fusion (mergesort)</td><td>diviser puis fusionner deux moitiés triées</td><td><code>O(n log n)</code></td></tr>
  </tbody>
</table>

<h2>Le tri à bulles (à connaître)</h2>
<p>On compare les éléments <strong>voisins</strong> deux à deux et on les échange s'ils sont dans le mauvais ordre. Les grands éléments « remontent » comme des bulles.</p>
${code(`PROCÉDURE TriBulles(Var tab[n] en Entier)
Variables i, j, temp en Entier
Début
   POUR i de 0 à n-2 FAIRE
      POUR j de 0 à n-2-i FAIRE
         SI tab[j] > tab[j+1] ALORS
            temp <- tab[j]
            tab[j] <- tab[j+1]
            tab[j+1] <- temp
         FINSI
      FINPOUR
   FINPOUR
FIN`)}
<div class="callout tip"><strong>Pourquoi <code>n-2-i</code> ?</strong><br/>Après chaque passage, le plus grand élément est déjà à sa place à la fin. Inutile de le revérifier : on réduit la zone à chaque tour.</div>

<div class="widget" data-widget="sort"><div class="widget-title"><span class="dot"></span>Tri à bulles, pas à pas</div></div>

<div class="callout analogy"><strong>Insertion vs Sélection</strong><br/>• <strong>Insertion</strong> = ranger des cartes dans ta main : tu prends une carte et tu l'insères au bon endroit.<br/>• <strong>Sélection</strong> = choisir la plus petite carte parmi celles posées et la mettre à gauche, puis recommencer.</div>
`
  },
  {
    id: "listes",
    num: 7,
    title: "Les listes chaînées",
    tag: "Structures dynamiques",
    color: "#ec4899",
    blurb: "Une chaîne de nœuds reliés par des pointeurs : grandit et rétrécit à volonté.",
    content: `
<h2>Définition</h2>
<p>Une <strong>liste chaînée</strong> est un ensemble de <strong>nœuds</strong> reliés entre eux par des <strong>pointeurs</strong>. Chaque nœud contient :</p>
<ul>
  <li>une ou plusieurs <strong>données</strong>,</li>
  <li>un <strong>pointeur</strong> (<code>suivant</code>) vers le nœud suivant.</li>
</ul>
<p>Le dernier nœud pointe sur <code>Nil</code> (rien) : c'est la fin de la liste.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Un <strong>train</strong> : chaque wagon (nœud) transporte une marchandise (donnée) et est accroché au wagon suivant (pointeur). Pour ajouter un wagon, on ne déplace pas tout le train : on accroche simplement un wagon et on rebranche les attelages.</div>

<h2>Les structures</h2>
<p>On utilise souvent <strong>deux enregistrements</strong> : un pour le nœud, un pour la liste (qui garde juste la tête).</p>
${code(`STRUCTURE Noeud
   valeur  en Entier
   suivant en ^Noeud
FIN STRUCTURE

STRUCTURE Liste
   premier en ^Noeud
FIN STRUCTURE`)}
<p><code>^Noeud</code> signifie « pointeur vers un Noeud ». Une liste vide a <code>L.premier = Nil</code>.</p>

<h2>Parcourir la liste</h2>
${code(`FONCTION Afficher(L en Liste)
Variables p en ^Noeud
Début
   p <- L.premier
   TANT QUE p <> Nil FAIRE
      Ecrire(p^.valeur)
      p <- p^.suivant
   FINTANTQUE
FIN`)}
<p><strong>Complexité d'accès au k-ième élément :</strong> <code>O(n)</code> → il faut suivre les pointeurs un à un (contrairement au tableau qui est <code>O(1)</code>).</p>

<h2>Insérer en tête (le plus simple)</h2>
${code(`FONCTION AjouterTete(L en Liste, v en Entier)
Variables p en ^Noeud
Début
   p <- allouer(taille(Noeud))   // nouvelle case mémoire
   p^.valeur    <- v
   p^.suivant   <- L.premier     // le nouveau pointe vers l'ancienne tête
   L.premier    <- p             // la tête devient le nouveau nœud
   RETOURNER L
FIN`)}
<p>Coût : <code>O(1)</code> → c'est l'énorme avantage face au tableau !</p>

<h2>Insérer en queue</h2>
${code(`FONCTION AjouterQueue(L en Liste, v en Entier)
Variables p, p2 en ^Noeud
Début
   p <- allouer(taille(Noeud))
   p^.valeur  <- v
   p^.suivant <- Nil
   SI L.premier = Nil ALORS
      L.premier <- p
   SINON
      p2 <- L.premier
      TANT QUE p2^.suivant <> Nil FAIRE
         p2 <- p2^.suivant
      FINTANTQUE
      p2^.suivant <- p
   FINSI
   RETOURNER L
FIN`)}
<p>Coût : <code>O(n)</code> car il faut traverser jusqu'au dernier nœud.</p>

<div class="widget" data-widget="linked"><div class="widget-title"><span class="dot"></span>Insérer dans une liste chaînée</div></div>

<h2>Supprimer un élément</h2>
<p>Pour supprimer, il faut <strong>garder le pointeur vers le nœud précédent</strong> puis « sauter » le nœud à supprimer :</p>
${code(`// Suppression de la tête
SI L.premier <> Nil ALORS
   L.premier <- L.premier^.suivant
FINSI`)}
<div class="callout warn"><strong>Ne jamais perdre la tête !</strong><br/>Avant de supprimer la tête, on déplace <code>L.premier</code> sur le nœud suivant, sinon on perd tout le reste de la liste.</div>

<h2>Tableau vs liste chaînée</h2>
<table>
  <thead><tr><th>Opération</th><th>Tableau</th><th>Liste chaînée</th></tr></thead>
  <tbody>
    <tr><td>Accès à un indice</td><td><code>O(1)</code></td><td><code>O(n)</code></td></tr>
    <tr><td>Insertion en tête</td><td><code>O(n)</code></td><td><code>O(1)</code></td></tr>
    <tr><td>Taille</td><td>fixe</td><td>dynamique</td></tr>
  </tbody>
</table>
`
  },
  {
    id: "circulaires",
    num: 8,
    title: "Les listes circulaires",
    tag: "Structures dynamiques",
    color: "#14b8a6",
    blurb: "Une liste où la fin re-boucle sur le début, comme un cercle.",
    content: `
<h2>Définition</h2>
<p>Une <strong>liste circulaire</strong> est une liste chaînée dont <strong>le dernier nœud pointe sur le premier</strong> (au lieu de <code>Nil</code>). Il n'y a donc pas de fin : on peut repartir du début.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Un <strong>manège</strong> ou une <strong>ronde d'enfants</strong> : après le dernier, on revient au premier. On peut tourner indéfiniment. On garde un repère (« le premier ») pour savoir où on s'arrête.</div>

<h2>Pourquoi l'utiliser ?</h2>
<ul>
  <li>Accéder à <strong>n'importe quel élément depuis n'importe quel autre</strong> en tournant simplement.</li>
  <li>Parfait pour les traitements <strong>en boucle</strong> : tours de jeu, files d'attente circulaires, lecteurs audio en répétition.</li>
  <li>Idéal pour les <strong>jeux de société en rond</strong>… comme l'<strong>awalé</strong> !</li>
</ul>
<div class="callout tip"><strong>Lien avec les épreuves</strong><br/>Le contrôle 2023-2024 (exercice 2) modélise l'awalé avec des <strong>doubles cases</strong> reliées par <code>suiv</code> et <code>prec</code> : c'est une liste <strong>doublement</strong> chaînée (chapitre suivant), parente de la liste circulaire.</div>

<h2>Différence avec une liste simple</h2>
<table>
  <thead><tr><th>Fin de liste</th><th>Liste simple</th><th>Liste circulaire</th></tr></thead>
  <tbody>
    <tr><td>Suivant du dernier</td><td><code>Nil</code></td><td>le premier nœud</td></tr>
    <tr><td>Parcours</td><td>s'arrête à <code>Nil</code></td><td>s'arrête quand on revient au départ</td></tr>
    <tr><td>Condition d'arrêt</td><td><code>p = Nil</code></td><td><code>p = tete</code> (après un tour)</td></tr>
  </tbody>
</table>
<div class="callout warn"><strong>Piège</strong><br/>Sur une liste circulaire, un simple <code>TANT QUE p &lt;&gt; Nil</code> tourne <strong>à l'infini</strong> ! Il faut mémoriser la tête et s'arrêter quand on la retrouve.</div>
`
  },
  {
    id: "doublement",
    num: 9,
    title: "Les listes doublement chaînées",
    tag: "Structures dynamiques",
    color: "#ef4444",
    blurb: "Chaque nœud regarde devant ET derrière : parcours dans les deux sens.",
    content: `
<h2>Définition</h2>
<p>Dans une liste <strong>doublement chaînée</strong>, chaque nœud contient <strong>deux pointeurs</strong> :</p>
<ul>
  <li><code>suivant</code> → le nœud d'après,</li>
  <li><code>precedent</code> → le nœud d'avant.</li>
</ul>
<p>On peut donc parcourir la liste <strong>de gauche à droite ET de droite à gauche</strong>.</p>
<div class="callout analogy"><strong>Analogie</strong><br/>Un <strong>train à double sens</strong> : chaque wagon est relié à celui de devant et à celui de derrière. Tu peux marcher vers la locomotive ou vers le dernier wagon.</div>

<h2>Structure d'un nœud</h2>
${code(`STRUCTURE Noeud
   valeur    en Entier
   suivant   en ^Noeud
   precedent en ^Noeud
FIN STRUCTURE

STRUCTURE Liste
   premier en ^Noeud
   dernier en ^Noeud
FIN STRUCTURE`)}
<p>On garde souvent un pointeur sur la <strong>tête</strong> et un sur la <strong>queue</strong> pour aller vite des deux côtés.</p>

<h2>Avantages</h2>
<ul>
  <li>Parcours dans les <strong>deux directions</strong>.</li>
  <li><strong>Suppression</strong> d'un nœud facile : on connaît déjà son précédent (pas besoin de rechercher).</li>
  <li>Insertion/suppression aux extrémités en <code>O(1)</code>.</li>
</ul>
<div class="callout warn"><strong>Inconvénient</strong><br/>Chaque nœud stocke <strong>un pointeur de plus</strong> → un peu plus de mémoire. Et il faut mettre à jour <strong>deux liens</strong> à chaque insertion/suppression (attention aux erreurs !).</div>

<h2>Le lien avec l'awalé</h2>
<p>L'exercice 2 du contrôle modélise l'awalé :</p>
${code(`STRUCTURE Case
   numcase en Entier
   caseval en Entier
FIN STRUCTURE

STRUCTURE doubleCase
   Case1 en Case
   Case2 en Case
   suiv  en ^doubleCase
   prec  en ^doubleCase
FIN STRUCTURE`)}
<p>Chaque <code>doubleCase</code> contient <strong>deux cases opposées</strong> et les pointeurs <code>suiv</code> / <code>prec</code> : c'est exactement une structure de liste doublement chaînée.</p>
`
  },
  {
    id: "arbres",
    num: 10,
    title: "Les arbres binaires & les parcours",
    tag: "Structures hiérarchiques",
    color: "#6366f1",
    blurb: "La structure en forme d'arbre généalogique, et ses 4 parcours indispensables.",
    content: `
<h2>Définition</h2>
<p>Un <strong>arbre binaire</strong> est un ensemble de nœuds où chaque nœud a <strong>au plus deux enfants</strong> : un enfant <strong>gauche</strong> et un enfant <strong>droit</strong>.</p>
<ul>
  <li><strong>Racine</strong> : le nœud du sommet (sans parent).</li>
  <li><strong>Feuille</strong> : un nœud sans enfant.</li>
  <li><strong>Sous-arbre</strong> : un nœud et tous ses descendants.</li>
</ul>
<div class="callout analogy"><strong>Analogie</strong><br/>Un <strong>arbre généalogique</strong> ou le <strong>tableau d'un tournoi</strong> : la racine est la finale, chaque match a deux descendants (les deux équipes/demi-finales).</div>

<h2>Structure d'un nœud</h2>
${code(`STRUCTURE Noeud
   valeur en Entier
   gauche en ^Noeud
   droite en ^Noeud
FIN STRUCTURE

STRUCTURE Arbre
   racine en ^Noeud
FIN STRUCTURE`)}
<p>Une feuille a <code>gauche = Nil</code> et <code>droite = Nil</code>.</p>

<h2>Les parcours en profondeur (les 3 essentiels)</h2>
<p>Un <strong>parcours</strong>, c'est visiter tous les nœuds dans un certain ordre. Les 3 parcours en profondeur se distinguent par <strong>le moment où on visite la racine</strong> :</p>
<table>
  <thead><tr><th>Parcours</th><th>Ordre</th><th>Moyen mnémotechnique</th></tr></thead>
  <tbody>
    <tr><td><strong>Préfixe</strong> (préordre)</td><td>Racine → Gauche → Droite</td><td>la racine <em>avant</em></td></tr>
    <tr><td><strong>Infixe</strong> (inordre)</td><td>Gauche → Racine → Droite</td><td>la racine <em>au milieu</em></td></tr>
    <tr><td><strong>Postfixe</strong> (postordre)</td><td>Gauche → Droite → Racine</td><td>la racine <em>après</em></td></tr>
  </tbody>
</table>

${code(`// PRÉFIXE (Racine, Gauche, Droite)
PROCÉDURE Prefixe(A en ^Noeud)
Début
   SI A <> Nil ALORS
      Ecrire(A^.valeur)
      Prefixe(A^.gauche)
      Prefixe(A^.droite)
   FINSI
FIN

// INFIXE (Gauche, Racine, Droite)
PROCÉDURE Infixe(A en ^Noeud)
Début
   SI A <> Nil ALORS
      Infixe(A^.gauche)
      Ecrire(A^.valeur)
      Infixe(A^.droite)
   FINSI
FIN

// POSTFIXE (Gauche, Droite, Racine)
PROCÉDURE Postfixe(A en ^Noeud)
Début
   SI A <> Nil ALORS
      Postfixe(A^.gauche)
      Postfixe(A^.droite)
      Ecrire(A^.valeur)
   FINSI
FIN`)}

<h2>Le parcours en largeur (niveau par niveau)</h2>
<p>On visite la racine, puis tous les nœuds du niveau 1, puis du niveau 2, etc. On utilise une <strong>file (FIFO)</strong>.</p>
${code(`PROCÉDURE Largeur(A en ^Noeud)
Variables f en File ; p en ^Noeud
Début
   SI A <> Nil ALORS Enfiler(f, A) FINSI
   TANT QUE fileNonVide(f) FAIRE
      p <- Defiler(f)
      Ecrire(p^.valeur)
      SI p^.gauche <> Nil ALORS Enfiler(f, p^.gauche) FINSI
      SI p^.droite <> Nil ALORS Enfiler(f, p^.droite) FINSI
   FINTANTQUE
FIN`)}
<div class="callout tip"><strong>Astuce</strong><br/>Imagine que tu lis l'arbre <strong>ligne par ligne, de haut en bas, de gauche à droite</strong> : c'est le parcours en largeur.</div>

<div class="widget" data-widget="tree"><div class="widget-title"><span class="dot"></span>Visualise les 4 parcours sur un arbre</div></div>

<h2>Arbre binaire de recherche (ABR)</h2>
<p>Un <strong>ABR</strong> est un arbre binaire ordonné : pour chaque nœud,</p>
<ul>
  <li>toutes les valeurs à <strong>gauche</strong> sont <strong>plus petites</strong>,</li>
  <li>toutes les valeurs à <strong>droite</strong> sont <strong>plus grandes</strong>.</li>
</ul>
<div class="callout"><strong>Propriété en or</strong><br/>Le parcours <strong>infixe d'un ABR donne les valeurs TRIÉES</strong> (ordre croissant). C'est ce qui permet de reconstruire l'arbre à partir de l'infixe.</div>
<h3>Reconstruire un ABR à partir de l'infixe (qui est trié)</h3>
<p>Méthode simple pour un arbre <strong>équilibré</strong> : prendre l'élément <strong>du milieu</strong> comme racine, puis refaire pareil sur la moitié gauche et la moitié droite.</p>
${code(`// infixe trié : [1, 2, 3, 4, 5, 6, 7]
// racine = milieu = 4
// gauche = [1,2,3] -> racine 2
// droite = [5,6,7] -> racine 6
// etc.`)}
<div class="callout warn"><strong>À ne pas confondre</strong><br/>Le chapitre « arbre » n'apparaît pas dans le PDF de cours fourni, mais il est <strong>indispensable</strong> pour les 3 épreuves de 2022 à 2024. Ce résumé couvre tout ce qui est demandé.</div>
`
  },
  {
    id: "chaines",
    num: 11,
    title: "Chaînes, fichiers & insertion",
    tag: "Bonus épreuves",
    color: "#0d9488",
    blurb: "Manipuler des mots (voyelles, palindrome) et insérer dans un fichier trié.",
    content: `
<h2>Les chaînes de caractères</h2>
<p>Une <strong>chaîne</strong> est une suite de caractères. On accède à un caractère par son indice : <code>mot[i]</code>. La longueur s'obtient avec <code>longueur(mot)</code>.</p>

<h2>Compter les voyelles</h2>
${code(`FONCTION CompterVoyelles(ch en Chaîne) : Entier
Variables i, c en Entier
Début
   c <- 0
   POUR i de 1 à longueur(ch) FAIRE
      SI ch[i] EST DANS "aeiouyAEIOUY" ALORS
         c <- c + 1
      FINSI
   FINPOUR
   RETOURNER c
FIN`)}
<p>Complexité : <code>O(n)</code> où <code>n</code> est la longueur de la chaîne (on la lit une fois).</p>

<h2>Test de palindrome</h2>
<p>Un <strong>palindrome</strong> se lit pareil dans les deux sens : <em>elle</em>, <em>ressasser</em>, <em>anna</em>, <em>laval</em>.</p>
<p>Idée : comparer le 1er caractère avec le dernier, le 2e avec l'avant-dernier, etc. On s'arrête au milieu.</p>
${code(`FONCTION EstPalindrome(mot en Chaîne, n en Entier) : Booléen
Variables i en Entier ; ok en Booléen
Début
   ok <- VRAI
   i  <- 1
   TANT QUE (i <= n DIV 2) ET ok FAIRE
      SI mot[i] <> mot[n - i + 1] ALORS
         ok <- FAUX
      FINSI
      i <- i + 1
   FINTANTQUE
   RETOURNER ok
FIN`)}
<div class="callout tip"><strong>Exemple pas à pas</strong> — mot = "anna", n = 4 :<br/>i=1 : <code>a</code> vs <code>a</code> (position 4) → ok<br/>i=2 : <code>n</code> vs <code>n</code> (position 3) → ok<br/>i=3 &gt; 4÷2=2 → on s'arrête. Résultat : <strong>palindrome</strong>.</div>

<h2>Insérer dans un fichier trié</h2>
<p><strong>Énoncé type (devoir 2021)</strong> : un fichier trié par nom contient 25 étudiants ; insérer un nouvel étudiant au bon endroit.</p>
<p><strong>Méthode :</strong></p>
<ol>
  <li>Lire le fichier dans un tableau (taille 26 pour avoir de la place).</li>
  <li>Trouver la <strong>position</strong> d'insertion en comparant les noms.</li>
  <li><strong>Décaler</strong> les éléments vers la droite à partir de cette position.</li>
  <li>Placer le nouvel étudiant, puis réécrire le fichier.</li>
</ol>
${code(`// recherche de la position (ordre alphabétique sur le nom)
pos <- 1
TANT QUE (pos <= nb) ET (tab[pos].nom < e.nom) FAIRE
   pos <- pos + 1
FINTANTQUE

// décalage vers la droite
POUR i de nb à pos PAS -1 FAIRE
   tab[i+1] <- tab[i]
FINPOUR
tab[pos] <- e
nb <- nb + 1`)}
<p>Complexité : <code>O(n)</code> pour le décalage (et la recherche en <code>O(n)</code> ici car on parcourt linéairement).</p>

<div class="callout analogy"><strong>Pourquoi une liste chaînée si on ne connaît pas la taille ?</strong><br/>On lit le fichier ligne par ligne et, à chaque mot/étudiant, on crée un nœud et on l'insère à la bonne place en ajustant les pointeurs. La mémoire grandit au fur et à mesure, <strong>sans taille fixe prédéfinie</strong>.</div>

<div class="callout"><strong>À retenir</strong><br/>Chaînes et fichiers se traitent en les <strong>parcourant une fois</strong> (<code>O(n)</code>). Pour des données de taille inconnue, préférer une <strong>structure dynamique</strong> (liste chaînée).</div>
`
  }
];

const EXAMS = [
  {
    id: "devoir-2021",
    title: "Devoir 2021",
    year: "2021",
    subtitle: "Algorithmique avancée & Optimisation de code — L2 IRT",
    meta: "3 exercices · Durée 3h",
    color: "#6d5efc",
    intro: "Chiffres triés, coût d'un algorithme de maximum, insertion dans un fichier trié.",
    exercises: [
      {
        title: "Suite ordonnée des chiffres d'un nombre",
        points: "Énoncé",
        statement: `<p>Étant donné un entier lu au clavier, afficher la <strong>suite ordonnée des différents chiffres</strong> qui le composent.</p><p>Exemple : pour <strong>10 297 263</strong>, afficher <strong>0 – 1 – 2 – 3 – 6 – 7 – 9</strong>.</p>`,
        parts: [
          {
            q: "Écrire un algorithme permettant la résolution de ce problème.",
            answer: `
<p><strong>Idée :</strong> un chiffre va de 0 à 9. On utilise un tableau de 10 booléens « vu / pas vu ». On découpe le nombre chiffre par chiffre (<code>MOD 10</code>), on marque chaque chiffre rencontré, puis on affiche les chiffres marqués dans l'ordre 0→9.</p>
${code(`Algorithme ChiffresTries
Variables
   n, d, i : Entier
   vu : Tableau[10] de Booléen
Début
   // 1. Initialiser : aucun chiffre vu
   POUR i de 0 à 9 FAIRE
      vu[i] <- FAUX
   FINPOUR

   Ecrire("Entrer un entier : ")
   Lire(n)
   n <- abs(n)            // on gère le signe négatif

   // 2. Cas particulier du zéro
   SI n = 0 ALORS vu[0] <- VRAI FINSI

   // 3. Découper le nombre et marquer les chiffres
   TANT QUE n > 0 FAIRE
      d <- n MOD 10       // dernier chiffre
      vu[d] <- VRAI
      n <- n DIV 10       // on retire le dernier chiffre
   FINTANTQUE

   // 4. Afficher dans l'ordre croissant
   POUR i de 0 à 9 FAIRE
      SI vu[i] = VRAI ALORS Ecrire(i) FINSI
   FINPOUR
FIN`)}
<p><strong>Exemple :</strong> n = 10297263 → on marque 3,6,2,7,9,2,0,1 → affichage final : 0 1 2 3 6 7 9.</p>
<p><strong>Complexité :</strong> <code>O(nombre de chiffres + 10)</code> soit <code>O(log10(n))</code>. Très efficace.</p>
`
          }
        ]
      },
      {
        title: "Coût de l'algorithme du maximum",
        points: "Énoncé + optimisation",
        statement: `<p>On donne un algorithme qui trouve l'indice du plus grand entier d'un tableau <code>tab[100]</code> :</p>
${code(`Algorithme maximun
Variables : max, imax, i, tab[100] : Entier
Début
   max  <- tab[0]
   imax <- 0
   Repeter ∀ i ∈ [0, 99]
      Si (tab[i] > max) Alors
         imax <- i
         max  <- tab[i]
      FinSi
   Ecrire("Le plus grand entier est à l'indice : ", imax)
Fin`)}`,
        parts: [
          {
            q: "Calculer les coûts de cet algorithme.",
            answer: `
<p>On compte les opérations élémentaires :</p>
<ul>
  <li>Initialisations (<code>max</code>, <code>imax</code>) : 2 opérations → <code>O(1)</code>.</li>
  <li>La boucle fait <strong>n = 100</strong> tours.</li>
  <li>À chaque tour : 1 comparaison <code>tab[i] > max</code>, et au pire 2 affectations → coût constant.</li>
</ul>
<p>Donc <code>T(n) = 2 + n × c ≈ O(n)</code>.</p>
<div class="callout"><strong>Résultat</strong> : la complexité est <strong>linéaire O(n)</strong>. Pour n = 100, c'est environ 100 comparaisons.</div>
`
          },
          {
            q: "Proposer si possible un algorithme plus optimal.",
            answer: `
<p><strong>Point clé :</strong> pour trouver le maximum, on est <strong>obligé de regarder chaque élément une fois</strong>. Donc <code>Ω(n)</code> est un minimum inévitable, et un algorithme en <code>O(n)</code> est donc <strong>déjà asymptotiquement optimal</strong>.</p>
<p>On peut quand même faire de <strong>petites économies</strong> :</p>
<ul>
  <li>commencer la boucle à l'indice 1 (puisque <code>tab[0]</code> sert déjà d'initialisation) → 1 tour en moins ;</li>
  <li>rendre l'algorithme générique avec une taille <code>n</code> en paramètre.</li>
</ul>
${code(`FONCTION Maximum(tab[n] en Entier) : Entier
Variables i, imax : Entier
Début
   imax <- 0
   POUR i de 1 à n-1 FAIRE
      SI tab[i] > tab[imax] ALORS
         imax <- i
      FINSI
   FINPOUR
   RETOURNER imax
FIN`)}
<p><strong>Coût :</strong> <code>n-1</code> comparaisons → <code>O(n)</code>, avec une constante plus petite. On ne peut pas faire mieux que <code>O(n)</code>.</p>
`
          }
        ]
      },
      {
        title: "Insertion dans un fichier trié",
        points: "Fichier & structure dynamique",
        statement: `<p>Chaque ligne d'un fichier contient : le nom d'un étudiant (15 car.), son prénom (25 car.) et son âge (2 car.). Le fichier est trié par <strong>nom</strong> et contient <strong>25 lignes</strong>.</p>`,
        parts: [
          {
            q: "Écrire un algorithme pour insérer un étudiant au bon endroit.",
            answer: `
${code(`Algorithme InsererEtudiant
Constante NMAX = 26
Type
   Etudiant = Enregistrement
      nom    : Chaîne[15]
      prenom : Chaîne[25]
      age    : Chaîne[2]
   Fin
Variables
   tab  : Tableau[NMAX] de Etudiant
   nb, i, pos : Entier
   e    : Etudiant
   F    : Fichier de Etudiant
Début
   // 1. Charger le fichier dans le tableau
   nb <- 0
   Ouvrir(F, "etudiants.txt", Lecture)
   TANT QUE NON FinFichier(F) FAIRE
      nb <- nb + 1
      Lire(F, tab[nb])
   FINTANTQUE
   Fermer(F)

   // 2. Saisir le nouvel étudiant
   Ecrire("Nom, prénom, âge : ")
   Lire(e.nom, e.prenom, e.age)

   // 3. Trouver la position d'insertion (tri par nom)
   pos <- 1
   TANT QUE (pos <= nb) ET (tab[pos].nom < e.nom) FAIRE
      pos <- pos + 1
   FINTANTQUE

   // 4. Décaler les éléments vers la droite
   POUR i de nb à pos PAS -1 FAIRE
      tab[i+1] <- tab[i]
   FINPOUR

   // 5. Insérer et mettre à jour la taille
   tab[pos] <- e
   nb <- nb + 1

   // 6. Réécrire le fichier
   Ouvrir(F, "etudiants.txt", Ecriture)
   POUR i de 1 à nb FAIRE
      Ecrire(F, tab[i])
   FINPOUR
   Fermer(F)
FIN`)}
<p>Le décalage domine le coût : <code>O(n)</code>.</p>
`
          },
          {
            q: "Quelle structure dynamique conviendrait si on ne connaissait pas le nombre de lignes ? Expliquer.",
            answer: `
<p>Une <strong>liste chaînée triée</strong>.</p>
<p><strong>Comment procéder :</strong></p>
<ol>
  <li>On lit le fichier <strong>ligne par ligne</strong> ; chaque ligne devient un <strong>nœud</strong> (nom, prénom, âge, suivant).</li>
  <li>Pour insérer, on parcourt la liste avec deux pointeurs (<code>prec</code> et <code>courant</code>) jusqu'à trouver le premier nœud dont le nom est <strong>plus grand</strong> (ordre alphabétique).</li>
  <li>On branche le nouveau nœud entre <code>prec</code> et <code>courant</code> en ajustant les liens.</li>
</ol>
<p><strong>Avantages :</strong> pas de taille fixe, pas de décalage des éléments (juste quelques pointeurs à modifier), la mémoire grandit selon le besoin.</p>
`
          }
        ]
      }
    ]
  },
  {
    id: "devoir-2022",
    title: "Devoir 2022",
    year: "2022",
    subtitle: "Algorithmique avancée & Optimisation de code — L2 IRT",
    meta: "3 exercices · Durée 3h",
    color: "#12b5a5",
    intro: "Chiffres triés, parcours d'arbre binaire, arbre de coaching.",
    exercises: [
      {
        title: "Suite ordonnée des chiffres (rappel)",
        points: "Même que 2021",
        statement: `<p>Même énoncé que le devoir 2021, exercice 1 : afficher les différents chiffres d'un entier dans l'ordre croissant (ex. 10 297 263 → 0 – 1 – 2 – 3 – 6 – 7 – 9).</p>`,
        parts: [
          {
            q: "Résolution",
            answer: `<p>La méthode est identique : tableau de 10 booléens, marquage des chiffres via <code>MOD</code> / <code>DIV</code>, puis affichage dans l'ordre. Voir le corrigé complet du <strong>Devoir 2021 › Exercice 1</strong>.</p>
${code(`// rappel du coeur de l'algorithme
TANT QUE n > 0 FAIRE
   d <- n MOD 10
   vu[d] <- VRAI
   n <- n DIV 10
FINTANTQUE
POUR i de 0 à 9 FAIRE
   SI vu[i] ALORS Ecrire(i) FINSI
FINPOUR`)}`
          }
        ]
      },
      {
        title: "Parcours postfixé et infixé d'un arbre",
        points: "Méthode + exemple",
        statement: `<p>On considère un arbre binaire (voir le schéma de l'énoncé).</p><ol><li>Donner la suite des entiers après un parcours <strong>postfixé</strong>.</li><li>Donner la suite après un parcours <strong>infixé</strong>.</li></ol><p class="muted">Le schéma de l'énoncé est une image. On applique ici la méthode complète sur un arbre d'exemple, puis il suffit de faire pareil sur le tien.</p>`,
        parts: [
          {
            q: "Méthode et exemple détaillé",
            answer: `
<p>Rappel des définitions :</p>
<ul>
  <li><strong>Infixe</strong> = Gauche → Racine → Droite.</li>
  <li><strong>Postfixe</strong> = Gauche → Droite → Racine.</li>
</ul>
<p>Prenons cet arbre d'exemple :</p>
${code(`          8
        /   \\
       3     10
      / \\      \\
     1   6      14
        / \\     /
       4   7   13`)}
<p><strong>Parcours postfixé</strong> (on descend à gauche, puis à droite, puis on écrit la racine) :</p>
<p><code>1, 4, 7, 6, 3, 13, 14, 10, 8</code></p>
<p><strong>Parcours infixé</strong> (gauche, racine, droite) :</p>
<p><code>1, 3, 4, 6, 7, 8, 10, 13, 14</code></p>
<div class="callout tip"><strong>Vérification</strong> : l'infixe de cet arbre est <strong>trié en ordre croissant</strong> → c'est un arbre binaire de recherche. Tu peux vérifier mentalement que le postfixe termine bien par la racine 8.</div>
<div class="callout warn"><strong>À faire sur ton schéma</strong> : descends récursivement. Pour le postfixé, ne note un nœud qu'après avoir noté ses deux enfants. Le <strong>dernier</strong> nœud du postfixé est toujours la <strong>racine</strong>.</div>
`
          }
        ]
      },
      {
        title: "Système de coaching = arbre binaire",
        points: "Modélisation + algorithme",
        statement: `<p>Un étudiant est formé, puis <strong>coache deux étudiants</strong>. À leur tour, chaque coaché coache <strong>deux étudiants</strong>, et ainsi de suite.</p>`,
        parts: [
          {
            q: "Ce système peut-il s'apparenter à un arbre binaire ? De quelle nature ?",
            answer: `<p><strong>Oui.</strong> Chaque étudiant est un <strong>nœud</strong>, et il a au plus <strong>deux descendants</strong> (ses deux coachés) → c'est un <strong>arbre binaire</strong>.</p>
<p>Si <em>chaque</em> étudiant coache exactement deux personnes, tous les niveaux sont remplis : c'est un arbre binaire <strong>complet</strong> (et plus précisément <strong>parfait</strong> si toutes les feuilles sont au même niveau).</p>`
          },
          {
            q: "Écrire un algorithme pour créer cet arbre et une fonction de parcours infixé.",
            answer: `
${code(`STRUCTURE Noeud
   nom    en Chaîne
   gauche en ^Noeud
   droite en ^Noeud
FIN STRUCTURE

// Création récursive : à chaque appel on crée un nœud
// et ses deux coachés (éventuellement Nil)
FONCTION CreerArbre(nom en Chaîne) : ^Noeud
Variables n en ^Noeud ; g, d en Chaîne
Début
   n <- allouer(taille(Noeud))
   n^.nom <- nom
   Ecrire("Coaché gauche de ", nom, " (vide si aucun) : ")
   Lire(g)
   SI g = "" ALORS
      n^.gauche <- Nil
   SINON
      n^.gauche <- CreerArbre(g)
   FINSI
   Ecrire("Coaché droit de ", nom, " (vide si aucun) : ")
   Lire(d)
   SI d = "" ALORS
      n^.droite <- Nil
   SINON
      n^.droite <- CreerArbre(d)
   FINSI
   RETOURNER n
FIN

// Parcours infixé
PROCÉDURE Infixe(A en ^Noeud)
Début
   SI A <> Nil ALORS
      Infixe(A^.gauche)
      Ecrire(A^.nom)
      Infixe(A^.droite)
   FINSI
FIN`)}
<p><strong>Complexité :</strong> créer l'arbre et le parcourir coûtent <code>O(n)</code> (chaque nœud visité une fois).</p>
`
          }
        ]
      }
    ]
  },
  {
    id: "controle-2023",
    title: "Contrôle Terminal 2023-2024",
    year: "2023-2024",
    subtitle: "Algorithmique avancée — L2 IRT",
    meta: "3 exercices · Durée 2h30",
    color: "#ec4899",
    intro: "Structures (Heure/Panier/Match), awalé en liste doublement chaînée, arbres.",
    exercises: [
      {
        title: "Structures Heure, Panier et Match de basket",
        points: "10 pts",
        statement: `<p>On veut modéliser un match de basket : des <strong>paniers</strong> marqués à une certaine <strong>heure</strong>, formant une liste chaînée.</p>
<p><strong>Heure</strong> : champs <code>h</code>, <code>mn</code>, <code>s</code> (entiers).<br/>
<strong>Panier</strong> : <code>ptype</code> (chaîne : lfranc / pdeux / ptrois), <code>np</code> (points : 1, 2 ou 3), <code>pauteur</code> (nom, chaîne), <code>qtemps</code> (1 à 4), <code>hpanier</code> (une Heure).</p>`,
        parts: [
          { q: "1) Proposer une structure pour représenter une Heure.", answer:
            `${code(`STRUCTURE Heure
   h  en Entier
   mn en Entier
   s  en Entier
FIN STRUCTURE`)}` },
          { q: "2) Proposer une structure pour représenter le type Panier.", answer:
            `${code(`STRUCTURE Panier
   ptype   en Chaîne
   np      en Entier
   pauteur en Chaîne
   qtemps  en Entier
   hpanier en Heure
FIN STRUCTURE`)}
<p>On réutilise le type <code>Heure</code> comme <strong>champ</strong> de <code>Panier</code> (enregistrement imbriqué).</p>` },
          { q: "3) Déclarer un tableau de 10 cellules d'Heure.", answer:
            `${code(`Tableau TabH[10] en Heure`)}` },
          { q: "4) Écrire une fonction remplirTab pour remplir ce tableau au clavier.", answer:
            `${code(`PROCÉDURE RemplirTab(Var T : Tableau[10] de Heure)
Variables i en Entier
Début
   POUR i de 0 à 9 FAIRE
      Ecrire("Heure numéro ", i)
      Lire(T[i].h, T[i].mn, T[i].s)
   FINPOUR
FIN`)}` },
          { q: "5a) Modifier la structure Panier pour qu'un panier soit un nœud de liste chaînée.", answer:
            `${code(`STRUCTURE Panier
   ptype   en Chaîne
   np      en Entier
   pauteur en Chaîne
   qtemps  en Entier
   hpanier en Heure
   suiv    en ^Panier     // pointeur vers le panier suivant
FIN STRUCTURE`)}` },
          { q: "5b) Proposer une structure pour représenter un Match.", answer:
            `${code(`STRUCTURE Match
   premier en ^Panier
FIN STRUCTURE`)}
<p>Le match garde un pointeur sur le <strong>premier panier</strong> ; le reste est accessible en suivant les <code>suiv</code>.</p>` },
          { q: "6) Fonction nbptris : nombre de paniers à 3 points du match.", answer:
            `${code(`FONCTION nbptris(M en Match) : Entier
Variables p en ^Panier ; c en Entier
Début
   c <- 0
   p <- M.premier
   TANT QUE p <> Nil FAIRE
      SI p^.np = 3 ALORS
         c <- c + 1
      FINSI
      p <- p^.suivant
   FINTANTQUE
   RETOURNER c
FIN`)}` },
          { q: "7) Fonction pointsLeBron : total de points marqués par LeBron.", answer:
            `${code(`FONCTION pointsLeBron(M en Match) : Entier
Variables p en ^Panier ; total en Entier
Début
   total <- 0
   p <- M.premier
   TANT QUE p <> Nil FAIRE
      SI p^.pauteur = "LeBron" ALORS
         total <- total + p^.np
      FINSI
      p <- p^.suivant
   FINTANTQUE
   RETOURNER total
FIN`)}
<p><strong>Idée commune à 6 et 7 :</strong> on <strong>parcourt la liste</strong> une fois en accumulant selon un critère. Complexité <code>O(n)</code>.</p>` }
        ]
      },
      {
        title: "Awalé : liste doublement chaînée de doubles cases",
        points: "5 pts",
        statement: `<p>Un jeu d'awalé est modélisé par des <strong>doubles cases</strong> (deux cases opposées). Chaque double case a un pointeur <code>suiv</code> et un pointeur <code>prec</code>. Chaque case a <code>numcase</code> et <code>caseval</code>.</p>`,
        parts: [
          { q: "1) Structures Case et doubleCase.", answer:
            `${code(`STRUCTURE Case
   numcase en Entier
   caseval en Entier
FIN STRUCTURE

STRUCTURE doubleCase
   Case1 en Case
   Case2 en Case
   suiv  en ^doubleCase
   prec  en ^doubleCase
FIN STRUCTURE`)}` },
          { q: "2) Structure de la liste chaînée Awale.", answer:
            `${code(`STRUCTURE Awale
   premier en ^doubleCase
   dernier en ^doubleCase
FIN STRUCTURE`)}
<p>On garde la tête et la queue pour parcourir dans les deux sens.</p>` },
          { q: "3) Fonction qui retourne le nombre de nœuds dont au moins une case vaut 3.", answer:
            `${code(`FONCTION nbCases3(A en Awale) : Entier
Variables p en ^doubleCase ; c en Entier
Début
   c <- 0
   p <- A.premier
   TANT QUE p <> Nil FAIRE
      SI (p^.Case1.caseval = 3) OU (p^.Case2.caseval = 3) ALORS
         c <- c + 1
      FINSI
      p <- p^.suiv
   FINTANTQUE
   RETOURNER c
FIN`)}
<div class="callout tip"><strong>Pourquoi <code>OU</code> et pas <code>ET</code> ?</strong><br/>L'énoncé dit « <strong>au moins une</strong> des deux cases ». Donc il suffit qu'une seule vaille 3. <code>ET</code> exigerait que les deux vaillent 3 simultanément → faux.</div>` }
        ]
      },
      {
        title: "Parcours d'arbre + reconstruction d'un ABR",
        points: "5 pts",
        statement: `<p>On considère un arbre binaire (les nœuds portent des lettres a…j).</p><p>1) Donner les <strong>3 parcours en profondeur</strong>.<br/>2) Donner le parcours en <strong>largeur</strong>.<br/>3) Construire l'<strong>arbre binaire de recherche</strong> issu du parcours infixé.</p><p class="muted">Le schéma est une image de l'énoncé ; la méthode ci-dessous te permet de traiter n'importe quel arbre.</p>`,
        parts: [
          {
            q: "Méthode détaillée + exemple",
            answer: `
<p><strong>1. Les 3 parcours en profondeur</strong> :</p>
${code(`          8
        /   \\
       3     10
      / \\      \\
     1   6      14
        / \\     /
       4   7   13`)}
<table>
  <thead><tr><th>Parcours</th><th>Résultat</th></tr></thead>
  <tbody>
    <tr><td>Préfixe (R,G,D)</td><td>8, 3, 1, 6, 4, 7, 10, 14, 13</td></tr>
    <tr><td>Infixe (G,R,D)</td><td>1, 3, 4, 6, 7, 8, 10, 13, 14</td></tr>
    <tr><td>Postfixe (G,D,R)</td><td>1, 4, 7, 6, 3, 13, 14, 10, 8</td></tr>
  </tbody>
</table>
<p><strong>2. Parcours en largeur</strong> (niveau par niveau) : <code>8, 3, 10, 1, 6, 14, 4, 7, 13</code></p>
<p><strong>3. Reconstruire l'ABR à partir de l'infixe</strong> :</p>
<p>L'infixe d'un ABR est <strong>trié</strong>. On prend l'élément <strong>du milieu</strong> comme racine, puis on répète sur chaque moitié :</p>
${code(`[1 3 4 6 7 8 10 13 14]
           ^ milieu = 8  -> racine
gauche : [1 3 4 6 7]     -> milieu 4
droite : [10 13 14]      -> milieu 13
... etc.`)}
<p>Si l'énoncé demande plutôt d'insérer les valeurs <strong>dans l'ordre du parcours en largeur</strong> dans un ABR, il suffit de faire des insertions successives : chaque valeur plus petite descend à gauche, plus grande à droite.</p>
<div class="callout"><strong>Mémo</strong><br/>• Préfixe : la racine <strong>en premier</strong>.<br/>• Postfixe : la racine <strong>en dernier</strong>.<br/>• Infixe : la racine <strong>au milieu</strong> (et donne l'ordre trié pour un ABR).</div>
`
          }
        ]
      }
    ]
  },
  {
    id: "rattrapage-2023",
    title: "Rattrapage 2023-2024",
    year: "2023-2024",
    subtitle: "Algorithmique avancée — L2 IRT",
    meta: "3 exercices · Durée 2h",
    color: "#f59e0b",
    intro: "Liste chaînée de mots, chaînes (voyelles/palindrome), arbre binaire.",
    exercises: [
      {
        title: "Liste chaînée de mots d'un dictionnaire",
        points: "8 pts",
        statement: `<p>Soit <code>dico.txt</code> un dictionnaire de mots. On veut construire une <strong>liste chaînée</strong> où chaque nœud contient un <code>mot</code> et un pointeur <code>suivant</code>.</p>`,
        parts: [
          { q: "1) Structures nécessaires.", answer:
            `${code(`STRUCTURE NoeudMot
   mot     en Chaîne
   suivant en ^NoeudMot
FIN STRUCTURE

STRUCTURE ListeMots
   premier en ^NoeudMot
FIN STRUCTURE`)}` },
          { q: "2) Lire 10 mots du fichier et les insérer dans la liste.", answer:
            `${code(`Algorithme LireDico
Variables
   L en ListeMots
   p en ^NoeudMot
   i  en Entier
   F  en Fichier de Chaîne
Début
   L.premier <- Nil
   Ouvrir(F, "dico.txt", Lecture)
   POUR i de 1 à 10 FAIRE
      p <- allouer(taille(NoeudMot))
      Lire(F, p^.mot)
      // insertion en tête
      p^.suivant <- L.premier
      L.premier  <- p
   FINPOUR
   Fermer(F)
FIN`)}
<p>L'insertion en tête est <code>O(1)</code> par mot, donc <code>O(10)</code> au total.</p>` },
          { q: "3) Fonction afficheList : afficher chaque mot sur une ligne.", answer:
            `${code(`PROCÉDURE afficheList(L en ListeMots)
Variables p en ^NoeudMot
Début
   p <- L.premier
   TANT QUE p <> Nil FAIRE
      Ecrire(p^.mot)        // une ligne par mot
      p <- p^.suivant
   FINTANTQUE
FIN`)}` }
        ]
      },
      {
        title: "Chaînes : voyelles et palindrome",
        points: "4 pts",
        statement: `<p>Manipulation de chaînes de caractères.</p>`,
        parts: [
          { q: "1) Fonction qui compte les voyelles d'une chaîne saisie.", answer:
            `${code(`FONCTION CompterVoyelles(ch en Chaîne) : Entier
Variables i, c en Entier
Début
   c <- 0
   POUR i de 1 à longueur(ch) FAIRE
      SI ch[i] EST DANS "aeiouyAEIOUY" ALORS
         c <- c + 1
      FINSI
   FINPOUR
   RETOURNER c
FIN`)}` },
          { q: "2) Fonction qui dit si un mot est un palindrome.", answer:
            `${code(`FONCTION EstPalindrome(mot en Chaîne, n en Entier) : Booléen
Variables i en Entier ; ok en Booléen
Début
   ok <- VRAI
   i  <- 1
   TANT QUE (i <= n DIV 2) ET ok FAIRE
      SI mot[i] <> mot[n - i + 1] ALORS
         ok <- FAUX
      FINSI
      i <- i + 1
   FINTANTQUE
   RETOURNER ok
FIN`)}
<p>On compare les caractères symétriques. Si tous correspondent, c'est un palindrome. Complexité <code>O(n)</code>.</p>` }
        ]
      },
      {
        title: "Arbre binaire : structure, parcours, ABR",
        points: "8 pts",
        statement: `<p>On considère un arbre binaire (nœuds numérotés).</p><p>1) Structure d'un nœud.<br/>2) Type représentant l'arbre.<br/>3) Les 3 parcours en profondeur.<br/>4) Le parcours en largeur.<br/>5) Construire un ABR à partir des données du parcours en largeur.</p><p class="muted">Le schéma est une image ; voici la méthode complète.</p>`,
        parts: [
          { q: "1 & 2) Structure d'un nœud et de l'arbre.", answer:
            `${code(`STRUCTURE Noeud
   valeur en Entier
   gauche en ^Noeud
   droite en ^Noeud
FIN STRUCTURE

STRUCTURE Arbre
   racine en ^Noeud
FIN STRUCTURE`)}` },
          { q: "3 & 4) Parcours en profondeur et en largeur.", answer:
            `
<p>Sur l'arbre d'exemple :</p>
${code(`          8
        /   \\
       3     10
      / \\      \\
     1   6      14
        / \\     /
       4   7   13`)}
<table>
  <thead><tr><th>Parcours</th><th>Résultat</th></tr></thead>
  <tbody>
    <tr><td>Préfixe</td><td>8, 3, 1, 6, 4, 7, 10, 14, 13</td></tr>
    <tr><td>Infixe</td><td>1, 3, 4, 6, 7, 8, 10, 13, 14</td></tr>
    <tr><td>Postfixe</td><td>1, 4, 7, 6, 3, 13, 14, 10, 8</td></tr>
    <tr><td>Largeur</td><td>8, 3, 10, 1, 6, 14, 4, 7, 13</td></tr>
  </tbody>
</table>
<p>Le code des 4 parcours est détaillé au <strong>chapitre 10 « Arbres binaires »</strong>.</p>
` },
          { q: "5) Construire un ABR à partir du parcours en largeur.", answer:
            `
<p>On insère les valeurs <strong>dans l'ordre du parcours en largeur</strong> dans un ABR. Règle d'insertion : plus petit → à gauche, plus grand → à droite.</p>
${code(`Ordre de la largeur : 8, 3, 10, 1, 6, 14, 4, 7, 13`)}
<p>Insertions successives :</p>
<ul>
  <li>8 → racine.</li>
  <li>3 &lt; 8 → enfant gauche de 8.</li>
  <li>10 &gt; 8 → enfant droit de 8.</li>
  <li>1 &lt; 8, &lt; 3 → gauche de 3.</li>
  <li>6 &lt; 8, &gt; 3 → droit de 3.</li>
  <li>14 &gt; 8, &gt; 10 → droit de 10.</li>
  <li>4 &lt; 8, &gt; 3, &lt; 6 → gauche de 6.</li>
  <li>7 &lt; 8, &gt; 3, &gt; 6 → droit de 6.</li>
  <li>13 &gt; 8, &gt; 10, &lt; 14 → gauche de 14.</li>
</ul>
<p>On retrouve exactement l'arbre d'exemple : c'était déjà un ABR, et son parcours en largeur suffit à le reconstruire <em>dans ce cas</em>.</p>
<div class="callout tip"><strong>Astuce</strong><br/>Un ABR se construit toujours par <strong>insertions successives</strong> : à chaque valeur, on descend à gauche si plus petite, à droite si plus grande, jusqu'à trouver une place vide.</div>
`
          }
        ]
      }
    ]
  }
];

const QUIZ_TOPICS = [
  { id: "all", name: "Tout mélanger", color: "#6d5efc", desc: "Un peu de tout : le vrai test final." },
  { id: "fondations", name: "Fondations & complexité", color: "#12b5a5", desc: "TAD, Big O, structures." },
  { id: "tableaux", name: "Tableaux & recherche", color: "#3b82f6", desc: "Tableaux, recherche linéaire/binaire." },
  { id: "listes", name: "Listes chaînées", color: "#ec4899", desc: "Simples, circulaires, doublement." },
  { id: "arbres", name: "Arbres binaires", color: "#6366f1", desc: "Parcours, ABR." },
  { id: "algorithmes", name: "Tris & chaînes", color: "#f59e0b", desc: "Tris, voyelles, palindrome." }
];

const QUIZ_QUESTIONS = [
  { topic: "fondations", q: "Quelle est la différence essentielle entre un type abstrait (TAD) et une structure de données ?", options: ["Le TAD décrit le « quoi », la structure décrit le « comment »", "Le TAD est plus rapide que la structure", "La structure est une spécification mathématique", "Il n'y a aucune différence"], a: 0, exp: "Le TAD spécifie les données et opérations (le quoi) ; la structure est la réalisation concrète (le comment)." },
  { topic: "fondations", q: "Laquelle de ces complexités est la plus rapide pour de grandes données ?", options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"], a: 2, exp: "O(log n) croît très lentement : O(1) < O(log n) < O(n) < O(n log n) < O(n²)." },
  { topic: "fondations", q: "Un algorithme fait 4n + 12 opérations. Quelle est sa complexité ?", options: ["O(4n)", "O(n)", "O(12)", "O(n²)"], a: 1, exp: "On garde le terme dominant et on ignore les constantes : O(n)." },
  { topic: "fondations", q: "Une liste chaînée sert à réaliser quel type abstrait ?", options: ["Le type « liste »", "Le type « entier »", "Le type « caractère »", "Aucun type abstrait"], a: 0, exp: "La liste chaînée est une implémentation possible du TAD « liste »." },
  { topic: "fondations", q: "Pour n = 1 000 000, combien de comparaisons fait environ une recherche en O(log n) ?", options: ["1 000 000", "20", "1", "500 000"], a: 1, exp: "log₂(1 000 000) ≈ 20. C'est tout l'intérêt de la recherche binaire." },
  { topic: "fondations", q: "Que mesure la complexité d'un algorithme ?", options: ["Le nombre de lignes de code", "La quantité de ressources (temps/mémoire) selon la taille des données", "La couleur du code", "Le nombre de variables"], a: 1, exp: "La complexité mesure les ressources nécessaires en fonction de la taille n de l'entrée." },

  { topic: "tableaux", q: "Quel est le temps d'accès à tab[i] dans un tableau (statique) ?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], a: 0, exp: "Les cases sont contiguës et l'indice donne l'adresse directement : accès en O(1)." },
  { topic: "tableaux", q: "La recherche binaire nécessite obligatoirement que le tableau soit…", options: ["vide", "trié", "de taille paire", "en mémoire dynamique"], a: 1, exp: "Sans tri, la recherche binaire peut éliminer la moitié contenant la valeur." },
  { topic: "tableaux", q: "Quelle est la complexité de la recherche séquentielle dans le pire cas ?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2, exp: "Dans le pire cas (absent ou dernier), on parcourt tout le tableau : O(n)." },
  { topic: "tableaux", q: "Un principal inconvénient du tableau statique est…", options: ["l'accès lent", "sa taille fixe prédéfinie", "l'impossibilité de stocker des entiers", "l'absence d'indices"], a: 1, exp: "La taille est fixe ; insérer/supprimer demande aussi des décalages coûteux." },
  { topic: "tableaux", q: "Pour insérer au milieu d'un tableau, il faut…", options: ["rien faire", "décaler des éléments", "créer une nouvelle machine", "trier tout le tableau"], a: 1, exp: "Il faut décaler les éléments suivants pour libérer la case : coût O(n)." },
  { topic: "tableaux", q: "Quel parcours trouve une valeur plus vite sur un grand tableau trié ?", options: ["Séquentielle", "Binaire", "Aléatoire", "Aucune"], a: 1, exp: "La binaire est O(log n) contre O(n) pour la séquentielle." },

  { topic: "listes", q: "Dans une liste chaînée simple, chaque nœud contient une donnée et…", options: ["deux pointeurs (suivant et précédent)", "un pointeur vers le nœud suivant", "un tableau", "rien d'autre"], a: 1, exp: "Une liste simple n'a qu'un pointeur « suivant ». Le pointeur « précédent » est propre à la liste doublement chaînée." },
  { topic: "listes", q: "Insérer en tête d'une liste chaînée coûte…", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], a: 0, exp: "On change juste quelques pointeurs, sans parcourir : O(1)." },
  { topic: "listes", q: "Accéder au k-ième élément d'une liste chaînée coûte…", options: ["O(1)", "O(n)", "O(log n)", "O(1) amorti"], a: 1, exp: "Il faut suivre les pointeurs un à un : O(n) dans le pire cas." },
  { topic: "listes", q: "Quelle liste permet de parcourir dans les deux sens ?", options: ["Liste simple", "Liste circulaire uniquement", "Liste doublement chaînée", "Aucune liste"], a: 2, exp: "Grâce aux pointeurs suivant ET précédent, on va dans les deux sens." },
  { topic: "listes", q: "Sur une liste circulaire, le dernier nœud pointe sur…", options: ["Nil", "lui-même", "le premier nœud", "le deuxième nœud"], a: 2, exp: "La liste forme une boucle : le dernier pointe sur le premier." },
  { topic: "listes", q: "Quel est le danger d'un parcours « TANT QUE p <> Nil » sur une liste circulaire ?", options: ["Une erreur de compilation", "Une boucle infinie", "Un accès O(1)", "Une perte de mémoire"], a: 1, exp: "Comme il n'y a pas de Nil, la boucle ne s'arrête jamais. Il faut mémoriser la tête." },
  { topic: "listes", q: "Pourquoi une liste chaînée convient-elle quand la taille est inconnue ?", options: ["Elle est toujours triée", "Elle grandit dynamiquement", "Elle utilise moins de pointeurs", "Elle n'a pas de nœuds"], a: 1, exp: "On alloue un nœud à la fois : la structure grandit selon le besoin." },

  { topic: "arbres", q: "Le parcours infixe d'un arbre binaire de recherche donne…", options: ["les valeurs triées", "la racine en premier", "les feuilles seulement", "l'ordre inverse"], a: 0, exp: "Infixe = Gauche, Racine, Droite. Dans un ABR, cela produit l'ordre croissant." },
  { topic: "arbres", q: "Quel parcours visite la racine en PREMIER ?", options: ["Infixe", "Postfixe", "Préfixe", "En largeur"], a: 2, exp: "Préfixe = Racine, Gauche, Droite : la racine d'abord." },
  { topic: "arbres", q: "Quel parcours visite la racine en DERNIER ?", options: ["Préfixe", "Infixe", "Postfixe", "En largeur"], a: 2, exp: "Postfixe = Gauche, Droite, Racine : la racine à la fin." },
  { topic: "arbres", q: "Le parcours en largeur visite les nœuds…", options: ["niveau par niveau", "en profondeur d'abord", "dans l'ordre alphabétique", "aléatoirement"], a: 0, exp: "Il visite la racine, puis tous les nœuds d'un niveau avant de descendre." },
  { topic: "arbres", q: "Dans un ABR, une valeur plus petite que la racine se place…", options: ["à droite", "à gauche", "n'importe où", "à la racine"], a: 1, exp: "ABR : plus petit à gauche, plus grand à droite." },
  { topic: "arbres", q: "Le parcours en largeur utilise quelle structure d'attente ?", options: ["Une pile (LIFO)", "Une file (FIFO)", "Un tableau trié", "Un arbre"], a: 1, exp: "On utilise une file : premier entré, premier sorti, pour traiter niveau par niveau." },
  { topic: "arbres", q: "Combien d'enfants un nœud d'arbre binaire a-t-il au maximum ?", options: ["1", "2", "3", "illimité"], a: 1, exp: "« Binaire » signifie au plus deux enfants : gauche et droite." },
  { topic: "arbres", q: "Un nœud sans aucun enfant s'appelle…", options: ["la racine", "une feuille", "une branche", "un pointeur"], a: 1, exp: "Une feuille est un nœud dont gauche et droite valent Nil." },

  { topic: "algorithmes", q: "Quelle est la complexité moyenne du tri à bulles ?", options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"], a: 3, exp: "Deux boucles imbriquées → O(n²)." },
  { topic: "algorithmes", q: "Quel tri a une complexité O(n log n) ?", options: ["Tri à bulles", "Tri par sélection", "Tri fusion", "Tri par insertion"], a: 2, exp: "Le tri fusion (et rapide) sont en O(n log n) en moyenne." },
  { topic: "algorithmes", q: "Le tri par insertion ressemble à…", options: ["ranger des cartes dans sa main", "chercher dans un dictionnaire", "un manège", "un train"], a: 0, exp: "On insère chaque carte à sa bonne place dans la partie déjà triée." },
  { topic: "algorithmes", q: "Un palindrome se lit…", options: ["seulement à l'envers", "de gauche à droite et de droite à gauche pareil", "en majuscules", "en chiffres romains"], a: 1, exp: "Ex. « elle », « anna », « ressasser » se lisent identiquement dans les deux sens." },
  { topic: "algorithmes", q: "Pour tester un palindrome, on compare…", options: ["le premier et le dernier caractère, puis on avance vers le milieu", "tous les caractères entre eux", "le mot avec lui-même", "seulement la première lettre"], a: 0, exp: "On compare les paires symétriques et on s'arrête au milieu : O(n)." },
  { topic: "algorithmes", q: "Compter les voyelles d'une chaîne coûte…", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2, exp: "On parcourt la chaîne une fois : O(n)." },
  { topic: "algorithmes", q: "Le tri par sélection consiste à…", options: ["insérer chaque élément à sa place", "chercher le plus petit et le placer au début", "diviser par un pivot", "fusionner deux moitiés"], a: 1, exp: "On sélectionne le minimum restant et on le place, puis on recommence." }
];
