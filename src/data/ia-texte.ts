// Données du module « Les IA qui écrivent », partagées avec son labo
// (src/pages/labos/). Chiffres sourcés : voir docs/sources/ia-mecanismes.md.

export const MAILLONS_LLM = [
  {
    icone: '📚',
    titre: 'Rassembler des textes',
    texte: "On collecte d'immenses quantités de textes : pages web, livres, code, articles, puis on les nettoie. GPT-2 (2019) a appris sur environ 40 Go de texte tiré de 8 millions de pages web ; pour Llama 3 (2024), Meta annonce plus de 15 000 milliards de tokens, dont à peine plus de 5 % dans une autre langue que l'anglais. La liste exacte des textes n'est en général pas publiée.",
    qui: 'Des robots d’indexation, des équipes d’ingénierie… et les autrices et auteurs de tous ces textes, rarement consulté·es.',
  },
  {
    icone: '🔥',
    titre: 'Pré-entraîner',
    texte: "Le modèle lit ces textes et s'entraîne à deviner le token suivant, des milliers de milliards de fois. À chaque erreur, la descente de gradient ajuste un peu ses paramètres : 1,5 milliard pour GPT-2 (2019), 175 milliards pour GPT-3 (2020), entraîné sur 300 milliards de tokens.",
    qui: 'Des milliers de processeurs graphiques qui tournent pendant des semaines, dans des centres de données qui consomment de l’électricité et de l’eau.',
  },
  {
    icone: '🧑‍🏫',
    titre: 'Ajuster avec des humains',
    texte: "Un modèle qui ne fait que prolonger des textes n'est pas un assistant. Des personnes écrivent des exemples de bonnes réponses et classent les réponses du modèle ; on l'entraîne encore pour qu'il préfère celles qui sont jugées meilleures. Pour InstructGPT (2022), ces préférences étaient celles d'une quarantaine d'annotatrices et d'annotateurs.",
    qui: 'Des annotatrices et annotateurs, souvent sous-traité·es, parfois dans des pays où ce travail est très mal payé.',
  },
  {
    icone: '🛡️',
    titre: 'Filtrer',
    texte: "On ajoute des garde-fous : refuser certaines demandes, repérer les contenus violents ou illégaux. Pour apprendre à les reconnaître, des humains doivent d'abord les lire et les étiqueter.",
    qui: 'Des modératrices et modérateurs, exposé·es à des contenus parfois traumatisants.',
  },
  {
    icone: '💬',
    titre: 'Répondre',
    texte: "Quand tu poses une question, ton texte est découpé en tokens, et le modèle calcule le token suivant, puis le suivant… Chaque token demande un calcul qui fait intervenir tous ses paramètres.",
    qui: 'Encore des processeurs graphiques, dans un centre de données, pour chacune des questions posées dans le monde.',
  },
];
