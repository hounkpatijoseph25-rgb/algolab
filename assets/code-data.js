const CODING_CHALLENGES = [
  {
    id: "voyelles",
    title: "Compter les voyelles",
    topic: "Chaînes",
    level: "Facile",
    xp: 25,
    statement: `<p>Écris une fonction <code>CompterVoyelles(ch)</code> qui <strong>retourne le nombre de voyelles</strong> d'une chaîne (a, e, i, o, u, y, en majuscules et minuscules).</p><p class="muted">Exemple : « Bonjour » → 3 voyelles (o, o, u).</p>`,
    starter: `Fonction CompterVoyelles(ch en Chaîne) : Entier
Variables
   i, c : Entier
Début


Fin`,
    hints: [
      "Parcours la chaîne avec une boucle : POUR i de 1 à longueur(ch).",
      "Teste chaque caractère : SI ch[i] EST DANS \"aeiouyAEIOUY\".",
      "Initialise un compteur c à 0, puis fais c <- c + 1 quand c'est une voyelle.",
      "Termine par RETOURNER c."
    ],
    checks: [
      { label: "La fonction CompterVoyelles est déclarée", test: /fonction\s+comptervoyelles|procedure\s+comptervoyelles/, hint: "Commence par FONCTION CompterVoyelles(ch en Chaîne) : Entier." },
      { label: "Un compteur est initialisé à 0", test: /(?:<-|=)\s*0/, hint: "Ajoute une variable compteur et mets-la à 0 avant la boucle." },
      { label: "Tu parcours toute la chaîne", test: s => /(?:pour|tant\s*que|while|for)/.test(s) && /longueur\s*\(|taille\s*\(/.test(s), hint: "Utilise POUR i de 1 à longueur(ch) FAIRE." },
      { label: "Tu tests si le caractère est une voyelle", test: /aeiou/, hint: "Compare ch[i] aux voyelles, par ex. EST DANS \"aeiouyAEIOUY\"." },
      { label: "Tu incrémentes le compteur", test: /(?:<-|=)\s*[a-z0-9_]+\s*\+\s*1/, hint: "Quand c'est une voyelle : c <- c + 1." },
      { label: "Tu retournes le résultat", test: /retourner/, hint: "Termine par RETOURNER c." }
    ],
    solution: `Fonction CompterVoyelles(ch en Chaîne) : Entier
Variables
   i, c : Entier
Début
   c <- 0
   POUR i de 1 à longueur(ch) FAIRE
      SI ch[i] EST DANS "aeiouyAEIOUY" ALORS
         c <- c + 1
      FINSI
   FINPOUR
   RETOURNER c
FIN`
  },
  {
    id: "palindrome",
    title: "Tester un palindrome",
    topic: "Chaînes",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une fonction <code>EstPalindrome(mot, n)</code> qui renvoie <strong>VRAI</strong> si le mot se lit pareil dans les deux sens, <strong>FAUX</strong> sinon.</p><p class="muted">Exemples : « anna », « ressasser », « laval ».</p>`,
    starter: `Fonction EstPalindrome(mot en Chaîne, n en Entier) : Booléen
Variables
   i : Entier
   ok : Booléen
Début


Fin`,
    hints: [
      "Compare le 1er caractère avec le dernier : mot[i] et mot[n - i + 1].",
      "Avance i de 1 et arrête-toi au milieu : i <= n DIV 2.",
      "Dès qu'une paire diffère, mets ok à FAUX.",
      "Retourne ok à la fin."
    ],
    checks: [
      { label: "La fonction EstPalindrome est déclarée", test: /fonction\s+estpalindrome|procedure\s+estpalindrome/, hint: "Déclare FONCTION EstPalindrome(mot en Chaîne, n en Entier) : Booléen." },
      { label: "Tu compares les caractères symétriques", test: s => /mot\s*\[\s*i\s*\]/.test(s) && /mot\s*\[\s*n\s*-\s*i\s*\+\s*1\s*\]/.test(s), hint: "Compare mot[i] avec mot[n - i + 1]." },
      { label: "Tu t'arrêtes au milieu", test: /div\s*2/, hint: "La boucle doit s'arrêter à n DIV 2." },
      { label: "Tu détectes une différence", test: /<>|!=/, hint: "SI mot[i] <> mot[n-i+1] ALORS ok <- FAUX." },
      { label: "Tu retournes VRAI/FAUX", test: s => /retourner/.test(s) && /(vrai|faux|true|false)/.test(s), hint: "Termine par RETOURNER ok." }
    ],
    solution: `Fonction EstPalindrome(mot en Chaîne, n en Entier) : Booléen
Variables
   i : Entier
   ok : Booléen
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
FIN`
  },
  {
    id: "chiffres",
    title: "Chiffres distincts triés",
    topic: "Algorithmique",
    level: "Moyen",
    xp: 40,
    statement: `<p>Lis un entier et affiche ses <strong>chiffres distincts dans l'ordre croissant</strong>.</p><p class="muted">Exemple : 10 297 263 → 0 1 2 3 6 7 9.</p><p class="muted">Indice : utilise un tableau de 10 booléens « vu / pas vu ».</p>`,
    starter: `Algorithme ChiffresTries
Variables
   n, d, i : Entier
   vu : Tableau[10] de Booléen
Début


Fin`,
    hints: [
      "Mets tous les vu[i] à FAUX (i de 0 à 9).",
      "Découpe le nombre : d <- n MOD 10 puis n <- n DIV 10.",
      "Marque vu[d] <- VRAI à chaque chiffre rencontré.",
      "Affiche les i de 0 à 9 dont vu[i] est VRAI."
    ],
    checks: [
      { label: "Tu utilises un tableau de 10 booléens", test: /tableau\s*\[\s*10\s*\]/, hint: "Déclare vu : Tableau[10] de Booléen." },
      { label: "Tu extrais le dernier chiffre avec MOD 10", test: /mod\s*10/, hint: "d <- n MOD 10 donne le dernier chiffre." },
      { label: "Tu retires le dernier chiffre avec DIV 10", test: /div\s*10/, hint: "n <- n DIV 10 retire le dernier chiffre." },
      { label: "Tu parcours les chiffres de 0 à 9 pour afficher", test: /pour\s+i\s+de\s+0\s+a\s+9/, hint: "Fais une boucle POUR i de 0 à 9 pour l'initialisation et/ou l'affichage." },
      { label: "Tu affiches les chiffres marqués", test: /ecrire/, hint: "SI vu[i] = VRAI ALORS Ecrire(i)." }
    ],
    solution: `Algorithme ChiffresTries
Variables
   n, d, i : Entier
   vu : Tableau[10] de Booléen
Début
   POUR i de 0 à 9 FAIRE
      vu[i] <- FAUX
   FINPOUR
   Ecrire("Entrer un entier : ")
   Lire(n)
   n <- abs(n)
   SI n = 0 ALORS vu[0] <- VRAI FINSI
   TANT QUE n > 0 FAIRE
      d <- n MOD 10
      vu[d] <- VRAI
      n <- n DIV 10
   FINTANTQUE
   POUR i de 0 à 9 FAIRE
      SI vu[i] = VRAI ALORS Ecrire(i) FINSI
   FINPOUR
FIN`
  },
  {
    id: "maximum",
    title: "Indice du maximum",
    topic: "Tableaux",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une fonction <code>Maximum(tab, n)</code> qui retourne l'<strong>indice du plus grand élément</strong> d'un tableau.</p>`,
    starter: `Fonction Maximum(tab[n] en Entier) : Entier
Variables
   i, imax : Entier
Début


Fin`,
    hints: [
      "Suppose que le plus grand est le premier : imax <- 0.",
      "Parcours de i = 1 à n-1.",
      "Si tab[i] > tab[imax], alors imax <- i.",
      "Retourne imax."
    ],
    checks: [
      { label: "Tu initialises avec le premier élément", test: /(?:imax|max)\s*(?:<-|=)\s*0|tab\s*\[\s*0\s*\]/, hint: "Pars de tab[0] / imax <- 0." },
      { label: "Tu parcours le tableau", test: /(?:pour|tant\s*que|while|for)/, hint: "Fais une boucle sur les indices." },
      { label: "Tu compares chaque élément", test: s => /tab\s*\[\s*i\s*\]/.test(s) && />/.test(s), hint: "Compare tab[i] avec le maximum courant." },
      { label: "Tu mets à jour l'indice du maximum", test: /imax\s*(?:<-|=)\s*i/, hint: "imax <- i quand tab[i] est plus grand." },
      { label: "Tu retournes l'indice", test: /retourner/, hint: "Termine par RETOURNER imax." }
    ],
    solution: `Fonction Maximum(tab[n] en Entier) : Entier
Variables
   i, imax : Entier
Début
   imax <- 0
   POUR i de 1 à n-1 FAIRE
      SI tab[i] > tab[imax] ALORS
         imax <- i
      FINSI
   FINPOUR
   RETOURNER imax
FIN`
  },
  {
    id: "rechseq",
    title: "Recherche linéaire",
    topic: "Recherche",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une fonction <code>RechSeq(tab, n, valeur)</code> qui renvoie l'<strong>indice</strong> de la valeur, ou <strong>-1</strong> si elle est absente.</p>`,
    starter: `Fonction RechSeq(tab[n] en Entier, valeur en Entier) : Entier
Variables
   i : Entier
Début


Fin`,
    hints: [
      "Parcours les indices de 0 à n-1.",
      "Si tab[i] = valeur, retourne i.",
      "Si la boucle se termine sans trouver, retourne -1."
    ],
    checks: [
      { label: "La fonction RechSeq est déclarée", test: /fonction\s+rechseq|fonction\s+recherche/, hint: "Déclare FONCTION RechSeq(...)." },
      { label: "Tu parcours le tableau", test: /(?:tant\s*que|pour|while|for)/, hint: "Utilise une boucle sur i." },
      { label: "Tu compares tab[i] à la valeur", test: /tab\s*\[\s*i\s*\]\s*=\s*valeur/, hint: "SI tab[i] = valeur ALORS ..." },
      { label: "Tu retournes l'indice si trouvé", test: /retourner\s+i\b|retourner\s+1\b|retourner\s+vrai/, hint: "Retourne i quand tu trouves." },
      { label: "Tu retournes -1 si absent", test: /retourner\s+-1|retourner\s+faux/, hint: "Après la boucle, RETOURNER -1." }
    ],
    solution: `Fonction RechSeq(tab[n] en Entier, valeur en Entier) : Entier
Variables
   i : Entier
Début
   i <- 0
   TANT QUE i < n FAIRE
      SI tab[i] = valeur ALORS
         RETOURNER i
      FINSI
      i <- i + 1
   FINTANTQUE
   RETOURNER -1
FIN`
  },
  {
    id: "rechdicho",
    title: "Recherche binaire",
    topic: "Recherche",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une fonction <code>RechDicho(tab, n, valeur)</code> sur un tableau <strong>trié</strong> : elle coupe l'intervalle en deux à chaque étape (recherche <strong>O(log n)</strong>).</p>`,
    starter: `Fonction RechDicho(tab[n] en Entier, valeur en Entier) : Entier
Variables
   debut, fin, milieu : Entier
Début


Fin`,
    hints: [
      "Garde deux bornes : debut <- 0 et fin <- n - 1.",
      "Tant que debut <= fin, calcule milieu <- (debut + fin) DIV 2.",
      "Si tab[milieu] < valeur, cherche à droite (debut <- milieu + 1), sinon à gauche."
    ],
    checks: [
      { label: "Tu utilises une variable milieu", test: /milieu/, hint: "Calcule milieu <- (debut + fin) DIV 2." },
      { label: "Tu calcules le milieu avec DIV 2", test: /div\s*2|floor/, hint: "milieu <- (debut + fin) DIV 2." },
      { label: "Tu gères les bornes debut / fin", test: s => /debut|first/.test(s) && /fin\b|last/.test(s), hint: "Utilise debut et fin pour délimiter la zone." },
      { label: "Tu compares tab[milieu] à la valeur", test: /tab\s*\[\s*milieu\s*\]/, hint: "Teste tab[milieu] = valeur, < valeur, > valeur." },
      { label: "Tu retournes un résultat", test: /retourner/, hint: "Retourne milieu si trouvé, -1 sinon." }
    ],
    solution: `Fonction RechDicho(tab[n] en Entier, valeur en Entier) : Entier
Variables
   debut, fin, milieu : Entier
Début
   debut <- 0
   fin   <- n - 1
   TANT QUE debut <= fin FAIRE
      milieu <- (debut + fin) DIV 2
      SI tab[milieu] = valeur ALORS
         RETOURNER milieu
      SINON SI tab[milieu] < valeur ALORS
         debut <- milieu + 1
      SINON
         fin <- milieu - 1
      FINSI
   FINTANTQUE
   RETOURNER -1
FIN`
  },
  {
    id: "infixe",
    title: "Parcours infixe d'un arbre",
    topic: "Arbres",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une procédure récursive <code>Infixe(A)</code> qui affiche les valeurs d'un arbre binaire dans l'ordre <strong>Gauche → Racine → Droite</strong>.</p>`,
    starter: `Procédure Infixe(A en ^Noeud)
Début

Fin`,
    hints: [
      "Teste d'abord SI A <> Nil.",
      "Appelle Infixe(A^.gauche), puis Ecrire(A^.valeur), puis Infixe(A^.droite)."
    ],
    checks: [
      { label: "La procédure Infixe est déclarée", test: /procedure\s+infixe|fonction\s+infixe/, hint: "Déclare PROCÉDURE Infixe(A en ^Noeud)." },
      { label: "Tu testes A <> Nil", test: /<>\s*nil|!=\s*nil/, hint: "SI A <> Nil ALORS ..." },
      { label: "Tu appelles le sous-arbre gauche ET droit", test: s => /gauche/.test(s) && /droite/.test(s), hint: "Appelle Infixe sur gauche puis sur droite." },
      { label: "Tu affiches la valeur de la racine", test: /ecrire|affiche|print/, hint: "Ecrire(A^.valeur) entre les deux appels." },
      { label: "Ordre Gauche → Racine → Droite respecté", test: s => { const g = s.indexOf("gauche"); const v = Math.min.apply(null, ["ecrire","affiche","valeur"].map(x => s.indexOf(x)).filter(i => i >= 0)); const d = s.indexOf("droite"); return g >= 0 && v >= 0 && d >= 0 && g < v && v < d; }, hint: "L'ordre doit être : gauche, puis valeur, puis droite." }
    ],
    solution: `Procédure Infixe(A en ^Noeud)
Début
   SI A <> Nil ALORS
      Infixe(A^.gauche)
      Ecrire(A^.valeur)
      Infixe(A^.droite)
   FINSI
FIN`
  },
  {
    id: "bulles",
    title: "Tri à bulles",
    topic: "Tris",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une procédure <code>TriBulles(tab, n)</code> qui trie le tableau par la méthode des <strong>bulles</strong> (échange des voisins mal ordonnés).</p>`,
    starter: `Procédure TriBulles(Var tab[n] en Entier)
Variables
   i, j, temp : Entier
Début


Fin`,
    hints: [
      "Deux boucles imbriquées : i de 0 à n-2, j de 0 à n-2-i.",
      "Si tab[j] > tab[j+1], échange-les via une variable temp.",
      "À la fin de chaque passage, le plus grand est déjà en place."
    ],
    checks: [
      { label: "La procédure TriBulles est déclarée", test: /tri\s*bulles|tribulles/, hint: "Déclare PROCÉDURE TriBulles(...)." },
      { label: "Tu utilises deux boucles imbriquées", test: s => (s.match(/pour|while|for|tant\s*que/g) || []).length >= 2, hint: "Il faut deux boucles : une pour les passages, une pour les voisins." },
      { label: "Tu compares les voisins tab[j] et tab[j+1]", test: /tab\s*\[\s*j\s*\]\s*>\s*tab\s*\[\s*j\s*\+\s*1\s*\]/, hint: "SI tab[j] > tab[j+1] ALORS ..." },
      { label: "Tu échanges avec une variable temporaire", test: /temp|aux|tmp/, hint: "temp <- tab[j] ; tab[j] <- tab[j+1] ; tab[j+1] <- temp." }
    ],
    solution: `Procédure TriBulles(Var tab[n] en Entier)
Variables
   i, j, temp : Entier
Début
   POUR i de 0 à n-2 FAIRE
      POUR j de 0 à n-2-i FAIRE
         SI tab[j] > tab[j+1] ALORS
            temp    <- tab[j]
            tab[j]  <- tab[j+1]
            tab[j+1]<- temp
         FINSI
      FINPOUR
   FINPOUR
FIN`
  },
  {
    id: "nbptris",
    title: "Nombre de paniers à 3 points",
    topic: "Listes",
    level: "Facile",
    xp: 30,
    statement: `<p>Un <code>Match</code> est une liste chaînée de <code>Panier</code>. Écris <code>nbptris(M)</code> qui retourne le <strong>nombre de paniers à 3 points</strong> (<code>np = 3</code>).</p>`,
    starter: `Fonction nbptris(M en Match) : Entier
Variables
   p : ^Panier
   c : Entier
Début


Fin`,
    hints: [
      "Initialise c <- 0 et p <- M.premier.",
      "Parcours avec TANT QUE p <> Nil.",
      "Si p^.np = 3, incrémente c. Avance avec p <- p^.suivant."
    ],
    checks: [
      { label: "La fonction nbptris est déclarée", test: /fonction\s+nbptris/, hint: "Déclare FONCTION nbptris(M en Match) : Entier." },
      { label: "Tu parcours la liste", test: /(?:tant\s*que|pour|while)/, hint: "TANT QUE p <> Nil FAIRE ..." },
      { label: "Tu testes np = 3", test: /np\s*=\s*3|np\s*==\s*3/, hint: "SI p^.np = 3 ALORS ..." },
      { label: "Tu avances avec le pointeur suivant", test: /\.suivant|\.suiv\b/, hint: "p <- p^.suivant pour passer au panier suivant." },
      { label: "Tu retournes le compteur", test: /retourner/, hint: "Termine par RETOURNER c." }
    ],
    solution: `Fonction nbptris(M en Match) : Entier
Variables
   p : ^Panier
   c : Entier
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
FIN`
  },
  {
    id: "pointslebron",
    title: "Points marqués par LeBron",
    topic: "Listes",
    level: "Facile",
    xp: 30,
    statement: `<p>Toujours sur le <code>Match</code> (liste de paniers), écris <code>pointsLeBron(M)</code> qui retourne la <strong>somme des points marqués par « LeBron »</strong>.</p>`,
    starter: `Fonction pointsLeBron(M en Match) : Entier
Variables
   p : ^Panier
   total : Entier
Début


Fin`,
    hints: [
      "Parcours tous les paniers comme pour nbptris.",
      "Si p^.pauteur = \"LeBron\", ajoute p^.np à total.",
      "N'oublie pas de retourner total."
    ],
    checks: [
      { label: "La fonction pointsLeBron est déclarée", test: /fonction\s+pointslebron/, hint: "Déclare FONCTION pointsLeBron(M en Match) : Entier." },
      { label: "Tu testes l'auteur LeBron", test: /pauteur\s*=\s*["']lebron["']/, hint: "SI p^.pauteur = \"LeBron\" ALORS ..." },
      { label: "Tu additionnes les points (np)", test: s => /np/.test(s) && /\+/.test(s), hint: "total <- total + p^.np." },
      { label: "Tu parcours la liste", test: s => /(?:tant\s*que|while|pour)/.test(s) && /\.suivant|\.suiv\b/.test(s), hint: "TANT QUE p <> Nil, puis p <- p^.suivant." },
      { label: "Tu retournes le total", test: /retourner/, hint: "Termine par RETOURNER total." }
    ],
    solution: `Fonction pointsLeBron(M en Match) : Entier
Variables
   p : ^Panier
   total : Entier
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
FIN`
  },
  {
    id: "nbcases3",
    title: "Awalé : cases valant 3",
    topic: "Listes",
    level: "Moyen",
    xp: 35,
    statement: `<p>Une liste <code>Awale</code> contient des <code>doubleCase</code> (chacune a <code>Case1</code>, <code>Case2</code>, <code>suiv</code>). Écris <code>nbCases3(A)</code> qui compte les nœuds dont <strong>au moins une</strong> des deux cases vaut 3.</p>`,
    starter: `Fonction nbCases3(A en Awale) : Entier
Variables
   p : ^doubleCase
   c : Entier
Début


Fin`,
    hints: [
      "Parcours avec p <- A.premier puis p^.suiv.",
      "Teste (Case1.caseval = 3) OU (Case2.caseval = 3).",
      "Attention : « au moins une » → utilise OU, pas ET."
    ],
    checks: [
      { label: "La fonction nbCases3 est déclarée", test: /fonction\s+nbcases3|fonction\s+nbcases/, hint: "Déclare FONCTION nbCases3(A en Awale) : Entier." },
      { label: "Tu testes Case1 = 3", test: /case1\.caseval\s*=\s*3/, hint: "p^.Case1.caseval = 3." },
      { label: "Tu testes Case2 = 3", test: /case2\.caseval\s*=\s*3/, hint: "p^.Case2.caseval = 3." },
      { label: "Tu utilises OU (au moins une)", test: /\bou\b|\bor\b|\|\|/, hint: "La condition doit utiliser OU." },
      { label: "Tu parcours avec suiv", test: /\.suiv/, hint: "p <- p^.suiv." },
      { label: "Tu retournes le compteur", test: /retourner/, hint: "Termine par RETOURNER c." }
    ],
    solution: `Fonction nbCases3(A en Awale) : Entier
Variables
   p : ^doubleCase
   c : Entier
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
FIN`
  },
  {
    id: "affichelist",
    title: "Afficher une liste de mots",
    topic: "Listes",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une procédure <code>afficheList(L)</code> qui affiche chaque <code>mot</code> d'une liste chaînée, <strong>un par ligne</strong>.</p>`,
    starter: `Procédure afficheList(L en ListeMots)
Variables
   p : ^NoeudMot
Début


Fin`,
    hints: [
      "Place-toi sur la tête : p <- L.premier.",
      "Parcours avec TANT QUE p <> Nil.",
      "Affiche p^.mot, puis avance avec p <- p^.suivant."
    ],
    checks: [
      { label: "Tu pars de la tête de liste", test: /p\s*(?:<-|=)\s*l\.premier|p\s*(?:<-|=)\s*liste\.premier/, hint: "p <- L.premier." },
      { label: "Tu parcours la liste", test: /(?:tant\s*que|pour|while)/, hint: "TANT QUE p <> Nil FAIRE ..." },
      { label: "Tu affiches le mot", test: /\.mot\b/, hint: "Ecrire(p^.mot)." },
      { label: "Tu avances avec suivant", test: /\.suivant|\.suiv\b/, hint: "p <- p^.suivant." },
      { label: "Tu utilises Ecrire", test: /ecrire|affiche|print/, hint: "Utilise Ecrire(...) pour afficher." }
    ],
    solution: `Procédure afficheList(L en ListeMots)
Variables
   p : ^NoeudMot
Début
   p <- L.premier
   TANT QUE p <> Nil FAIRE
      Ecrire(p^.mot)
      p <- p^.suivant
   FINTANTQUE
FIN`
  },
  {
    id: "structure-heure",
    title: "Déclarer une structure Heure",
    topic: "Structures",
    level: "Facile",
    xp: 25,
    statement: `<p>Déclare une structure <code>Heure</code> avec trois champs entiers : <code>h</code>, <code>mn</code>, <code>s</code>.</p>`,
    starter: `STRUCTURE Heure

FIN STRUCTURE`,
    hints: [
      "Utilise la syntaxe : STRUCTURE Nom ... FIN STRUCTURE.",
      "Chaque champ s'écrit : nom en Type.",
      "Les trois champs sont en Entier."
    ],
    checks: [
      { label: "La structure s'appelle Heure", test: /structure\s+heure/, hint: "STRUCTURE Heure." },
      { label: "Le champ h est en Entier", test: /\bh\s+en\s+entier/, hint: "h en Entier." },
      { label: "Le champ mn est en Entier", test: /\bmn\s+en\s+entier/, hint: "mn en Entier." },
      { label: "Le champ s est en Entier", test: /\bs\s+en\s+entier/, hint: "s en Entier." },
      { label: "La structure est fermée", test: /fin\s*structure/, hint: "Termine par FIN STRUCTURE." }
    ],
    solution: `STRUCTURE Heure
   h  en Entier
   mn en Entier
   s  en Entier
FIN STRUCTURE`
  },
  {
    id: "remplirtab",
    title: "Remplir un tableau d'Heures",
    topic: "Structures",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une procédure <code>RemplirTab(T)</code> qui remplit au clavier un <code>Tableau[10] de Heure</code>.</p>`,
    starter: `Procédure RemplirTab(Var T : Tableau[10] de Heure)
Variables
   i : Entier
Début


Fin`,
    hints: [
      "Boucle POUR i de 0 à 9.",
      "Lis les trois champs : T[i].h, T[i].mn, T[i].s.",
      "Utilise Lire(...) pour chaque champ."
    ],
    checks: [
      { label: "La procédure RemplirTab est déclarée", test: /procedure\s+remplirtab|fonction\s+remplirtab/, hint: "Déclare PROCÉDURE RemplirTab(...)." },
      { label: "Tu parcours les 10 cellules", test: /pour\s+i\s+de\s+0\s+a\s+9/, hint: "POUR i de 0 à 9 FAIRE." },
      { label: "Tu lis le champ h", test: /t\s*\[\s*i\s*\]\.h/, hint: "Lire(T[i].h)." },
      { label: "Tu lis les champs mn et s", test: s => /\.mn/.test(s) && /\.s\b/.test(s), hint: "Lire(T[i].mn) et Lire(T[i].s)." },
      { label: "Tu utilises Lire", test: /lire/, hint: "Utilise Lire(...) pour la saisie." }
    ],
    solution: `Procédure RemplirTab(Var T : Tableau[10] de Heure)
Variables
   i : Entier
Début
   POUR i de 0 à 9 FAIRE
      Ecrire("Heure numéro ", i)
      Lire(T[i].h, T[i].mn, T[i].s)
   FINPOUR
FIN`
  },
  {
    id: "prefixe",
    title: "Parcours préfixe d'un arbre",
    topic: "Arbres",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une procédure récursive <code>Prefixe(A)</code> qui affiche les nœuds d'un arbre binaire dans l'ordre <strong>Racine → Gauche → Droite</strong>.</p><p>On affiche la valeur du nœud <em>avant</em> de descendre dans ses sous-arbres.</p>`,
    starter: `Procédure Prefixe(A : ^Noeud)
Début

Fin`,
    hints: [
      "Teste d'abord si A <> Nil.",
      "Affiche A^.valeur en premier.",
      "Appelle ensuite Prefixe(A^.gauche) puis Prefixe(A^.droite)."
    ],
    checks: [
      { label: "La procédure Prefixe est déclarée", test: /procedure\s+prefixe|fonction\s+prefixe/, hint: "Déclare PROCÉDURE Prefixe(A)." },
      { label: "Tu testes le cas A = Nil", test: /<>\s*nil|!=\s*nil/, hint: "SI A <> Nil ALORS ... FINSI." },
      { label: "Tu affiches la valeur du nœud", test: /ecrire|affiche|print/, hint: "Ecrire(A^.valeur)." },
      { label: "Tu descends à gauche et à droite", test: s => /gauche/.test(s) && /droite/.test(s), hint: "Appelle Prefixe(A^.gauche) et Prefixe(A^.droite)." },
      { label: "Tu fais les deux appels récursifs", test: s => (s.match(/prefixe\s*\(/g) || []).length >= 3, hint: "Il faut deux appels récursifs en plus de la déclaration." },
      { label: "La racine est affichée avant les sous-arbres", test: s => {
          const v = s.search(/ecrire|affiche|print|\.valeur/);
          const g = s.indexOf("gauche");
          const d = s.indexOf("droite");
          return v >= 0 && g >= 0 && d >= 0 && v < g && g < d;
        }, hint: "Ordre préfixe : afficher, puis gauche, puis droite." }
    ],
    solution: `Procédure Prefixe(A : ^Noeud)
Début
   SI A <> Nil ALORS
      Ecrire(A^.valeur)
      Prefixe(A^.gauche)
      Prefixe(A^.droite)
   FINSI
FIN`
  },
  {
    id: "postfixe",
    title: "Parcours postfixe d'un arbre",
    topic: "Arbres",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une procédure récursive <code>Postfixe(A)</code> qui affiche les nœuds dans l'ordre <strong>Gauche → Droite → Racine</strong>.</p><p>On affiche la valeur du nœud <em>après</em> avoir traité ses deux sous-arbres.</p>`,
    starter: `Procédure Postfixe(A : ^Noeud)
Début

Fin`,
    hints: [
      "Teste d'abord si A <> Nil.",
      "Descends d'abord à gauche, puis à droite.",
      "Affiche A^.valeur seulement à la fin."
    ],
    checks: [
      { label: "La procédure Postfixe est déclarée", test: /procedure\s+postfixe|fonction\s+postfixe/, hint: "Déclare PROCÉDURE Postfixe(A)." },
      { label: "Tu testes le cas A = Nil", test: /<>\s*nil|!=\s*nil/, hint: "SI A <> Nil ALORS ... FINSI." },
      { label: "Tu descends à gauche et à droite", test: s => /gauche/.test(s) && /droite/.test(s), hint: "Appelle Postfixe(A^.gauche) et Postfixe(A^.droite)." },
      { label: "Tu fais les deux appels récursifs", test: s => (s.match(/postfixe\s*\(/g) || []).length >= 3, hint: "Il faut deux appels récursifs en plus de la déclaration." },
      { label: "Tu affiches la valeur", test: /ecrire|affiche|print/, hint: "Ecrire(A^.valeur)." },
      { label: "La racine est affichée après les sous-arbres", test: s => {
          const v = s.search(/ecrire|affiche|print|\.valeur/);
          const g = s.indexOf("gauche");
          const d = s.indexOf("droite");
          return v >= 0 && g >= 0 && d >= 0 && g < d && d < v;
        }, hint: "Ordre postfixe : gauche, droite, puis afficher la racine." }
    ],
    solution: `Procédure Postfixe(A : ^Noeud)
Début
   SI A <> Nil ALORS
      Postfixe(A^.gauche)
      Postfixe(A^.droite)
      Ecrire(A^.valeur)
   FINSI
FIN`
  },
  {
    id: "largeur",
    title: "Parcours en largeur d'un arbre",
    topic: "Arbres",
    level: "Difficile",
    xp: 50,
    statement: `<p>Écris une procédure <code>Largeur(A)</code> qui parcourt l'arbre <strong>niveau par niveau</strong> en utilisant une <strong>file</strong> (FIFO).</p><p>On enfile la racine, puis tant que la file n'est pas vide : défiler, afficher, enfiler les fils gauche et droit.</p>`,
    starter: `Procédure Largeur(A : ^Noeud)
Variables
   F : File
   p : ^Noeud
Début

Fin`,
    hints: [
      "Enfile la racine si A <> Nil.",
      "Tant que la file n'est pas vide : p <- Defiler(F).",
      "Affiche p^.valeur, puis enfile p^.gauche et p^.droite s'ils existent."
    ],
    checks: [
      { label: "La procédure Largeur est déclarée", test: /procedure\s+largeur|fonction\s+largeur/, hint: "Déclare PROCÉDURE Largeur(A)." },
      { label: "Tu utilises une file", test: /file|enfiler|defiler/, hint: "Déclare une variable de type File." },
      { label: "Tu enfiles des nœuds", test: /enfiler/, hint: "Utilise Enfiler(F, ...)." },
      { label: "Tu défiles des nœuds", test: /defiler/, hint: "Utilise p <- Defiler(F)." },
      { label: "Tu explores gauche et droite", test: s => /gauche/.test(s) && /droite/.test(s), hint: "Enfile p^.gauche et p^.droite." },
      { label: "Tu affiches la valeur du nœud", test: /ecrire|affiche|print/, hint: "Ecrire(p^.valeur)." },
      { label: "Tu boucles tant que la file n'est pas vide", test: /tant\s*que|while/, hint: "TANT QUE la file n'est pas vide FAIRE ... FINTANTQUE." }
    ],
    solution: `Procédure Largeur(A : ^Noeud)
Variables
   F : File
   p : ^Noeud
Début
   SI A <> Nil ALORS
      Enfiler(F, A)
   FINSI
   TANT QUE FileNonVide(F) FAIRE
      p <- Defiler(F)
      Ecrire(p^.valeur)
      SI p^.gauche <> Nil ALORS Enfiler(F, p^.gauche) FINSI
      SI p^.droite <> Nil ALORS Enfiler(F, p^.droite) FINSI
   FINTANTQUE
FIN`
  },
  {
    id: "inserertete",
    title: "Liste chaînée : insertion en tête",
    topic: "Listes",
    level: "Facile",
    xp: 35,
    statement: `<p>Écris une fonction <code>AjouterTete(L, v)</code> qui insère la valeur <code>v</code> au <strong>début</strong> de la liste <code>L</code>.</p><p>Le nouveau nœud pointe vers l'ancienne tête, puis devient la nouvelle tête.</p>`,
    starter: `Fonction AjouterTete(L : Liste, v : Entier) : Liste
Variables
   p : ^Noeud
Début

   RETOURNER L
Fin`,
    hints: [
      "Alloue un nouveau nœud p.",
      "p^.valeur <- v et p^.suivant <- L.premier.",
      "Enfin L.premier <- p."
    ],
    checks: [
      { label: "La fonction d'insertion en tête est déclarée", test: /ajoutertete|inserertete/, hint: "Déclare FONCTION AjouterTete(L, v)." },
      { label: "Tu alloues un nœud", test: /allouer/, hint: "p <- allouer(taille(Noeud))." },
      { label: "Tu ranges la valeur dans le nœud", test: /valeur/, hint: "p^.valeur <- v." },
      { label: "Le nœud pointe vers l'ancienne tête", test: /\.suivant\s*(?:<-|=)\s*l\.premier/, hint: "p^.suivant <- L.premier." },
      { label: "La tête devient le nouveau nœud", test: /l\.premier\s*(?:<-|=)\s*p\b/, hint: "L.premier <- p." },
      { label: "Tu renvoies la liste", test: /retourner/, hint: "RETOURNER L." }
    ],
    solution: `Fonction AjouterTete(L : Liste, v : Entier) : Liste
Variables
   p : ^Noeud
Début
   p <- allouer(taille(Noeud))
   p^.valeur <- v
   p^.suivant <- L.premier
   L.premier <- p
   RETOURNER L
Fin`
  },
  {
    id: "insererqueue",
    title: "Liste chaînée : insertion en queue",
    topic: "Listes",
    level: "Moyen",
    xp: 45,
    statement: `<p>Écris une fonction <code>AjouterQueue(L, v)</code> qui insère la valeur <code>v</code> à la <strong>fin</strong> de la liste <code>L</code>.</p><p>Attention au cas de la liste vide. Sinon, parcours jusqu'au dernier nœud et chaîne le nouveau derrière lui.</p>`,
    starter: `Fonction AjouterQueue(L : Liste, v : Entier) : Liste
Variables
   p, p2 : ^Noeud
Début

   RETOURNER L
Fin`,
    hints: [
      "Alloue p, affecte la valeur et p^.suivant <- Nil.",
      "Si L.premier = Nil, la liste était vide : L.premier <- p.",
      "Sinon parcours avec p2 jusqu'à p2^.suivant = Nil, puis p2^.suivant <- p."
    ],
    checks: [
      { label: "La fonction d'insertion en queue est déclarée", test: /ajouterqueue|insererqueue/, hint: "Déclare FONCTION AjouterQueue(L, v)." },
      { label: "Tu alloues un nœud", test: /allouer/, hint: "p <- allouer(taille(Noeud))." },
      { label: "Le nouveau nœud termine la liste", test: /\.suivant\s*(?:<-|=)\s*nil/, hint: "p^.suivant <- Nil." },
      { label: "Tu gères le cas de la liste vide", test: /l\.premier\s*=\s*nil/, hint: "SI L.premier = Nil ALORS L.premier <- p." },
      { label: "Tu parcours jusqu'au dernier nœud", test: /tant\s*que|while/, hint: "TANT QUE p2^.suivant <> Nil FAIRE p2 <- p2^.suivant." },
      { label: "Tu chaînes le nouveau nœud après le dernier", test: /\.suivant\s*(?:<-|=)\s*p\b/, hint: "p2^.suivant <- p." },
      { label: "Tu renvoies la liste", test: /retourner/, hint: "RETOURNER L." }
    ],
    solution: `Fonction AjouterQueue(L : Liste, v : Entier) : Liste
Variables
   p, p2 : ^Noeud
Début
   p <- allouer(taille(Noeud))
   p^.valeur <- v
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
Fin`
  },
  {
    id: "supprimertete",
    title: "Liste chaînée : suppression en tête",
    topic: "Listes",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une procédure <code>SupprimerTete(L)</code> qui retire le premier nœud de la liste <code>L</code>.</p><p>Vérifie que la liste n'est pas vide, puis fais avancer la tête vers le nœud suivant.</p>`,
    starter: `Procédure SupprimerTete(Var L : Liste)
Début

Fin`,
    hints: [
      "Teste SI L.premier <> Nil ALORS.",
      "Fais avancer la tête : L.premier <- L.premier^.suivant."
    ],
    checks: [
      { label: "La procédure SupprimerTete est déclarée", test: /supprimertete/, hint: "Déclare PROCÉDURE SupprimerTete(L)." },
      { label: "Tu vérifies que la liste n'est pas vide", test: /l\.premier\s*<>\s*nil|l\.premier\s*!=\s*nil/, hint: "SI L.premier <> Nil ALORS ... FINSI." },
      { label: "Tu déplaces la tête vers le suivant", test: /l\.premier\s*(?:<-|=)\s*l\.premier\^?\.suivant/, hint: "L.premier <- L.premier^.suivant." }
    ],
    solution: `Procédure SupprimerTete(Var L : Liste)
Début
   SI L.premier <> Nil ALORS
      L.premier <- L.premier^.suivant
   FINSI
Fin`
  },
  {
    id: "longueurliste",
    title: "Liste chaînée : longueur",
    topic: "Listes",
    level: "Facile",
    xp: 30,
    statement: `<p>Écris une fonction <code>Longueur(L)</code> qui renvoie le nombre de nœuds de la liste.</p><p>Parcours la liste du premier nœud jusqu'à Nil en comptant chaque nœud rencontré.</p>`,
    starter: `Fonction Longueur(L : Liste) : Entier
Variables
   p : ^Noeud
   n : Entier
Début

   RETOURNER n
Fin`,
    hints: [
      "Initialise n <- 0 puis p <- L.premier.",
      "TANT QUE p <> Nil : n <- n + 1, puis p <- p^.suivant.",
      "Renvoie n à la fin."
    ],
    checks: [
      { label: "La fonction Longueur est déclarée", test: /longueurliste|fonction\s+longueur/, hint: "Déclare FONCTION Longueur(L)." },
      { label: "Tu initialises le compteur à 0", test: /(?:n|c|compteur|long)\s*(?:<-|=)\s*0/, hint: "n <- 0." },
      { label: "Tu démarres au premier nœud", test: /p\s*(?:<-|=)\s*l\.premier/, hint: "p <- L.premier." },
      { label: "Tu parcours tant que p <> Nil", test: /tant\s*que|while/, hint: "TANT QUE p <> Nil FAIRE ... FINTANTQUE." },
      { label: "Tu avances au nœud suivant", test: /\.suivant/, hint: "p <- p^.suivant." },
      { label: "Tu renvoies la longueur", test: /retourner/, hint: "RETOURNER n." }
    ],
    solution: `Fonction Longueur(L : Liste) : Entier
Variables
   p : ^Noeud
   n : Entier
Début
   n <- 0
   p <- L.premier
   TANT QUE p <> Nil FAIRE
      n <- n + 1
      p <- p^.suivant
   FINTANTQUE
   RETOURNER n
Fin`
  },
  {
    id: "structdouble",
    title: "Liste double : déclaration de la structure",
    topic: "Listes doublement chaînées",
    level: "Facile",
    xp: 30,
    statement: `<p>Déclare la structure d'un nœud <strong>doublement chaîné</strong> : chaque nœud contient une <code>valeur</code>, un pointeur <code>suivant</code> et un pointeur <code>precedent</code>.</p><p>Déclare aussi la structure <code>Liste</code> avec un pointeur <code>premier</code> et un pointeur <code>dernier</code>.</p>`,
    starter: `STRUCTURE Noeud

FIN STRUCTURE

STRUCTURE Liste

FIN STRUCTURE`,
    hints: [
      "Le nœud contient valeur, suivant, precedent (tous en ^Noeud sauf la valeur).",
      "La liste garde premier et dernier pour accéder aux deux extrémités.",
      "N'oublie pas FIN STRUCTURE."
    ],
    checks: [
      { label: "La structure Noeud est déclarée", test: /structure\s+noeud/, hint: "STRUCTURE Noeud ... FIN STRUCTURE." },
      { label: "Le nœud a un pointeur suivant", test: /suivant\s+en\s+\^?\s*noeud/, hint: "suivant en ^Noeud." },
      { label: "Le nœud a un pointeur precedent", test: /precedent\s+en\s+\^?\s*noeud/, hint: "precedent en ^Noeud." },
      { label: "La structure Liste est déclarée", test: /structure\s+liste/, hint: "STRUCTURE Liste ... FIN STRUCTURE." },
      { label: "La liste a un premier", test: /premier\s+en\s+\^?\s*noeud/, hint: "premier en ^Noeud." },
      { label: "La liste a un dernier", test: /dernier\s+en\s+\^?\s*noeud/, hint: "dernier en ^Noeud." },
      { label: "Les structures sont fermées", test: s => (s.match(/fin\s*structure/g) || []).length >= 2, hint: "Deux fois FIN STRUCTURE." }
    ],
    solution: `STRUCTURE Noeud
   valeur    en Entier
   suivant   en ^Noeud
   precedent en ^Noeud
FIN STRUCTURE

STRUCTURE Liste
   premier en ^Noeud
   dernier en ^Noeud
FIN STRUCTURE`
  },
  {
    id: "inserertetedouble",
    title: "Liste double : insertion en tête",
    topic: "Listes doublement chaînées",
    level: "Difficile",
    xp: 50,
    statement: `<p>Écris une procédure <code>InsererTeteDouble(L, v)</code> qui insère <code>v</code> en tête d'une liste doublement chaînée.</p><p>Il faut mettre à jour <code>suivant</code> du nouveau nœud, le <code>precedent</code> de l'ancienne tête, et gérer le cas où la liste était vide (<code>dernier</code>).</p>`,
    starter: `Procédure InsererTeteDouble(Var L : Liste, v : Entier)
Variables
   p : ^Noeud
Début

Fin`,
    hints: [
      "Alloue p, affecte la valeur, et p^.precedent <- Nil.",
      "p^.suivant <- L.premier.",
      "Si L.premier <> Nil, alors L.premier^.precedent <- p, sinon L.dernier <- p.",
      "Enfin L.premier <- p."
    ],
    checks: [
      { label: "La procédure est déclarée", test: /inserertetedouble|inserertete\s*double|ajoutertetedouble/, hint: "Déclare PROCÉDURE InsererTeteDouble(L, v)." },
      { label: "Tu alloues un nœud", test: /allouer/, hint: "p <- allouer(taille(Noeud))." },
      { label: "Le precedent du nouveau nœud vaut Nil", test: /precedent\s*(?:<-|=)\s*nil/, hint: "p^.precedent <- Nil." },
      { label: "Le nouveau nœud pointe vers l'ancienne tête", test: /\.suivant\s*(?:<-|=)\s*l\.premier/, hint: "p^.suivant <- L.premier." },
      { label: "Tu mets à jour le precedent de l'ancienne tête", test: /l\.premier\^?\.precedent\s*(?:<-|=)\s*p/, hint: "L.premier^.precedent <- p." },
      { label: "Tu gères le cas de la liste vide (dernier)", test: /l\.dernier\s*(?:<-|=)\s*p/, hint: "Si la liste était vide, L.dernier <- p." },
      { label: "La tête devient le nouveau nœud", test: /l\.premier\s*(?:<-|=)\s*p\b/, hint: "L.premier <- p." }
    ],
    solution: `Procédure InsererTeteDouble(Var L : Liste, v : Entier)
Variables
   p : ^Noeud
Début
   p <- allouer(taille(Noeud))
   p^.valeur <- v
   p^.precedent <- Nil
   p^.suivant <- L.premier
   SI L.premier <> Nil ALORS
      L.premier^.precedent <- p
   SINON
      L.dernier <- p
   FINSI
   L.premier <- p
Fin`
  },
  {
    id: "parcoursinverse",
    title: "Liste double : parcours inverse",
    topic: "Listes doublement chaînées",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une procédure <code>ParcoursInverse(L)</code> qui affiche les valeurs de la liste doublement chaînée <strong>de la fin vers le début</strong>.</p><p>Pars du <code>dernier</code> nœud et remonte grâce au pointeur <code>precedent</code>.</p>`,
    starter: `Procédure ParcoursInverse(L : Liste)
Variables
   p : ^Noeud
Début

Fin`,
    hints: [
      "Démarre avec p <- L.dernier.",
      "TANT QUE p <> Nil : affiche p^.valeur, puis p <- p^.precedent.",
      "Le pointeur precedent permet de remonter vers la tête."
    ],
    checks: [
      { label: "La procédure ParcoursInverse est déclarée", test: /parcoursinverse|parcours\s*inverse/, hint: "Déclare PROCÉDURE ParcoursInverse(L)." },
      { label: "Tu démarres au dernier nœud", test: /p\s*(?:<-|=)\s*l\.dernier/, hint: "p <- L.dernier." },
      { label: "Tu boucles tant que p <> Nil", test: /tant\s*que|while/, hint: "TANT QUE p <> Nil FAIRE ... FINTANTQUE." },
      { label: "Tu affiches la valeur", test: /ecrire|affiche|print/, hint: "Ecrire(p^.valeur)." },
      { label: "Tu remontes avec precedent", test: /precedent/, hint: "p <- p^.precedent." }
    ],
    solution: `Procédure ParcoursInverse(L : Liste)
Variables
   p : ^Noeud
Début
   p <- L.dernier
   TANT QUE p <> Nil FAIRE
      Ecrire(p^.valeur)
      p <- p^.precedent
   FINTANTQUE
Fin`
  },
  {
    id: "liredico",
    title: "Fichiers : lire le dictionnaire dans une liste",
    topic: "Fichiers",
    level: "Moyen",
    xp: 45,
    statement: `<p>On lit les 10 mots du fichier <code>dico.txt</code> et on les insère dans une liste chaînée.</p><p>Écris l'algorithme qui ouvre le fichier en <strong>lecture</strong>, lit chaque mot dans un nouveau nœud inséré en tête, puis ferme le fichier.</p>`,
    starter: `Algorithme LireDico
Variables
   L : ListeMots
   p : ^NoeudMot
   i : Entier
   F : Fichier de Chaîne
Début

Fin`,
    hints: [
      "Ouvre le fichier en lecture : Ouvrir(F, \"dico.txt\", Lecture).",
      "Boucle de 1 à 10, alloue un nœud et Lire(F, p^.mot).",
      "Insère en tête puis Fermer(F)."
    ],
    checks: [
      { label: "Tu ouvres le fichier", test: /ouvrir/, hint: "Ouvrir(F, \"dico.txt\", Lecture)." },
      { label: "Tu ouvres en lecture", test: /lecture/, hint: "Le mode doit être Lecture." },
      { label: "Tu fermes le fichier", test: /fermer/, hint: "Fermer(F) à la fin." },
      { label: "Tu alloues un nœud par mot", test: /allouer/, hint: "p <- allouer(taille(NoeudMot))." },
      { label: "Tu lis un mot du fichier", test: /lire\s*\(\s*f/, hint: "Lire(F, p^.mot)." },
      { label: "Tu insères chaque mot dans la liste", test: /\.suivant\s*(?:<-|=)\s*l\.premier/, hint: "Insère en tête : p^.suivant <- L.premier." },
      { label: "Tu boucles sur les mots", test: /pour|tant\s*que|finfichier/, hint: "POUR i de 1 à 10 FAIRE ... FINPOUR." }
    ],
    solution: `Algorithme LireDico
Variables
   L : ListeMots
   p : ^NoeudMot
   i : Entier
   F : Fichier de Chaîne
Début
   L.premier <- Nil
   Ouvrir(F, "dico.txt", Lecture)
   POUR i de 1 à 10 FAIRE
      p <- allouer(taille(NoeudMot))
      Lire(F, p^.mot)
      p^.suivant <- L.premier
      L.premier <- p
   FINPOUR
   Fermer(F)
Fin`
  },
  {
    id: "compterlignes",
    title: "Fichiers : compter les lignes",
    topic: "Fichiers",
    level: "Moyen",
    xp: 40,
    statement: `<p>Écris une fonction <code>CompterLignes(F)</code> qui renvoie le nombre de lignes d'un fichier texte.</p><p>Ouvre en lecture, boucle tant que la fin du fichier n'est pas atteinte, lis chaque ligne et incrémente un compteur, puis ferme et renvoie le total.</p>`,
    starter: `Fonction CompterLignes(F : FichierTexte) : Entier
Variables
   n : Entier
   ligne : Chaîne
Début

   RETOURNER n
Fin`,
    hints: [
      "Ouvre le fichier en lecture.",
      "TANT QUE NON FinFichier(F) : lire une ligne et incrémenter n.",
      "Ferme le fichier puis RETOURNER n."
    ],
    checks: [
      { label: "La fonction CompterLignes est déclarée", test: /compterlignes|compter\s*lignes/, hint: "Déclare FONCTION CompterLignes(F)." },
      { label: "Tu ouvres le fichier", test: /ouvrir/, hint: "Ouvrir(F, ..., Lecture)." },
      { label: "Tu ouvres en lecture", test: /lecture/, hint: "Mode Lecture." },
      { label: "Tu boucles jusqu'à la fin du fichier", test: /finfichier|tant\s*que/, hint: "TANT QUE NON FinFichier(F) FAIRE ... FINTANTQUE." },
      { label: "Tu fermes le fichier", test: /fermer/, hint: "Fermer(F)." },
      { label: "Tu renvoies le compteur", test: /retourner/, hint: "RETOURNER n." },
      { label: "Tu initialises le compteur à 0", test: /(?:n|c|compteur)\s*(?:<-|=)\s*0/, hint: "n <- 0." }
    ],
    solution: `Fonction CompterLignes(F : FichierTexte) : Entier
Variables
   n : Entier
   ligne : Chaîne
Début
   n <- 0
   Ouvrir(F, "data.txt", Lecture)
   TANT QUE NON FinFichier(F) FAIRE
      Lire(F, ligne)
      n <- n + 1
   FINTANTQUE
   Fermer(F)
   RETOURNER n
Fin`
  },
  {
    id: "insererfichiertrie",
    title: "Fichiers : insertion dans un fichier trié",
    topic: "Fichiers",
    level: "Difficile",
    xp: 60,
    statement: `<p>Un fichier <code>etudiants.txt</code> contient des étudiants triés par nom. On veut insérer un nouvel étudiant en conservant l'ordre.</p><p>Écris l'algorithme : charger le fichier dans un tableau, trouver la position d'insertion, décaler les éléments, insérer, puis réécrire le fichier.</p>`,
    starter: `Algorithme InsererEtudiant
Constante NMAX = 26
Type Etudiant = Enregistrement
   nom, prenom, age : Chaîne
Fin
Variables
   tab : Tableau[NMAX] de Etudiant
   nb, i, pos : Entier
   e : Etudiant
   F : Fichier de Etudiant
Début

Fin`,
    hints: [
      "Charge le fichier en lecture dans tab[1..nb].",
      "Cherche pos : avance tant que tab[pos].nom < e.nom.",
      "Décale de la fin vers pos (PAS -1), place e en pos, puis réécris en mode Ecriture."
    ],
    checks: [
      { label: "L'algorithme d'insertion est nommé", test: /insereretudiant|inserer\s*etudiant|insererfichier/, hint: "Nomme ton algorithme InsererEtudiant." },
      { label: "Tu ouvres le fichier", test: /ouvrir/, hint: "Ouvrir(F, \"etudiants.txt\", Lecture)." },
      { label: "Tu charges le fichier en lecture", test: /lecture/, hint: "Première ouverture en mode Lecture." },
      { label: "Tu lis jusqu'à la fin du fichier", test: /finfichier|tant\s*que/, hint: "TANT QUE NON FinFichier(F) : Lire(F, tab[nb])." },
      { label: "Tu cherches la position d'insertion", test: /tab\s*\[\s*pos\s*\]\.nom\s*<\s*e\.nom/, hint: "TANT QUE tab[pos].nom < e.nom : pos <- pos + 1." },
      { label: "Tu décales les éléments vers la droite", test: /pas\s*-1|pas\s*-\s*1/, hint: "POUR i de nb à pos PAS -1 : tab[i+1] <- tab[i]." },
      { label: "Tu copies l'élément vers la droite", test: /tab\s*\[\s*i\s*\+\s*1\s*\]\s*(?:<-|=)\s*tab\s*\[\s*i\s*\]/, hint: "tab[i+1] <- tab[i]." },
      { label: "Tu réécris le fichier en écriture", test: /ecriture/, hint: "Ouvrir(F, \"etudiants.txt\", Ecriture)." },
      { label: "Tu écris les étudiants dans le fichier", test: /ecrire\s*\(\s*f/, hint: "Ecrire(F, tab[i])." },
      { label: "Tu fermes le fichier", test: /fermer/, hint: "Fermer(F)." }
    ],
    solution: `Algorithme InsererEtudiant
Constante NMAX = 26
Type Etudiant = Enregistrement
   nom, prenom, age : Chaîne
Fin
Variables
   tab : Tableau[NMAX] de Etudiant
   nb, i, pos : Entier
   e : Etudiant
   F : Fichier de Etudiant
Début
   nb <- 0
   Ouvrir(F, "etudiants.txt", Lecture)
   TANT QUE NON FinFichier(F) FAIRE
      nb <- nb + 1
      Lire(F, tab[nb])
   FINTANTQUE
   Fermer(F)
   Lire(e.nom, e.prenom, e.age)
   pos <- 1
   TANT QUE (pos <= nb) ET (tab[pos].nom < e.nom) FAIRE
      pos <- pos + 1
   FINTANTQUE
   POUR i de nb à pos PAS -1 FAIRE
      tab[i+1] <- tab[i]
   FINPOUR
   tab[pos] <- e
   nb <- nb + 1
   Ouvrir(F, "etudiants.txt", Ecriture)
   POUR i de 1 à nb FAIRE
      Ecrire(F, tab[i])
   FINPOUR
   Fermer(F)
Fin`
  }
];
