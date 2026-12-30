export const profile = {
  en: {
    name: 'Nikita Baranov',
    headline: 'AI Engineer — full-stack + LLM agents, end to end',
    intro: 'I build search engines, RAG systems, document processing tools and conversational AI from scratch.',
    delivery: 'I help teams identify which workflows are worth automating with LLMs and take projects from proof of concept through deployment and maintenance.',
    download: 'Download CV',
    language: 'Language',
    timezone: 'Central European Time',
    contact: 'Contact',
    summaryTitle: 'Summary',
    background: '<strong>Senior/Staff AI Engineer</strong> with 9 years of experience building products',
    summary: 'I own the full stack — backend, LLM/ML, evaluation pipelines and observability.',
    focus: 'My current focus is <strong>production-grade LLM agent systems</strong>, evaluation, reliability and agent security.',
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
    focus: 'Основной фокус — <strong>production-системы на базе LLM-агентов</strong>, оценка их качества, reliability и agent security.',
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
      '<strong>Agentic engineering.</strong> Built an agentic pipeline that takes Paperclip and n8n prototypes to production autonomously, handling database integration, access controls, evals, tracing and monitoring. A team of three engineers previously shipped 1–2 services a month. Now <strong>each nontechnical team member ships 3–4 services a month independently</strong>.',
      '<strong>Agent security.</strong> Implemented guardrails for autonomous LLM agents, including prompt injection defenses, granular permissions for MCP tools and databases, tool call validation and runtime isolation. Added security evals to check policy compliance before deployment.',
      '<strong>LLM evaluation &amp; maintenance.</strong> Built a self-service platform for writing test scenarios and inspecting agent responses, tool calls and traces. Mandatory eval gates block releases when prompt changes introduce regressions. <strong>Analysts took over all agent maintenance</strong>, and release validation time fell <strong>from 1–2 days to under 2 hours</strong>.',
      '<strong>AI analytics.</strong> Designed and launched a market analytics assistant that connects proprietary data with external events. Customers can investigate market movements, compare markets and verify the model’s conclusions against original sources directly in the product.',
    ],
    ru: [
      '<strong>Agentic engineering.</strong> Разработал agentic pipeline, который автономно доводит прототипы из Paperclip и n8n до production, включая интеграцию с БД, настройку доступов, evals, трейсинг и мониторинг. Раньше команда из трёх инженеров выпускала 1–2 сервиса в месяц. Теперь <strong>каждый нетехнический специалист самостоятельно выпускает 3–4 сервиса в месяц</strong>.',
      '<strong>Agent security.</strong> Реализовал security guardrails для автономных LLM-агентов, включая защиту от prompt injection, разграничение доступа к MCP-инструментам и БД, валидацию tool calls и изоляцию среды исполнения. Внедрил security evals для проверки соблюдения политик безопасности перед выпуском агентов в production.',
      '<strong>LLM evaluation &amp; maintenance.</strong> Разработал self-service платформу для оценки качества LLM-агентов с возможностью создавать тестовые сценарии, анализировать ответы, tool calls и трейсы. Внедрил обязательные eval-gates для каждого изменения промптов, блокирующие релиз при обнаружении регрессий. Это позволило <strong>полностью передать сопровождение агентов аналитикам</strong> и сократить время валидации релизов <strong>с 1–2 дней до менее чем двух часов</strong>.',
      '<strong>AI analytics.</strong> Спроектировал и запустил AI-ассистента для рыночной аналитики, объединив внутренние данные платформы с информацией о внешних событиях. Пользователи получили возможность исследовать причины рыночных изменений, сравнивать рынки и проверять выводы модели по первоисточникам прямо внутри продукта.',
    ],
    stack: 'Python, LangGraph, FastAPI, MCP, Langfuse, ClickHouse',
  },
  {
    company: 'Colibrix One', url: 'https://colibrix.one/', role: 'Senior AI Engineer', start: '2023-10', end: '2025-03',
    en: [
      '<strong>Agentic software development.</strong> Built an agent that turns payment provider API documentation into clients, field mappings, validators, error handlers and tests for engineers to review. Cut integration time per provider <strong>from about two weeks to 3–4 days</strong>.',
      '<strong>LLM inference &amp; fine-tuning.</strong> Deployed a self-hosted claims assistant using Llama 3 70B, fine-tuned Llama 3 8B models and vLLM. Automated internal document search and response drafting while keeping sensitive payment data in-house.',
      '<strong>RAG &amp; knowledge management.</strong> Built a RAG assistant that answers engineers’ questions with citations from provider documentation and generates structured specifications for the integration agent.',
    ],
    ru: [
      '<strong>Agentic software development.</strong> Разработал агентную систему, которая на основе API-документации платёжных провайдеров генерирует клиенты, маппинги полей, валидаторы, обработчики ошибок и тесты. Инженерам остаётся провести code review готовой реализации. Сократил время интеграции нового провайдера <strong>примерно с двух недель до 3–4 дней</strong>.',
      '<strong>LLM inference &amp; fine-tuning.</strong> Развернул в собственной инфраструктуре AI-ассистента для обработки платёжных претензий на базе Llama 3 70B, дообученных моделей Llama 3 8B и vLLM. Автоматизировал поиск по внутренней документации и подготовку ответов на претензии, сохранив чувствительные платёжные данные внутри компании.',
      '<strong>RAG &amp; knowledge management.</strong> Разработал RAG-ассистента для работы с технической документацией платёжных провайдеров. Система отвечает на вопросы со ссылками на первоисточники и формирует структурированные спецификации для последующей автоматической генерации интеграций.',
    ],
    stack: 'Python, LangGraph, LlamaIndex, vLLM, Hugging Face Transformers, PEFT',
  },
  {
    company: 'Hercules AI', url: 'https://www.hercules.ai/', role: 'Senior AI Engineer', start: '2022-02', end: '2023-10',
    en: [
      '<strong>Document intelligence.</strong> Built LLM and OCR pipelines to extract structured data from complex financial and legal documents, including compensation figures, investment fund structures and contract terms. Achieved <strong>92% extraction accuracy</strong> on internal ground-truth datasets.',
      '<strong>Grounded question answering.</strong> Built a document QA system that links each answer to specific pages and highlights the relevant passages so users can verify the model’s conclusions against the original document.',
      '<strong>Document memory.</strong> Implemented document memory to store and reuse extraction results across queries, eliminating repeated parsing and inference on previously processed data.',
    ],
    ru: [
      '<strong>Document intelligence.</strong> Разработал LLM/OCR-пайплайны для извлечения структурированных данных из сложных финансовых и юридических документов, включая сведения о выплатах, структуре инвестиционных фондов и условиях договоров. Достиг <strong>92% accuracy</strong> на внутренних размеченных датасетах.',
      '<strong>Grounded question answering.</strong> Разработал систему Document QA с привязкой ответов к конкретным страницам и автоматической подсветкой релевантных фрагментов оригинала. Пользователи получили возможность проверять выводы модели непосредственно в исходном документе.',
      '<strong>Document memory.</strong> Реализовал механизм сохранения и повторного использования результатов обработки документов. Это позволило исключить повторный парсинг и инференс при последующих запросах к уже обработанным данным.',
    ],
    stack: 'Python, LangChain, LlamaIndex, FastAPI, PyMuPDF, Qdrant',
  },
  {
    company: 'UnleashingAI', role: 'Senior AI Engineer', start: '2020-11', end: '2022-02',
    en: [
      '<strong>Multilingual legal AI.</strong> Developed a multilingual legal research assistant combining hybrid retrieval with domain-specific language model adaptation. It answers legal questions and cites the relevant legislation, regulations and court decisions.',
    ],
    ru: [
      '<strong>Multilingual legal AI.</strong> Разработал мультиязычного ассистента для юридических исследований, объединив hybrid retrieval и доменную адаптацию языковых моделей. Система отвечает на юридические вопросы с опорой на законодательство, нормативные акты и судебную практику, предоставляя ссылки на первоисточники.',
    ],
  },
  {
    company: 'Aitu-Dala', url: 'https://aitudala.kz/', role: 'ML / NLP Engineer', start: '2019-10', end: '2020-11',
    en: [
      '<strong>Content moderation.</strong> Built an NLP pipeline for comment moderation at AI News. It detects toxicity, spam and policy violations and routes high-risk comments to human moderators for review.',
    ],
    ru: [
      '<strong>Content moderation.</strong> Разработал NLP-пайплайн для автоматической модерации комментариев на новостной платформе AI News. Реализовал классификацию токсичности, спама и нарушений правил платформы с передачей потенциально опасных комментариев модераторам через human-in-the-loop workflow.',
    ],
  },
  {
    company: 'MTS AI', url: 'https://mts.ai/en/home/', role: 'NLP Engineer', start: '2017-08', end: '2019-10',
    en: [
      '<strong>Conversational AI.</strong> Developed NLP components for a medical chatbot that collected patients’ symptoms, recommended the appropriate specialist and prepared structured summaries for physicians before appointments.',
    ],
    ru: [
      '<strong>Conversational AI.</strong> Разрабатывал NLP-компоненты медицинского чат-бота для предварительного сбора симптомов, определения профильного специалиста и формирования структурированной сводки для врача перед приёмом.',
    ],
  },
]
