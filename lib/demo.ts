
export const demoStats = {
  students: 128,
  classes: 9,
  missions: 32,
  questions: 96,
  averageScore: 78,
  accuracy: 84,
};

export const demoStudents = [
  { id: "1", name: "Leonardo Machado", email: "leozinnjr8@gmail.com", enrollment_number: "0000000", institution: "IFBA", class: "2º Ano A", score: 90, accuracy: 88 },
  { id: "2", name: "Ana Beatriz", email: "ana@ifba.edu.br", enrollment_number: "2026001", institution: "IFBA", class: "2º Ano A", score: 80, accuracy: 82 },
  { id: "3", name: "Rafael Santos", email: "rafael@ifba.edu.br", enrollment_number: "2026002", institution: "IFBA", class: "1º Ano B", score: 70, accuracy: 75 },
  { id: "4", name: "Marina Costa", email: "marina@ifba.edu.br", enrollment_number: "2026003", institution: "IFBA", class: "3º Ano", score: 110, accuracy: 92 },
];

export const demoMissions = [
  { id: "m1", title: "Povos Originários", chapter: "Brasil Colônia", reward_score: 10, mission_order: 1, active: true },
  { id: "m2", title: "Chegada dos Portugueses", chapter: "Brasil Colônia", reward_score: 10, mission_order: 2, active: true },
  { id: "m3", title: "Primeira Missa", chapter: "Brasil Colônia", reward_score: 10, mission_order: 3, active: true },
  { id: "m4", title: "Independência do Brasil", chapter: "Brasil Império", reward_score: 20, mission_order: 11, active: true },
];

export const demoQuestions = [
  { id: "q1", title: "Povos Originários", question_text: "Quem já vivia no Brasil antes da chegada dos portugueses?", difficulty: "easy", question_type: "multiple_choice", media_url: "", active: true },
  { id: "q2", title: "Chegada", question_text: "Em que ano os portugueses chegaram ao Brasil?", difficulty: "easy", question_type: "multiple_choice", media_url: "", active: true },
  { id: "q3", title: "Pau-Brasil", question_text: "Qual árvore deu origem ao nome Brasil?", difficulty: "medium", question_type: "image_choice", media_url: "", active: true },
];

export const demoRankings = [
  { position: 1, name: "Marina Costa", institution: "IFBA", score: 110 },
  { position: 2, name: "Leonardo Machado", institution: "IFBA", score: 90 },
  { position: 3, name: "Ana Beatriz", institution: "IFBA", score: 80 },
  { position: 4, name: "Rafael Santos", institution: "IFBA", score: 70 },
];
