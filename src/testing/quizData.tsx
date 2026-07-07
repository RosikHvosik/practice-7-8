export type tTasks = {
    "question": string;
    "answer": string;
}[];

export type tQuizzes = {
    "id": number,
    "type": "M" | "S" | "SC" | "MC",
    "title": string,
    "tasks": tTasks,
}[];

export const quiz: tQuizzes = [
  {
    "id": 1,
    "type": "M",
    "title": "Сопоставьте фильм и режиссёра.",
    "tasks": [
      { "question": "Побег из Шоушенка", "answer": "Фрэнк Дарабонт" },
      { "question": "Тёмный рыцарь", "answer": "Кристофер Нолан" },
      { "question": "Криминальное чтиво", "answer": "Квентин Тарантино" },
      { "question": "Семь самураев", "answer": "Акира Куросава" },
    ]
  },
  {
    "id": 2,
    "type": "M",
    "title": "Сопоставьте фильм и год выпуска.",
    "tasks": [
      { "question": "Побег из Шоушенка", "answer": "1994" },
      { "question": "Крёстный отец", "answer": "1972" },
      { "question": "Тёмный рыцарь", "answer": "2008" },
      { "question": "Интерстеллар", "answer": "2014" },
      { "question": "Паразиты", "answer": "2019" },
    ]
  },
  {
    "id": 3,
    "type": "S",
    "title": "Отсортируйте фильмы по убыванию рейтинга.",
    "tasks": [
      { "question": "Побег из Шоушенка", "answer": "1" },
      { "question": "Крёстный отец", "answer": "2" },
      { "question": "Тёмный рыцарь", "answer": "3" },
      { "question": "Крёстный отец 2", "answer": "4" },
      { "question": "Властелин колец: Возвращение короля", "answer": "5" },
    ]
  },
  {
    "id": 4,
    "type": "SC",
    "title": "Кто режиссёр фильма «Начало» (2010)?",
    "tasks": [
      { "question": "Стивен Спилберг", "answer": "false" },
      { "question": "Кристофер Нолан", "answer": "true" },
      { "question": "Мартин Скорсезе", "answer": "false" },
      { "question": "Квентин Тарантино", "answer": "false" },
    ]
  },
  {
    "id": 5,
    "type": "MC",
    "title": "Какие фильмы снял Кристофер Нолан? Выберите все правильные варианты.",
    "tasks": [
      { "question": "Тёмный рыцарь", "answer": "true" },
      { "question": "Интерстеллар", "answer": "true" },
      { "question": "Начало", "answer": "true" },
      { "question": "Престиж", "answer": "true" },
      { "question": "Крёстный отец", "answer": "false" },
      { "question": "Паразиты", "answer": "false" },
    ]
  },
  {
    "id": 6,
    "type": "SC",
    "title": "В какой стране снят фильм «Семь самураев»?",
    "tasks": [
      { "question": "США", "answer": "false" },
      { "question": "Япония", "answer": "true" },
      { "question": "Италия", "answer": "false" },
      { "question": "Франция", "answer": "false" },
    ]
  }
];