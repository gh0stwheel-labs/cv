export const profile = {
  en: {
    name: 'Nikita Baranov',
    headline: 'AI Engineer — full-stack + LLM agents, end to end',
    intro: 'I build search engines, RAG systems, document processing tools and conversational AI from scratch.',
    delivery: 'I help teams identify which workflows are worth automating with LLMs and take projects from proof of concept through deployment and ongoing support.',
    download: 'Download CV',
    language: 'Language',
    timezone: 'Central European Time',
    contact: 'Contact',
    summaryTitle: 'Summary',
    background: '<strong>Senior/Staff AI Engineer</strong> with 9 years in product development',
    summary: 'I work across the stack, from backend services and ML models to LLM evaluation pipelines and observability.',
    focus: 'I build <strong>AI Software Factories</strong> where agents take a PoC to production on their own. They configure access controls, connect to databases, run evals and set up tracing and monitoring. I design the engineering pipelines and agent harnesses for these multi-agent environments.',
    hobby: 'In my spare time, I make',
    gameLink: 'games',
    approachTitle: 'How I work',
    approach: [
      'I take a loose brief, work through the unknowns and deliver a <strong>working system</strong>.',
      '<strong>Systems first.</strong> I map the workflow and weigh the trade-offs before writing code.',
      '<strong>Relentless prototyper.</strong> I turn ideas into working experiments fast.',
      'I stay calm when requirements change and keep <strong>remote collaboration lightweight</strong>.',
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
    headline: 'AI Engineer — full-stack + LLM-агенты, end-to-end',
    intro: 'С нуля разрабатываю поисковые и RAG-системы, сервисы обработки документов и conversational AI.',
    delivery: 'Разбираю внутренние процессы компании и нахожу задачи, которые стоит автоматизировать с помощью LLM. Веду проекты от PoC до запуска и поддержки в проде.',
    language: 'Язык',
    timezone: 'Центральноевропейское время',
    contact: 'Контакты',
    summaryTitle: 'Кратко',
    background: '<strong>Senior/Staff AI Engineer</strong> с 9-летним опытом продуктовой разработки',
    summary: 'Отвечаю за весь стек — backend, LLM/ML, eval-пайплайны и observability.',
    focus: 'Сейчас строю <strong>AI Software Factories</strong>, где агенты сами доводят PoC до прода. Они настраивают доступы, подключают БД, прогоняют evals, добавляют трейсинг и мониторинг. Для этих мультиагентных сред я проектирую agentic engineering pipelines и agent harnesses.',
    hobby: 'В свободное время делаю',
    gameLink: 'игры',
    approachTitle: 'Как я работаю',
    approach: [
      'Превращаю размытое ТЗ в <strong>готовую систему</strong>. Неопределённость беру на себя.',
      '<strong>Сначала система.</strong> До первой строчки кода продумываю архитектуру и разбираю трейд-оффы.',
      '<strong>Неугомонный прототипировщик.</strong> Быстро превращаю идеи в рабочие эксперименты.',
      'Спокойно реагирую на смену требований. Работаю удалённо с <strong>минимумом оверхеда</strong>.',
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
    en: 'A support agent with a recursive self-improvement (RSI) loop. It revises both its rules and the strategy for updating them, then replays conversations to catch regressions.',
    ru: 'Самоулучшающийся RSI-агент поддержки. Разбирает ошибки в диалогах, меняет свои правила и стратегию их обновления. Повторно прогоняет диалоги, чтобы поймать регрессии.',
  },
  {
    name: 'Understory', repo: 'understory', ruDemo: true,
    en: 'Tracks overlapping requests in support chats to flag missed deadlines and repeated questions. In the live demo, a JEV-like model identifies which request each message belongs to.',
    ru: 'Сервис для анализа чатов поддержки. Находит пропущенные сроки и повторные вопросы. В live-демо JEV-like модель определяет, к какому из параллельных обращений относится каждая реплика.',
  },
  {
    name: 'Meterbook', repo: 'llm-spend',
    en: 'A unified LLM gateway for tracking spend and managing access. Compare provider bills in the dashboard. In the sandbox, issue an API key and trace the cost of each test call to a team or project.',
    ru: 'Единый LLM-gateway для контроля расходов и управления доступом. Дашборд сводит счета провайдеров. В песочнице можно выдать API-ключ и посмотреть стоимость тестовых запросов по командам и проектам.',
  },
]

export const skills = [
  {
    en: 'Agents & retrieval', ru: 'Агенты и поиск',
    tools: 'LangGraph, LangChain, LlamaIndex, MCP, RAG',
    detail: { en: 'Tool calling, human review, model routing', ru: 'Вызов инструментов, проверка человеком, выбор модели' },
  },
  {
    en: 'Evaluation & observability', ru: 'Evaluation и observability',
    tools: 'Langfuse, LangSmith, OpenTelemetry',
    detail: { en: 'LLM evaluation, regression testing', ru: 'Оценка LLM, регрессионное тестирование' },
  },
  {
    en: 'Models & inference', ru: 'Модели и инференс',
    tools: 'PyTorch, Hugging Face Transformers, Sentence Transformers, PEFT, vLLM, Text Generation Inference',
  },
  {
    en: 'Backend & data', ru: 'Backend и данные',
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
      'Built an agentic pipeline to migrate and optimize Paperclip and n8n prototypes. Used it to deploy <strong>several agent services to production</strong>.',
      'Built a tool for product managers to write test scenarios and inspect agent responses and tool calls. Release checks went from <strong>1–2 days to under 2 hours</strong>.',
    ],
    ru: [
      'Создал ИИ-ассистента для аналитики. Он сопоставляет рыночные данные с внешними событиями, позволяет сравнивать рынки и проверять источники.',
      'Собрал agentic pipeline для переноса и оптимизации прототипов из Paperclip и n8n. С его помощью вывел в прод <strong>несколько агентных сервисов</strong>.',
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
