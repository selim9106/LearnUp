const frenchExercisesContainer =
  document.getElementById("frenchExercisesContainer");
const mathExercisesContainer =
  document.getElementById("mathExercisesContainer");
const scienceExercisesContainer =
  document.getElementById("scienceExercisesContainer");


// ** Exercices (table)
const exercices = [
  // ── MATHÉMATIQUES ──────────────────────────────────────────────
  {
    id: 1,
    title: "Équation du premier degré",
    subject: "Mathématiques",
    level: "1ère secondaire",
    description:
      "Résous une équation du type ax + b = c et vérifie ta solution.",
    content: `
      <p class="fw-bold">Résous l'équation suivante :</p>
      <p class="text-center fs-5">2x + 3 = 11</p>
      <ol>
        <li>Isole l'inconnue <em>x</em> en effectuant les opérations inverses.</li>
        <li>Vérifie ta solution en la réinjectant dans l'équation.</li>
      </ol>
    `,
    solution: `
      <p><strong>Étape 1 – Soustraire 3 des deux membres :</strong></p>
      <p>2x + 3 − 3 = 11 − 3 ⟹ 2x = 8</p>
      <p><strong>Étape 2 – Diviser par 2 :</strong></p>
      <p>2x ÷ 2 = 8 ÷ 2 ⟹ <strong>x = 4</strong></p>
      <hr>
      <p><strong>Vérification :</strong> 2 × 4 + 3 = 11 ✓</p>
    `,
  },
  {
    id: 2,
    title: "Pourcentage de réduction",
    subject: "Mathématiques",
    level: "2ème secondaire",
    description:
      "Calcule le prix soldé d'un article après une réduction de 15 %.",
    content: `
      <p>Un article coûte <strong>120 €</strong>. Il est soldé à <strong>−15 %</strong>.</p>
      <ol>
        <li>Calcule le montant de la réduction.</li>
        <li>Détermine le nouveau prix.</li>
      </ol>
    `,
    solution: `
      <p><strong>Réduction :</strong> 120 × 0,15 = <strong>18 €</strong></p>
      <p><strong>Prix final :</strong> 120 − 18 = <strong>102 €</strong></p>
      <hr>
      <p><strong>Méthode rapide :</strong> 120 × 0,85 = 102 €</p>
    `,
  },
  {
    id: 3,
    title: "Moyenne pondérée",
    subject: "Mathématiques",
    level: "3ème secondaire",
    description:
      "Calcule la moyenne pondérée de quatre notes avec coefficients différents.",
    content: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark">
          <tr><th>Matière</th><th>Note /20</th><th>Coefficient</th></tr>
        </thead>
        <tbody>
          <tr><td>Maths</td><td>14</td><td>3</td></tr>
          <tr><td>Français</td><td>12</td><td>2</td></tr>
          <tr><td>Histoire</td><td>16</td><td>1</td></tr>
          <tr><td>Sciences</td><td>10</td><td>2</td></tr>
        </tbody>
      </table>
      <p>Calcule la <strong>moyenne pondérée</strong>.</p>
    `,
    solution: `
      <p><strong>Numérateur :</strong> (14×3) + (12×2) + (16×1) + (10×2) = 42 + 24 + 16 + 20 = <strong>102</strong></p>
      <p><strong>Dénominateur :</strong> 3 + 2 + 1 + 2 = <strong>8</strong></p>
      <hr>
      <p><strong>Moyenne = 102 ÷ 8 = 12,75 / 20</strong></p>
    `,
  },
  {
    id: 4,
    title: "Périmètre et aire d'un rectangle",
    subject: "Mathématiques",
    level: "1ère secondaire",
    description:
      "Calcule le périmètre et l'aire d'un rectangle dont les dimensions sont données.",
    content: `
      <ul>
        <li>Longueur : <strong>L = 8 cm</strong></li>
        <li>Largeur : <strong>l = 5 cm</strong></li>
      </ul>
      <ol>
        <li>Rappelle les formules.</li>
        <li>Calcule le périmètre.</li>
        <li>Calcule l'aire.</li>
      </ol>
    `,
    solution: `
      <p><strong>Périmètre :</strong> P = 2 × (8 + 5) = 2 × 13 = <strong>26 cm</strong></p>
      <p><strong>Aire :</strong> A = 8 × 5 = <strong>40 cm²</strong></p>
    `,
  },
  {
    id: 5,
    title: "Priorité des opérations",
    subject: "Mathématiques",
    level: "1ère secondaire",
    description:
      "Applique les règles de priorité pour calculer une expression numérique.",
    content: `
      <p class="fw-bold">Calcule :</p>
      <p class="text-center fs-5">3 + 4 × 2 − (6 ÷ 3)</p>
    `,
    solution: `
      <ol>
        <li><strong>Parenthèses :</strong> 6 ÷ 3 = 2 → 3 + 4 × 2 − 2</li>
        <li><strong>Multiplication :</strong> 4 × 2 = 8 → 3 + 8 − 2</li>
        <li><strong>Addition/soustraction :</strong> 3 + 8 − 2 = <strong>9</strong></li>
      </ol>
    `,
  },
  {
    id: 6,
    title: "Conversion d'unités de longueur",
    subject: "Mathématiques",
    level: "2ème secondaire",
    description:
      "Convertis des mesures entre kilomètres, mètres et centimètres.",
    content: `
      <ol>
        <li>Convertis <strong>3,5 km</strong> en mètres.</li>
        <li>Convertis <strong>250 cm</strong> en mètres.</li>
      </ol>
      <p class="text-muted">Rappel : 1 km = 1 000 m &nbsp;|&nbsp; 1 m = 100 cm</p>
    `,
    solution: `
      <p><strong>1)</strong> 3,5 × 1 000 = <strong>3 500 m</strong></p>
      <p><strong>2)</strong> 250 ÷ 100 = <strong>2,5 m</strong></p>
      <hr>
      <p><strong>Règle :</strong> unité grande → petite = on multiplie ; petite → grande = on divise.</p>
    `,
  },
  {
    id: 7,
    title: "Équation du second degré (simple)",
    subject: "Mathématiques",
    level: "4ème secondaire",
    description: "Résous une équation de la forme x² = k dans ℝ.",
    content: `
      <p class="fw-bold">Résous dans ℝ :</p>
      <p class="text-center fs-5">x² = 25</p>
      <ol>
        <li>Combien de solutions ? Justifie.</li>
        <li>Détermine toutes les solutions.</li>
      </ol>
    `,
    solution: `
      <p>k = 25 > 0 → <strong>deux solutions réelles</strong></p>
      <p>x = √25 = <strong>5</strong> &nbsp;ou&nbsp; x = −√25 = <strong>−5</strong></p>
      <hr>
      <p><strong>S = {−5 ; 5}</strong></p>
      <p>Vérification : 5² = 25 ✓ &nbsp;|&nbsp; (−5)² = 25 ✓</p>
    `,
  },
  {
    id: 8,
    title: "Proportionnalité directe",
    subject: "Mathématiques",
    level: "2ème secondaire",
    description:
      "Utilise la règle de trois pour résoudre un problème de proportionnalité.",
    content: `
      <p>Si <strong>4 stylos</strong> coûtent <strong>6 €</strong>, combien coûtent <strong>10 stylos</strong> au même prix ?</p>
      <ol>
        <li>Identifie les grandeurs proportionnelles.</li>
        <li>Applique la règle de trois.</li>
      </ol>
    `,
    solution: `
      <p><strong>Prix unitaire :</strong> 6 ÷ 4 = <strong>1,50 €</strong></p>
      <p><strong>Prix de 10 stylos :</strong> 10 × 1,50 = <strong>15 €</strong></p>
      <hr>
      <p><strong>Règle de trois :</strong> (10 × 6) ÷ 4 = 60 ÷ 4 = <strong>15 €</strong></p>
    `,
  },
  {
    id: 9,
    title: "Lecture et interprétation d'un graphique",
    subject: "Mathématiques",
    level: "5ème secondaire",
    description:
      "Analyse un tableau de valeurs et détermine l'équation de la droite correspondante.",
    content: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark">
          <tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>y</strong></td><td>1</td><td>3</td><td>5</td><td>7</td><td>9</td></tr>
        </tbody>
      </table>
      <ol>
        <li>Place ces points dans un repère.</li>
        <li>La relation est-elle linéaire ou affine ? Justifie.</li>
        <li>Détermine l'équation de la droite.</li>
      </ol>
    `,
    solution: `
      <p><strong>Différences successives de y :</strong> 3−1=2, 5−3=2, 7−5=2 → constante → fonction <strong>affine</strong>.</p>
      <p><strong>Pente :</strong> a = (3−1)/(1−0) = <strong>2</strong></p>
      <p><strong>Ordonnée à l'origine :</strong> pour x=0, y=1 → b = <strong>1</strong></p>
      <hr>
      <p><strong>Équation : y = 2x + 1</strong></p>
    `,
  },

  // ── FRANÇAIS ───────────────────────────────────────────────────
  {
    id: 10,
    title: "Figures de style",
    subject: "Français",
    level: "3ème secondaire",
    description:
      "Identifie la figure de style dans chacune des quatre phrases.",
    content: `
      <p class="fw-bold">Identifie la figure de style (métaphore, hyperbole, personnification, comparaison) :</p>
      <ol>
        <li>« Il pleure dans mon cœur comme il pleut sur la ville. »</li>
        <li>« Ce sac pèse une tonne ! »</li>
        <li>« Le vent murmure des secrets à travers les arbres. »</li>
        <li>« Sa voix est douce comme du miel. »</li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>Comparaison</strong> – lien explicite avec « comme ».</li>
        <li><strong>Hyperbole</strong> – exagération expressive.</li>
        <li><strong>Personnification</strong> – action humaine attribuée au vent.</li>
        <li><strong>Comparaison</strong> – rapprochement via « comme ».</li>
      </ol>
      <hr>
      <p><strong>Astuce :</strong> La métaphore compare <em>sans</em> outil comparatif (ex. : « Sa voix est du miel »).</p>
    `,
  },
  {
    id: 11,
    title: "Accord sujet-verbe",
    subject: "Français",
    level: "2ème secondaire",
    description:
      "Repère et corrige les erreurs d'accord sujet-verbe dans cinq phrases.",
    content: `
      <p class="fw-bold">Corrige l'erreur d'accord dans chaque phrase :</p>
      <ol>
        <li>Les enfants joue dans le jardin depuis ce matin.</li>
        <li>Mon frère et ma sœur part en vacances demain.</li>
        <li>Tout le monde ont applaudi à la fin du spectacle.</li>
        <li>Les fleurs que j'ai cueilli sentent bon.</li>
        <li>Chacun des élèves doivent rendre son devoir.</li>
      </ol>
    `,
    solution: `
      <ol>
        <li>Les enfants <strong>jouent</strong> — sujet pluriel.</li>
        <li>Mon frère et ma sœur <strong>partent</strong> — deux sujets coordonnés.</li>
        <li>Tout le monde <strong>a</strong> applaudi — « tout le monde » est singulier.</li>
        <li>Les fleurs que j'ai <strong>cueillies</strong> — accord du PP avec le COD antéposé féminin pluriel.</li>
        <li>Chacun <strong>doit</strong> — pronom indéfini singulier.</li>
      </ol>
    `,
  },
  {
    id: 12,
    title: "Conjugaison – les temps verbaux",
    subject: "Français",
    level: "3ème secondaire",
    description: "Conjugue chaque verbe au temps demandé.",
    content: `
      <ol>
        <li>Hier, nous <u>(partir – passé composé)</u> tôt le matin.</li>
        <li>Demain, elle <u>(finir – futur simple)</u> son roman.</li>
        <li>Quand il était enfant, il <u>(jouer – imparfait)</u> souvent au foot.</li>
        <li>Si tu travailles bien, tu <u>(réussir – futur simple)</u> tes examens.</li>
        <li>À peine <u>(entrer – plus-que-parfait, il)</u> que le téléphone sonna.</li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>sommes partis</strong> — passé composé, auxiliaire être.</li>
        <li><strong>finira</strong> — futur simple.</li>
        <li><strong>jouait</strong> — imparfait.</li>
        <li><strong>réussiras</strong> — futur simple (principale d'une conditionnelle réelle).</li>
        <li><strong>était-il entré</strong> — plus-que-parfait, auxiliaire être.</li>
      </ol>
    `,
  },
  {
    id: 13,
    title: "Nature des mots",
    subject: "Français",
    level: "1ère secondaire",
    description: "Identifie la nature grammaticale des mots en gras.",
    content: `
      <p class="fst-italic">« Le <strong>petit</strong> chat <strong>dort</strong> <strong>paisiblement</strong> sur le <strong>canapé</strong> <strong>rouge</strong>. »</p>
      <table class="table table-bordered table-sm table-light text-center mt-3">
        <thead class="table-dark"><tr><th>Mot</th><th>Nature</th></tr></thead>
        <tbody>
          <tr><td>petit</td><td></td></tr>
          <tr><td>dort</td><td></td></tr>
          <tr><td>paisiblement</td><td></td></tr>
          <tr><td>canapé</td><td></td></tr>
          <tr><td>rouge</td><td></td></tr>
        </tbody>
      </table>
    `,
    solution: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Mot</th><th>Nature</th><th>Justification</th></tr></thead>
        <tbody>
          <tr><td><strong>petit</strong></td><td>Adjectif qualificatif</td><td>Qualifie « chat »</td></tr>
          <tr><td><strong>dort</strong></td><td>Verbe</td><td>Noyau du GV</td></tr>
          <tr><td><strong>paisiblement</strong></td><td>Adverbe</td><td>Modifie le verbe, formé sur « paisible » + -ment</td></tr>
          <tr><td><strong>canapé</strong></td><td>Nom commun</td><td>Précédé de l'article « le »</td></tr>
          <tr><td><strong>rouge</strong></td><td>Adjectif qualificatif</td><td>Qualifie « canapé »</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: 14,
    title: "Réécriture au pluriel",
    subject: "Français",
    level: "1ère secondaire",
    description:
      "Réécris trois phrases du singulier au pluriel avec tous les accords.",
    content: `
      <ol>
        <li>Le cheval blanc galope dans le pré verdoyant.</li>
        <li>Mon ami fidèle m'a offert un beau cadeau.</li>
        <li>Le vieil homme lit tranquillement son journal.</li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>Les chevaux blancs galopent dans les prés verdoyants.</strong> <em>(cheval → chevaux, pluriel irrégulier)</em></li>
        <li><strong>Mes amis fidèles m'ont offert de beaux cadeaux.</strong> <em>(beau → beaux, cadeau → cadeaux)</em></li>
        <li><strong>Les vieux hommes lisent tranquillement leurs journaux.</strong> <em>(vieil → vieux devant consonne, journal → journaux)</em></li>
      </ol>
    `,
  },
  {
    id: 15,
    title: "Registres de langue",
    subject: "Français",
    level: "4ème secondaire",
    description:
      "Reformule deux phrases du registre familier au registre soutenu.",
    content: `
      <p class="fw-bold">Réécris en registre <strong>soutenu</strong>, sans changer le sens :</p>
      <ol>
        <li>« T'as pas un stylo à me filer ? »</li>
        <li>« Ça m'a trop gavé ce film, j'ai rien compris ! »</li>
      </ol>
      <p class="text-muted">Pense à : la négation complète, l'inversion sujet-verbe, le vocabulaire précis.</p>
    `,
    solution: `
      <ol>
        <li><strong>« Auriez-vous l'amabilité de me prêter un stylo ? »</strong>
          <ul>
            <li>« T'as » → vouvoiement + inversion</li>
            <li>« filer » → « prêter »</li>
          </ul>
        </li>
        <li><strong>« Ce film m'a profondément ennuyé ; je n'en ai pas saisi le sens. »</strong>
          <ul>
            <li>« Ça » → « Ce film »</li>
            <li>« trop gavé » → « profondément ennuyé »</li>
            <li>Négation complète rétablie</li>
          </ul>
        </li>
      </ol>
    `,
  },
  {
    id: 16,
    title: "Ponctuation",
    subject: "Français",
    level: "2ème secondaire",
    description: "Rétablis la ponctuation manquante dans un paragraphe.",
    content: `
      <p class="fw-bold">Ajoute les signes de ponctuation manquants (., , ? ! :) :</p>
      <blockquote class="border-start ps-3 fst-italic text-muted">
        Ce matin je me suis réveillé en retard mon réveil n'avait pas sonné j'ai couru vers la salle de bain je me suis brossé les dents j'ai pris mon sac et j'ai demandé à ma mère est-ce que le bus est déjà passé elle m'a répondu non tu as encore cinq minutes dépêche-toi quelle journée
      </blockquote>
    `,
    solution: `
      <p>Ce matin<strong>,</strong> je me suis réveillé en retard <strong>:</strong> mon réveil n'avait pas sonné<strong>.</strong> J'ai couru vers la salle de bain<strong>,</strong> je me suis brossé les dents<strong>,</strong> j'ai pris mon sac et j'ai demandé à ma mère <strong>:</strong> <strong>«</strong> Est-ce que le bus est déjà passé <strong>?»</strong> Elle m'a répondu <strong>:</strong> <strong>«</strong> Non<strong>,</strong> tu as encore cinq minutes<strong>.</strong> Dépêche-toi <strong>!»</strong> Quelle journée <strong>!</strong></p>
      <hr>
      <ul>
        <li>Virgule après un CCT en tête de phrase.</li>
        <li>Deux-points pour introduire une explication ou un discours rapporté.</li>
        <li>Point d'interrogation / d'exclamation selon l'intention.</li>
      </ul>
    `,
  },
  {
    id: 17,
    title: "Types de phrases",
    subject: "Français",
    level: "2ème secondaire",
    description:
      "Transforme deux phrases affirmatives en phrases négatives puis interrogatives.",
    content: `
      <ol>
        <li>« Tu aimes les mathématiques. »
          <ul>
            <li>a) Transforme en <strong>négative</strong>.</li>
            <li>b) Transforme en <strong>interrogative</strong> (deux façons).</li>
          </ul>
        </li>
        <li>« Elle part en voyage demain. »
          <ul>
            <li>a) Transforme en <strong>négative</strong>.</li>
            <li>b) Transforme en <strong>interrogative</strong> (deux façons).</li>
          </ul>
        </li>
      </ol>
    `,
    solution: `
      <ol>
        <li>
          <p><strong>a)</strong> « Tu n'aimes <strong>pas</strong> les mathématiques. »</p>
          <p><strong>b)</strong> « Aimes-<strong>tu</strong> les mathématiques ? » &nbsp;|&nbsp; « <strong>Est-ce que</strong> tu aimes les mathématiques ? »</p>
        </li>
        <li>
          <p><strong>a)</strong> « Elle ne part <strong>pas</strong> en voyage demain. »</p>
          <p><strong>b)</strong> « Part-<strong>elle</strong> en voyage demain ? » &nbsp;|&nbsp; « <strong>Est-ce qu'</strong>elle part en voyage demain ? »</p>
        </li>
      </ol>
    `,
  },
  {
    id: 18,
    title: "Expansion du groupe nominal",
    subject: "Français",
    level: "4ème secondaire",
    description:
      "Enrichis trois GN minimaux avec un adjectif, un complément du nom et une relative.",
    content: `
      <p class="fw-bold">Enrichis chaque GN en ajoutant :</p>
      <ul>
        <li>un <strong>adjectif qualificatif</strong></li>
        <li>un <strong>complément du nom</strong> (introduit par « de », « en »…)</li>
        <li>une <strong>proposition subordonnée relative</strong></li>
      </ul>
      <ol>
        <li>un livre</li>
        <li>la maison</li>
        <li>des enfants</li>
      </ol>
    `,
    solution: `
      <p>Exemples de réponses (d'autres formulations sont valides) :</p>
      <ol>
        <li>« un <em>vieux</em> livre <em>d'aventures</em> <em>que j'ai trouvé dans le grenier</em> »</li>
        <li>« la <em>grande</em> maison <em>de campagne</em> <em>qui appartenait à mes grands-parents</em> »</li>
        <li>« de <em>joyeux</em> enfants <em>du quartier</em> <em>qui jouaient dans la cour</em> »</li>
      </ol>
    `,
  },

  // ── SCIENCES ───────────────────────────────────────────────────
  {
    id: 19,
    title: "Organites de la cellule",
    subject: "Sciences",
    level: "3ème secondaire",
    description:
      "Associe chaque organite à sa fonction en complétant le tableau.",
    content: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Organite</th><th>Fonction</th></tr></thead>
        <tbody>
          <tr><td>Noyau</td><td></td></tr>
          <tr><td>Mitochondrie</td><td></td></tr>
          <tr><td>Membrane cellulaire</td><td></td></tr>
          <tr><td>Ribosome</td><td></td></tr>
          <tr><td>Vacuole</td><td></td></tr>
        </tbody>
      </table>
      <p class="text-muted">Fonctions à distribuer : production d'énergie (ATP) — contrôle des échanges avec l'extérieur — stockage d'eau et de nutriments — contient l'ADN — synthèse des protéines</p>
    `,
    solution: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Organite</th><th>Fonction</th></tr></thead>
        <tbody>
          <tr><td><strong>Noyau</strong></td><td>Contient l'ADN, centre de contrôle de la cellule</td></tr>
          <tr><td><strong>Mitochondrie</strong></td><td>Production d'énergie (ATP)</td></tr>
          <tr><td><strong>Membrane cellulaire</strong></td><td>Contrôle sélectif des échanges avec l'extérieur</td></tr>
          <tr><td><strong>Ribosome</strong></td><td>Synthèse des protéines</td></tr>
          <tr><td><strong>Vacuole</strong></td><td>Stockage d'eau et de nutriments</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: 20,
    title: "États de la matière",
    subject: "Sciences",
    level: "1ère secondaire",
    description:
      "Réponds à trois questions sur les états de la matière et leurs transitions.",
    content: `
      <ol>
        <li>Quels sont les trois états de la matière ? Donne un exemple pour chacun.</li>
        <li>Comment s'appellent les passages solide→liquide et liquide→gazeux ?</li>
        <li>À quelles températures l'eau se solidifie-t-elle et se vaporise-t-elle ?</li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>Solide</strong> (glace) | <strong>Liquide</strong> (eau) | <strong>Gazeux</strong> (vapeur d'eau)</li>
        <li>Solide → Liquide : <strong>fusion</strong> &nbsp;|&nbsp; Liquide → Gazeux : <strong>vaporisation</strong></li>
        <li>Solidification : <strong>0 °C</strong> &nbsp;|&nbsp; Ébullition : <strong>100 °C</strong></li>
      </ol>
    `,
  },
  {
    id: 21,
    title: "Le changement climatique",
    subject: "Sciences",
    level: "4ème secondaire",
    description:
      "Réponds à quatre questions à choix multiple sur le changement climatique.",
    content: `
      <ol>
        <li>Quel gaz est le principal responsable de l'effet de serre additionnel ?
          <ul><li>a) O₂</li><li>b) CO₂</li><li>c) N₂</li><li>d) H₂</li></ul>
        </li>
        <li>Quel phénomène est lié à l'augmentation des températures ?
          <ul><li>a) Fonte des glaces polaires</li><li>b) Augmentation de la couche d'ozone</li><li>c) Diminution des cyclones</li><li>d) Refroidissement des océans</li></ul>
        </li>
        <li>Quelle activité contribue le plus aux émissions de CO₂ ?
          <ul><li>a) Agriculture biologique</li><li>b) Combustion de carburants fossiles</li><li>c) Pêche industrielle</li><li>d) Déforestation contrôlée</li></ul>
        </li>
        <li>Quel accord vise à limiter le réchauffement à 1,5 °C ?
          <ul><li>a) Protocole de Montréal</li><li>b) Convention de Rio</li><li>c) Accord de Paris</li><li>d) Traité de Kyoto</li></ul>
        </li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>b) CO₂</strong> — principal gaz à effet de serre d'origine humaine.</li>
        <li><strong>a) Fonte des glaces polaires</strong> — entraîne la montée du niveau des mers.</li>
        <li><strong>b) Combustion de carburants fossiles</strong> — charbon, pétrole, gaz naturel.</li>
        <li><strong>c) Accord de Paris (2015)</strong> — objectif : rester sous les 2 °C, idéalement 1,5 °C.</li>
      </ol>
    `,
  },
  {
    id: 22,
    title: "Tableau périodique – éléments",
    subject: "Sciences",
    level: "3ème secondaire",
    description:
      "Identifie le nom et le numéro atomique de cinq éléments à partir de leur symbole.",
    content: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Symbole</th><th>Nom</th><th>Numéro atomique (Z)</th></tr></thead>
        <tbody>
          <tr><td>H</td><td></td><td></td></tr>
          <tr><td>O</td><td></td><td></td></tr>
          <tr><td>Fe</td><td></td><td></td></tr>
          <tr><td>Na</td><td></td><td></td></tr>
          <tr><td>Au</td><td></td><td></td></tr>
        </tbody>
      </table>
    `,
    solution: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Symbole</th><th>Nom</th><th>Z</th></tr></thead>
        <tbody>
          <tr><td><strong>H</strong></td><td>Hydrogène</td><td>1</td></tr>
          <tr><td><strong>O</strong></td><td>Oxygène</td><td>8</td></tr>
          <tr><td><strong>Fe</strong></td><td>Fer <em>(Ferrum)</em></td><td>26</td></tr>
          <tr><td><strong>Na</strong></td><td>Sodium <em>(Natrium)</em></td><td>11</td></tr>
          <tr><td><strong>Au</strong></td><td>Or <em>(Aurum)</em></td><td>79</td></tr>
        </tbody>
      </table>
      <hr>
      <p><strong>Remarque :</strong> Fe, Na, Au viennent de leur nom latin, d'où la différence avec le français.</p>
    `,
  },
  {
    id: 23,
    title: "La photosynthèse",
    subject: "Sciences",
    level: "2ème secondaire",
    description:
      "Complète l'équation bilan de la photosynthèse et explique le rôle de chaque élément.",
    content: `
      <p class="fw-bold">Complète les espaces vides :</p>
      <p class="text-center fs-5 my-3">___ + ___ <span class="text-success">→ <sup>lumière + chlorophylle</sup></span> Glucose + ___</p>
      <ol>
        <li>Quels sont les deux réactifs ?</li>
        <li>Quels sont les deux produits ?</li>
        <li>Dans quel organite a lieu la photosynthèse ?</li>
      </ol>
    `,
    solution: `
      <p class="text-center fs-5"><strong>CO₂ + H₂O → Glucose + O₂</strong></p>
      <hr>
      <ol>
        <li><strong>Réactifs :</strong> CO₂ (dioxyde de carbone) + H₂O (eau)</li>
        <li><strong>Produits :</strong> Glucose (énergie) + O₂ (rejeté dans l'atmosphère)</li>
        <li>Dans les <strong>chloroplastes</strong> — contiennent la chlorophylle (pigment vert).</li>
      </ol>
    `,
  },
  {
    id: 24,
    title: "La chaîne alimentaire",
    subject: "Sciences",
    level: "2ème secondaire",
    description:
      "Construis une chaîne alimentaire et identifie le niveau trophique de chaque organisme.",
    content: `
      <p class="fw-bold">Organismes : Herbe · Renard · Lapin · Aigle</p>
      <ol>
        <li>Construis la chaîne alimentaire (→ = « est mangé par »).</li>
        <li>Identifie le niveau trophique de chaque organisme.</li>
        <li>Quel organisme est au sommet ? Comment l'appelle-t-on ?</li>
      </ol>
    `,
    solution: `
      <p class="text-center"><strong>Herbe → Lapin → Renard → Aigle</strong></p>
      <hr>
      <ul>
        <li><strong>Herbe</strong> — Producteur (autotrophe, photosynthèse)</li>
        <li><strong>Lapin</strong> — Consommateur primaire (herbivore)</li>
        <li><strong>Renard</strong> — Consommateur secondaire (carnivore)</li>
        <li><strong>Aigle</strong> — Consommateur tertiaire / <strong>super-prédateur</strong> (prédateur apex)</li>
      </ul>
    `,
  },
  {
    id: 25,
    title: "Le système solaire",
    subject: "Sciences",
    level: "1ère secondaire",
    description:
      "Ordonne les huit planètes depuis le Soleil et indique leur type.",
    content: `
      <p class="fw-bold">Remets ces planètes dans l'ordre depuis le Soleil et indique leur type (tellurique / gazeuse) :</p>
      <p class="text-muted">Neptune · Mars · Saturne · Mercure · Uranus · Terre · Jupiter · Vénus</p>
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Position</th><th>Planète</th><th>Type</th></tr></thead>
        <tbody>
          <tr><td>1</td><td></td><td></td></tr>
          <tr><td>2</td><td></td><td></td></tr>
          <tr><td>3</td><td></td><td></td></tr>
          <tr><td>4</td><td></td><td></td></tr>
          <tr><td>5</td><td></td><td></td></tr>
          <tr><td>6</td><td></td><td></td></tr>
          <tr><td>7</td><td></td><td></td></tr>
          <tr><td>8</td><td></td><td></td></tr>
        </tbody>
      </table>
    `,
    solution: `
      <table class="table table-bordered table-sm table-light text-center">
        <thead class="table-dark"><tr><th>Position</th><th>Planète</th><th>Type</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><strong>Mercure</strong></td><td>Tellurique</td></tr>
          <tr><td>2</td><td><strong>Vénus</strong></td><td>Tellurique</td></tr>
          <tr><td>3</td><td><strong>Terre</strong></td><td>Tellurique</td></tr>
          <tr><td>4</td><td><strong>Mars</strong></td><td>Tellurique</td></tr>
          <tr><td>5</td><td><strong>Jupiter</strong></td><td>Géante gazeuse</td></tr>
          <tr><td>6</td><td><strong>Saturne</strong></td><td>Géante gazeuse</td></tr>
          <tr><td>7</td><td><strong>Uranus</strong></td><td>Géante de glace</td></tr>
          <tr><td>8</td><td><strong>Neptune</strong></td><td>Géante de glace</td></tr>
        </tbody>
      </table>
      <hr>
      <p><strong>Moyen mémo-technique :</strong> « <em>Mon Vélo Tout Mou Joue Sur Un Nuage</em> »</p>
    `,
  },
  {
    id: 26,
    title: "ADN et hérédité",
    subject: "Sciences",
    level: "5ème secondaire",
    description:
      "Réponds à trois questions sur la structure de l'ADN et la transmission des caractères.",
    content: `
      <ol>
        <li>Décris brièvement la structure de l'ADN. Quelles sont les quatre bases azotées ?</li>
        <li>Qu'est-ce qu'un gène ? Quelle est sa relation avec une protéine ?</li>
        <li>Comment les caractères héréditaires sont-ils transmis des parents aux enfants ?</li>
      </ol>
    `,
    solution: `
      <ol>
        <li><strong>Structure :</strong> double hélice de deux brins antiparallèles. Bases : <strong>A</strong>dénine–<strong>T</strong>hymine · <strong>G</strong>uanine–<strong>C</strong>ytosine (appariements complémentaires).</li>
        <li>Un <strong>gène</strong> est une séquence de nucléotides codant pour une protéine. L'information est transcrite en ARNm, puis traduite en protéine par les ribosomes.</li>
        <li>Chaque gamète contient <strong>23 chromosomes</strong>. La fécondation reconstitue les <strong>46 chromosomes</strong> (23 du père + 23 de la mère), transmettant les caractères héréditaires.</li>
      </ol>
    `,
  },
  {
    id: 27,
    title: "Forces et mouvement",
    subject: "Sciences",
    level: "5ème secondaire",
    description: "Définis la force, énonce F = ma et applique la formule.",
    content: `
      <ol>
        <li>Donne la définition d'une <strong>force</strong> et son unité SI.</li>
        <li>Énonce la 2e loi de Newton et écris la formule.</li>
        <li>Application : m = <strong>5 kg</strong>, a = <strong>3 m/s²</strong>. Calcule la force résultante.</li>
      </ol>
    `,
    solution: `
      <ol>
        <li>Une force est une <strong>action mécanique</strong> pouvant modifier le mouvement ou la forme d'un objet. Unité : <strong>Newton (N)</strong>.</li>
        <li>La somme des forces = masse × accélération : <strong>F = m × a</strong></li>
        <li>F = 5 × 3 = <strong>15 N</strong></li>
      </ol>
    `,
  },
];

// set subject counters to 0 for each subject to keep track of the number of exercises displayed in each subject
const subjectCounters = {
  Mathématiques: 0,
  Français: 0,
  Sciences: 0,
};

// ** Fonction pour display ou cacher les cartes supplémentaires pour chaque matière. Les cartes supplémentaires sont celles dont le compteur de la matière dépasse 3. Le bouton "Voir tout" permet d'afficher toutes les cartes, et le bouton "Réduire" permet de revenir à l'affichage initial.
// Cette fonction est appelée après l'affichage de tous les exercices pour chaque matière car les éléments HTML doivent exister dans le DOM pour être manipulés et faire en sorte que les event.listeners puissent être attachés aux boutons.
function showExtraCards() {
  const showMoreButtons = document.querySelectorAll(".show-more-btn");
  showMoreButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // On récupère le conteneur de la matière ciblée grâce à l'attribut data-target du bouton, puis on sélectionne les cartes supplémentaires à l'intérieur de ce conteneur. On vérifie si les cartes sont actuellement affichées ou cachées grâce à l'attribut data-expanded du bouton.
      const subjectContainer = document.getElementById(btn.dataset.target);
      const extraCards = subjectContainer.querySelectorAll(".extra-card");
      const isExpanded = btn.dataset.expanded === "true";
      extraCards.forEach((card) => {
        card.classList.toggle("d-none", isExpanded);
      });
      // update le texte du bouton et son état d'expansion
      btn.innerHTML = isExpanded ? `Voir tout` : `Réduire`;
      btn.dataset.expanded = isExpanded ? "false" : "true";
    });
  });
}

function displayExercices(exercices, container) {
  if (!container) {
    return;
  }

  exercices.forEach((exercice) => {
    // Incrémenter le compteur de la matière correspondante et déterminer si la carte doit être marquée comme "extra" (au-delà de 3 exercices affichés). Les cartes "extra" sont initialement cachées et ne seront affichées que lorsque l'utilisateur cliquera sur le bouton "Voir tout".
    subjectCounters[exercice.subject]++;
    const isExtra = subjectCounters[exercice.subject] > 3;
    // Create a card  for each exercise
    const cardcontainer = document.createElement("div");
    cardcontainer.className = `col-md-4 h-auto${isExtra ? " d-none extra-card" : ""}`;
    cardcontainer.innerHTML = `
      <div class="card mb-4 h-100">
        <div class="card-header">
          <h5 class="card-title fs-5 mb-0">${exercice.title}</h5>
          <small class="text-muted">${exercice.levelIcon} ${exercice.level}</small>
        </div>
        <div class="card-body justify-content-between d-flex flex-column">
          <p class="card-text">${exercice.description}</p>
          <button class="btn btn-primary align-self-start open-modal-btn"
          data-id="${exercice.id}"> Afficher l'exercice
          </button>
        </div>
      </div>`;
    container.appendChild(cardcontainer);
  });
}

/* <div id="content${exercice.id}" class="collapse">
  <div class="card-body border-top">${exercice.content}</div>
</div>; */

// ** Fonction pour gérer l'ouverture des modals d'exercices. Les boutons "Afficher l'exercice" ont un attribut data-id correspondant à l'ID de l'exercice. Lorsqu'un bouton est cliqué, on récupère l'exercice correspondant et on affiche son contenu dans la modal.

const exerciceModal = document.getElementById("exerciceModal");

function displayModalContent() {
  const modal = new window.bootstrap.Modal(exerciceModal);
  // définir les éléments de la modal pour injecter le contenu de l'exercice
  const modalTitle = document.getElementById("exerciceModalTitle");
  const modalContent = document.getElementById("modalContent");
  const exerciceSolution = document.getElementById("modalSolutionContent");
  // Get le solution collapse pour pouvoir le réinitialiser à chaque ouverture de modal
  const solutionCollapse = document.getElementById("modalSolution");
  // Ajouter un event listener à chaque bouton "Afficher l'exercice" pour ouvrir la modal et injecter le contenu de l'exercice correspondant.
  const openModalBtns = document.querySelectorAll(".open-modal-btn");
  openModalBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // formater l'id en nombre (car il est automatiquement récupéré en string par le dataset qui lui va chercher l'id affecté à la carte ciblée par l'utilisateur).
      // Une fois cet ID formaté, on peut le comparer avec les id du tableau exercices et afficher le contenu de l'exercice correspondant dans la modal.
      const id = parseInt(btn.dataset.id);
      const exercice = exercices.find((exercice) => exercice.id === id);

      // Reset solution collapse before opening
      solutionCollapse.classList.remove("show");

      // Inject content
      modalTitle.innerHTML = exercice.title;
      modalContent.innerHTML = exercice.content;
      exerciceSolution.innerHTML = exercice.solution;

      modal.show();
    });
  });
}

// Avant d'afficher les exercices, on vide les conteneurs pour éviter les doublons en cas de rechargement ou de modification du script.
if (frenchExercisesContainer) {
  frenchExercisesContainer.innerHTML = "";
}
if (mathExercisesContainer) {
  mathExercisesContainer.innerHTML = "";
}
if (scienceExercisesContainer) {
  scienceExercisesContainer.innerHTML = "";
}

// ** Fonction regex pour formater le niveau d'étude avec des exposants (ex. : "3ème secondaire" devient "3<sup>ème</sup> secondaire").
// (\d)	captures one digit → group $1
// ([a-zA-Zèé]{1,3})	captures 1 to 3 letters (including accented letters) → group $2
// g flag	replaces all matches in the string

function formatLevel(level) {
  return level.replace(/(\d)([a-zA-Zèé]{1,3})/g, "$1<sup>$2</sup>");
}

// ** Fonction pour attribuer l'icône du niveau d'étude en fonction de la première lettre du niveau (1, 2, 3, 4, 5).
function setLevelIcon(level) {
  // Extract the leading digit from the level string
  const year = level.match(/^(\d)/);
  if (!year) return "";

  const number = parseInt(year[1]);
  // Match always returns an array, so we access the first element and convert it to an integer.
  // [0] → the entire regex match
  //[1] → the first ( ) capture group

  if (number <= 2) {
    return `<img src="pictures/icons/level1.svg" alt="Niveau débutant"       width="24" height="24">`;
  } else if (number <= 4) {
    return `<img src="pictures/icons/level2.svg" alt="Niveau intermédiaire"  width="24" height="24">`;
  } else {
    return `<img src="pictures/icons/level3.svg" alt="Niveau avancé"         width="24" height="24">`;
  }
}

// ** MAIN LOOP ** //
// Parcours la liste des exercices et affichage dans le conteneur approprié selon la matière. Redéfinit les IDs pour s'assurer qu'ils sont uniques et commencent à 1.

for (let i = 0; i < exercices.length; i++) {
  exercices[i].level = formatLevel(exercices[i].level);
  exercices[i].levelIcon = setLevelIcon(exercices[i].level);
  if (exercices[i].subject === "Mathématiques") {
    displayExercices([exercices[i]], mathExercisesContainer);
  } else if (exercices[i].subject === "Français") {
    displayExercices([exercices[i]], frenchExercisesContainer);
  } else {
    displayExercices([exercices[i]], scienceExercisesContainer);
  }
}

// Appel de la fonction pour gérer les boutons "Voir tout" après que tous les exercices ont été affichés, afin que les éléments HTML soient présents dans le DOM.
showExtraCards();

// important de préciser la condition sans quoi la fonction serait appelée même si la modal n'existe pas dans le DOM (comme c'est le cas sur la page ressources.html)
if (exerciceModal) {
  displayModalContent();
}

// ** Ressources links (HTML GRID)
const ressources = [
  // ── GÉNÉRAL ──────────────────────────────────────────────────
  {
    titre: "Kartable",
    categorie: "Général",
    description: "Cours complets et exercices pour tous les niveaux.",
    url: "https://www.kartable.fr",
    icon: "pictures/ressources/kartable.svg",
  },
  {
    titre: "Schoolmouv",
    categorie: "Général",
    description: "Vidéos de cours animées par des enseignants.",
    url: "https://www.schoolmouv.fr",
    icon: "pictures/ressources/schoolmouv.svg",
  },
  {
    titre: "Les Bons Profs",
    categorie: "Général",
    description: "Vidéos pédagogiques claires et bien structurées.",
    url: "https://www.lesbonsprofs.com",
    icon: "pictures/ressources/lesbonsprofs.svg",
  },
  // ── MATHÉMATIQUES ─────────────────────────────────────────────
  {
    titre: "Mathenpoche",
    categorie: "Mathématiques",
    description: "Exercices interactifs gratuits par chapitre.",
    url: "https://mathenpoche.sesamath.net",
    icon: "pictures/ressources/mathenpoche.svg",
  },
  {
    titre: "Cacatoès",
    categorie: "Mathématiques",
    description: "Exercices en ligne avec correction automatique.",
    url: "https://www.cacatoes.com",
    icon: "pictures/ressources/cacatoes.svg",
  },
  {
    titre: "Khan Academy",
    categorie: "Mathématiques",
    description: "Cours progressifs en maths, disponibles en français.",
    url: "https://fr.khanacademy.org",
    icon: "pictures/ressources/khan.svg",
  },
  // ── FRANÇAIS ─────────────────────────────────────────────────
  {
    titre: "Projet Voltaire",
    categorie: "Français",
    description: "Entraînement à l'orthographe et à la grammaire.",
    url: "https://www.projet-voltaire.fr",
    icon: "pictures/ressources/voltaire.svg",
  },
  {
    titre: "BnF Gallica",
    categorie: "Français",
    description: "Textes littéraires classiques libres de droits.",
    url: "https://gallica.bnf.fr",
    icon: "pictures/ressources/gallica.svg",
  },
  {
    titre: "Le Conjugueur",
    categorie: "Français",
    description: "Conjugaison complète de tous les verbes français.",
    url: "https://leconjugueur.lefigaro.fr",
    icon: "pictures/ressources/conjugueur.svg",
  },
  // ── SCIENCES ─────────────────────────────────────────────────
  {
    titre: "SVT en poche",
    categorie: "Sciences",
    description: "Cours de biologie et sciences de la vie illustrés.",
    url: "https://www.svtenpoche.com",
    icon: "pictures/ressources/svt.svg",
  },
  {
    titre: "PhET Simulations",
    categorie: "Sciences",
    description: "Simulations interactives de physique et chimie.",
    url: "https://phet.colorado.edu/fr",
    icon: "pictures/ressources/phet.svg",
  },
  {
    titre: "Futura Sciences",
    categorie: "Sciences",
    description: "Articles scientifiques vulgarisés pour les jeunes.",
    url: "https://www.futura-sciences.com",
    icon: "pictures/ressources/futurasciences.svg",
  },
];

const ressourceContainer = document.getElementById("ressourcesContainer");
function displayRessources() {
  ressources.forEach((ressource) => {
    const card = document.createElement("div");
    card.className = "col";
    // All card act as a link to the ressource url
    card.innerHTML = `
      <a href="${ressource.url}" target="_blank" rel="noopener noreferrer"
         class="ressource-card d-flex flex-column align-items-center text-center
                text-decoration-none p-3 h-100 rounded-3 border">
        <img src="${ressource.icon}" alt="${ressource.titre}" width="40" height="40" class="mb-2">
        <strong class="mb-1">${ressource.titre}</strong>
        <small class="text-muted">${ressource.description}</small>
      </a>
    `;
    ressourceContainer.appendChild(card);
  });
}

if (ressourceContainer) {
  displayRessources();
}

// ** ressource files to download

const files = [
  {
    titre: "Planning hebdomadaire",
    description: "Tableau vierge à imprimer pour organiser ta semaine.",
    fichier: "files/planning-semaine.pdf",
    icon: "pictures/icons/files_planning.svg",
  },
  {
    titre: "Méthodes de révision",
    description: "Pomodoro, répétition espacée, fiche efficace.",
    fichier: "files/fiche-methode-revision.pdf",
    icon: "pictures/icons/files_revisions.svg",
  },
  {
    titre: "Figures de style",
    description: "Les 12 figures clés avec définitions et exemples.",
    fichier: "files/fiche-figures-de-style.pdf",
    icon: "pictures/icons/files_figuresdestyle.svg",
  },
  {
    titre: "Formules de maths",
    description: "Géométrie, algèbre et statistiques en un coup d'oeil.",
    fichier: "files/fiche-formules-maths.pdf",
    icon: "pictures/icons/files_formules.svg",
  },
];

// Fonction pour afficher les fichiers téléchargeables dans la section "Ressources".

const filesContainer = document.getElementById("filesContainer");

function displayFiles() {
  files.forEach((file) => {
    const fileItem = document.createElement("div");
    fileItem.className =
      "pdf-item d-flex align-items-center justify-content-between p-3 mb-3 rounded-3 border";
    fileItem.innerHTML = `
    <div class="d-flex align-items-center gap-3">
    <img src="${file.icon}" alt="PDF" width="36" height="36">
    <div>
      <p class="fw-semibold mb-0">${file.titre}</p>
      <small class="text-muted">${file.description}</small>
    </div>
  </div>
  <a href="${file.fichier}" download class="btn btn-outline-primary btn-sm">
    Télécharger
  </a>`;
    filesContainer.appendChild(fileItem);
  });
}

if (filesContainer) {
  displayFiles();
}

// ** Form validation
const contactForm = document.getElementById("contactForm");

function validateForm(event) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  // Initialize the Bootstrap toast for success messages. This assumes that there is an element with id "successToast" in the HTML that is set up as a Bootstrap toast.
  const successToast = new window.bootstrap.Toast(
    document.getElementById("successToast"),
  );

  emailInput.addEventListener("input", () => {
    // Regex pour valider le format de l'email (la fonction native checkvalidity() ne vérifiant que l'attribut `type="email"` via l'insertion de l'@).
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Si l'email ne correspond pas au format, on utilise setCustomValidity pour définir un message d'erreur personnalisé qui sera affiché par le navigateur en temps réel (raison pour laquelle on utilise setCustomValidity avant la submission du formulaire). Si l'email est valide, on réinitialise la validité personnalisée pour permettre au formulaire de se soumettre correctement.
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.setCustomValidity(
        "Veuillez entrer un email valide (ex: nom@domaine.com)",
      );
    } else {
      emailInput.setCustomValidity(""); // clears the error live
    }
  });
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Trim les valeurs pour éviter les espaces vides
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // checkValidity() is a native browser method — it's built into every HTML form element, no library needed.
    if (!contactForm.checkValidity()) {
      // Si le formulaire n'est pas valide ou si l'email ne correspond pas au format, on ajoute la classe "was-validated" pour afficher les messages d'erreur de Bootstrap. Sinon, on affiche une toast de succès, on réinitialise le formulaire et on enlève la classe "was-validated" pour réinitialiser l'état du formulaire.
      contactForm.classList.add("was-validated");
      return;
    } else {
      // if all valid
      successToast.show();
      contactForm.reset();
      emailInput.setCustomValidity(""); // reset custom validity after success
      contactForm.classList.remove("was-validated");
    }
  });
}

if (contactForm) {
  validateForm();
}

// ** Fonction pour gérer le thème sombre / clair. Générée avec l'IA. Le thème est sauvegardé dans le localStorage pour persister entre les sessions. Lorsqu'on clique sur le bouton de toggle, on ajoute ou enlève la classe "dark-theme" au body, et on met à jour l'icône du bouton en fonction du thème actuel.
const themeToggleBtn = document.getElementById("themeToggle");

function getPreferredTheme() {
  // on vérifie d'abord si l'utilisateur a déjà choisi un thème dans le localStorage. Si oui, on retourne ce thème. Sinon, on utilise la préférence du système (préférence de couleur) pour déterminer le thème par défaut.
  const storedTheme = localStorage.getItem("theme");

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function updateThemeToggleLabel(isDark) {
  if (!themeToggleBtn) {
    return;
  }

  themeToggleBtn.innerHTML = isDark
    ? `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.25" />
        <path d="M12 19.25v2.25" />
        <path d="M4.93 4.93l1.59 1.59" />
        <path d="M17.48 17.48l1.59 1.59" />
        <path d="M2.5 12h2.25" />
        <path d="M19.25 12h2.25" />
        <path d="M4.93 19.07l1.59-1.59" />
        <path d="M17.48 6.52l1.59-1.59" />
      </svg>
      <span class="visually-hidden">Activer le mode clair</span>
    `
    : `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M6 .278a.77.77 0 0 1 .08.858 6.59 6.59 0 0 0-.625 2.083c0 3.2 2.6 5.8 5.8 5.8.72 0 1.41-.13 2.05-.36a.77.77 0 0 1 1.01.94A7 7 0 1 1 6 .278z"/>
      </svg>
      
      <span class="visually-hidden">Activer le mode sombre</span>
    `;
  // Update ARIA attributes for accessibility
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Activer le mode clair" : "Activer le mode sombre",
  );
  themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  // On enregistre le thème choisi dans le localStorage pour qu'il soit appliqué lors des prochaines visites. On applique le thème en ajoutant un attribut data-bs-theme au document.documentElement (balise <html>) que Bootstrap utilise pour appliquer les styles correspondants. Enfin, on met à jour le label du bouton de toggle pour refléter le thème actuel.
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  updateThemeToggleLabel(isDark);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-bs-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
}

applyTheme(getPreferredTheme());

if (themeToggleBtn) {
  // Appel de la fonction pour gérer le clic sur le bouton de toggle du thème. Lorsqu'on clique, on bascule entre les thèmes clair et sombre.
  themeToggleBtn.addEventListener("click", toggleTheme);
}
