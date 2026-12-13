/**
 * Вопросы квиза из docs/05-content-spec.md, раздел «Квиз: 14 вопросов».
 * Каждый вопрос — да / нет / не знаю. «Да» — хорошая практика и полный балл.
 */

export type QuizQuestion = {
  id: string
  question: string
  /** пункт базового чек-листа, который закрывает тему вопроса */
  checklistId: string
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Пароль от почты отличается от паролей в соцсетях?',
    checklistId: 'b2',
  },
  {
    id: 'q2',
    question: 'Включена 2FA в почте?',
    checklistId: 'b1',
  },
  {
    id: 'q3',
    question: '2FA — приложение или ключ, а не SMS?',
    checklistId: 'b1',
  },
  {
    id: 'q4',
    question: 'Пароли хранятся в менеджере, а не в заметках и браузере?',
    checklistId: 'b2',
  },
  {
    id: 'q5',
    question: 'Коды восстановления сохранены офлайн?',
    checklistId: 'b3',
  },
  {
    id: 'q6',
    question: 'Проверял(а) свои данные на утечки за последний год?',
    checklistId: 'b4',
  },
  {
    id: 'q7',
    question: 'Стоит PIN на SIM-карте?',
    checklistId: 'b9',
  },
  {
    id: 'q8',
    question: 'Проверял(а) активные сессии в аккаунтах за последний месяц?',
    checklistId: 'b6',
  },
  {
    id: 'q9',
    question: 'Включены уведомления о новых входах?',
    checklistId: 'b7',
  },
  {
    id: 'q10',
    question: 'Не запускаешь файлы из Discord и Telegram от незнакомцев?',
    checklistId: 'b12',
  },
  {
    id: 'q11',
    question: 'Проверял(а), какие приложения имеют доступ к Google или Apple аккаунту?',
    checklistId: 'b10',
  },
  {
    id: 'q12',
    question: 'Есть резервная копия важных файлов?',
    checklistId: 'b11',
  },
  {
    id: 'q13',
    question: 'Автообновления системы и браузера включены?',
    checklistId: 'b12',
  },
  {
    id: 'q14',
    question: 'Знаешь, куда обратиться, если аккаунт угнали?',
    checklistId: 'b1',
  },
]
