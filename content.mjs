export const profile = {
  en: {
    name: 'Nikita Baranov',
    years: '9+ years of experience',
    intro: 'I build AI agents and search systems for market analytics, payments and legal research. I take them from the first prototype to production.',
    download: 'Download CV',
    language: 'Language',
    timezone: 'Central European Time',
    contact: 'Contact',
    summaryTitle: 'Summary',
    summary: 'I combine <strong>language models, search and OCR</strong> to help people find answers they can verify. An analyst can trace a market shift back to the data. A lawyer can jump straight to the contract clause behind an answer. I also build <strong>evaluation tools</strong> so product teams can test changes to their agents before release.',
    hobby: 'I make games in my spare time.',
    gameLink: 'Yagodki on Steam',
    approachTitle: 'How I work',
    approach: [
      'I turn product requirements into <strong>test cases</strong> that product managers can run themselves.',
      'I make answers <strong>easy to verify</strong> by showing the source passages and the tools the agent used.',
      'I <strong>replay failed conversations</strong> to test a fix and check for regressions in other cases.',
      'I stay involved <strong>after launch</strong>, tracing errors back to the step where the agent went wrong.',
    ],
    availability: 'Open to remote opportunities',
    skills: 'Skills',
    projects: 'Selected projects',
    demo: 'Live demo',
    code: 'Source code',
    experience: 'Experience',
    present: 'Present',
    education: 'Education',
    school: 'Moscow Power Engineering Institute',
    faculty: 'Information Technologies and Computer Science',
    degrees: ['Master’s degree', 'Bachelor’s degree'],
    publication: 'Publication',
    paper: 'I co-authored a paper on how deep learning can help interpret noncoding genetic variants across cell types.',
    top: 'Back to top',
  },
  ru: {
    name: 'Никита Баранов',
    years: '9+ лет опыта',
    intro: 'Создаю ИИ-агентов и поисковые системы для аналитики, финтеха и работы с юридическими документами. Отвечаю за архитектуру, запуск и мониторинг.',
    language: 'Язык',
    timezone: 'Центральноевропейское время',
    contact: 'Контакты',
    summaryTitle: 'Обо мне',
    summary: 'Сочетаю <strong>языковые модели, поиск и OCR</strong>, чтобы ответ можно было сверить с первоисточником. Аналитик видит, какие данные объясняют изменения на рынке, а юрист может сразу открыть нужный пункт договора. Для продуктовых команд делаю <strong>инструменты оценки качества</strong>, чтобы они могли сами тестировать агентов перед релизом.',
    hobby: 'В свободное время делаю игры.',
    gameLink: '«Ягодки» в Steam',
    approachTitle: 'Как я работаю',
    approach: [
      'Превращаю требования к продукту в <strong>тестовые сценарии</strong>, которые продакт-менеджеры могут запускать сами.',
      'Показываю, на какие <strong>источники</strong> опирался агент и какие инструменты он вызывал.',
      '<strong>Воспроизвожу ошибки</strong> на тех же диалогах и проверяю, как исправление влияет на другие сценарии.',
      '<strong>После запуска</strong> слежу за работой агента и разбираю по шагам, где он ошибся.',
    ],
    availability: 'Открыт к предложениям об удалённой работе',
    skills: 'Навыки',
    projects: 'Избранные проекты',
    demo: 'Демо',
    code: 'Исходный код',
    experience: 'Опыт работы',
    present: 'сейчас',
    education: 'Образование',
    school: 'НИУ «МЭИ»',
    faculty: 'Институт информационных технологий и вычислительной техники',
    degrees: ['Магистратура', 'Бакалавриат'],
    publication: 'Публикация',
    paper: 'В соавторстве с коллегами исследовал, как нейросеть помогает интерпретировать генетические варианты в некодирующих участках ДНК для разных типов клеток.',
    top: 'Наверх',
  },
}

export const projects = [
  {
    name: 'Afterhours', repo: 'afterhours', ruDemo: true,
    en: 'A support agent replays a failed conversation, changes one rule and checks whether the fix breaks other cases.',
    ru: 'Агент поддержки разбирает ошибку в диалоге, меняет одно правило и проверяет, как это повлияет на другие ответы.',
  },
  {
    name: 'Understory', repo: 'understory', ruDemo: true,
    en: 'Maps support chats into workflows. Trace missed deadlines and repeated questions back to the original messages.',
    ru: 'Строит карту процессов по чатам поддержки. От пропущенного срока или повторного вопроса можно перейти к конкретному сообщению.',
  },
  {
    name: 'Meterbook', repo: 'llm-spend',
    en: 'Tracks LLM spending across providers. See which team drove a cost increase and trace each charge to its billing record.',
    ru: 'Сводит счета за LLM от разных провайдеров. Можно узнать, у какой команды выросли расходы, и проверить каждое списание.',
  },
]

export const skills = [
  {
    en: 'Agents & retrieval', ru: 'Агенты и поиск',
    tools: 'LangGraph, LangChain, LlamaIndex, MCP, RAG',
    detail: { en: 'Tool calling, human review, model routing', ru: 'Вызов инструментов, проверка человеком, выбор модели' },
  },
  {
    en: 'Evaluation & observability', ru: 'Оценка и мониторинг',
    tools: 'Langfuse, LangSmith, OpenTelemetry',
    detail: { en: 'LLM evaluation, regression testing', ru: 'Оценка LLM, регрессионное тестирование' },
  },
  {
    en: 'Models & inference', ru: 'Модели и инференс',
    tools: 'PyTorch, Hugging Face Transformers, Sentence Transformers, PEFT, vLLM, Text Generation Inference',
  },
  {
    en: 'Backend & data', ru: 'Бэкенд и данные',
    tools: 'Python, FastAPI, Docker, Kubernetes, CI/CD, PostgreSQL, Redis, ClickHouse, Qdrant, Elasticsearch',
  },
  {
    en: 'Document processing', ru: 'Обработка документов',
    tools: 'Mistral OCR, Docling, Unstructured, PyMuPDF',
  },
]

export const jobs = [
  {
    company: 'Blask', url: 'https://blask.com/', role: 'Senior AI Engineer', start: '2025-03',
    en: [
      'Launched an analytics assistant that connects market data with external events. Customers can compare markets and check the sources behind an explanation.',
      'Automated the move from Paperclip and n8n prototypes to production. The resulting agent services saved the company <strong>€150,000 in their first month</strong>.',
      'Built a tool for product managers to write test scenarios and inspect agent responses and tool calls. Release checks went from <strong>1–2 days to under 2 hours</strong>.',
    ],
    ru: [
      'Создал ИИ-ассистента для аналитики. Он сопоставляет рыночные данные с внешними событиями, позволяет сравнивать рынки и проверять источники.',
      'Автоматизировал перенос прототипов агентов из Paperclip и n8n в продакшен. Запущенные сервисы сэкономили компании <strong>150 000 € за первый месяц</strong>.',
      'Сделал инструмент, в котором продакт-менеджеры сами пишут сценарии и проверяют ответы агентов и вызовы инструментов. Проверка релиза занимала <strong>1–2 дня</strong>, теперь на неё уходит <strong>меньше двух часов</strong>.',
    ],
    stack: 'Python, LangGraph, FastAPI, MCP, Langfuse, ClickHouse',
  },
  {
    company: 'Colibrix One', url: 'https://colibrix.one/', role: 'Senior AI Engineer', start: '2023-10', end: '2025-03',
    en: [
      'Built an agent that turns API documentation into clients, field mappings, validators, error handlers and tests for engineer review. This cut integration time to <strong>3–4 days per payment provider</strong>.',
      'Deployed a claims assistant on our own infrastructure using Llama 3 70B, fine-tuned 8B models and vLLM. Sensitive payment data stayed inside the company.',
      'Developed a retrieval assistant that answers questions about payment documentation with citations and produces integration specifications.',
    ],
    ru: [
      'Разработал агента, который по документации API готовит клиент, сопоставляет поля, пишет валидаторы и тесты для проверки инженером. Подключение платёжного провайдера стало занимать <strong>3–4 дня</strong>.',
      'Запустил ассистента для разбора претензий на собственной инфраструктуре с Llama 3 70B, дообученными моделями 8B и vLLM. Платёжные данные оставались внутри компании.',
      'Собрал RAG-ассистента, который отвечает на вопросы по документации со ссылками на источники и готовит спецификации для интеграций.',
    ],
    stack: 'Python, LangGraph, LlamaIndex, vLLM, Hugging Face Transformers, PEFT',
  },
  {
    company: 'Hercules AI', url: 'https://www.hercules.ai/', role: 'Senior AI Engineer', start: '2022-02', end: '2023-10',
    en: [
      'Combined OCR and language models to extract compensation figures, fund structures and contract terms. Extraction reached <strong>92% accuracy</strong> on internal ground-truth datasets.',
      'Linked answers to highlighted passages on the original pages and made extraction results reusable across questions.',
    ],
    ru: [
      'Объединил OCR и языковые модели для извлечения данных о выплатах, структуре фондов и условиях договоров. На внутренних размеченных данных <strong>точность составила 92%</strong>.',
      'Добавил к ответам ссылки на выделенные фрагменты оригинала и возможность повторно использовать результаты обработки документов.',
    ],
    stack: 'Python, LangChain, LlamaIndex, FastAPI, PyMuPDF, Qdrant',
  },
  {
    company: 'UnleashingAI', role: 'Senior AI Engineer', start: '2020-11', end: '2022-02',
    en: ['Combined hybrid search and model adaptation to build a multilingual legal assistant that cites laws, regulations and court decisions.'],
    ru: ['Разработал многоязычного юридического ассистента с гибридным поиском и адаптацией модели. Он отвечает со ссылками на законы, нормативные акты и судебные решения.'],
  },
  {
    company: 'Aitu-Dala', url: 'https://aitudala.kz/', role: 'ML / NLP Engineer', start: '2019-10', end: '2020-11',
    en: ['Built a moderation system for AI News that detects spam, toxicity and policy violations, then sends high-risk comments to human reviewers.'],
    ru: ['Сделал систему модерации для AI News. Она выявляла спам, токсичные комментарии и нарушения правил, а спорные случаи передавала модераторам.'],
  },
  {
    company: 'MTS AI', url: 'https://mts.ai/en/home/', role: 'NLP Engineer', start: '2017-08', end: '2019-10',
    en: ['Developed parts of a medical chatbot that collected symptoms, suggested a specialist and prepared a summary for the doctor before each appointment.'],
    ru: ['Разрабатывал модули медицинского чат-бота. Он собирал симптомы, помогал выбрать специалиста и готовил для врача сводку перед приёмом.'],
  },
]
