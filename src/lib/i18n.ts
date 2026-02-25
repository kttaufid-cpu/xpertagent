export type Language = "en" | "ms" | "zh" | "ja" | "ar";

export const languages: Record<Language, { label: string; flag: string }> = {
  en: { label: "English", flag: "🇺🇸" },
  ms: { label: "Bahasa Melayu", flag: "🇲🇾" },
  zh: { label: "中文", flag: "🇨🇳" },
  ja: { label: "日本語", flag: "🇯🇵" },
  ar: { label: "العربية", flag: "🇸🇦" },
};

type TranslationKeys = {
  // Navbar
  nav_home: string;
  nav_features: string;
  nav_pricing: string;
  nav_about: string;
  nav_login: string;
  nav_register: string;
  nav_dashboard: string;
  nav_logout: string;

  // Hero
  hero_badge: string;
  hero_title_1: string;
  hero_title_2: string;
  hero_subtitle: string;
  hero_cta_start: string;
  hero_cta_demo: string;
  hero_trusted: string;

  // Features
  features_tag: string;
  features_title: string;
  features_subtitle: string;
  feat_autonomy_title: string;
  feat_autonomy_desc: string;
  feat_safety_title: string;
  feat_safety_desc: string;
  feat_extend_title: string;
  feat_extend_desc: string;
  feat_collab_title: string;
  feat_collab_desc: string;
  feat_tools_title: string;
  feat_tools_desc: string;
  feat_monitor_title: string;
  feat_monitor_desc: string;

  // How it works
  how_tag: string;
  how_title: string;
  how_step1_title: string;
  how_step1_desc: string;
  how_step2_title: string;
  how_step2_desc: string;
  how_step3_title: string;
  how_step3_desc: string;
  how_step4_title: string;
  how_step4_desc: string;

  // Stats
  stats_agents: string;
  stats_tasks: string;
  stats_uptime: string;
  stats_users: string;

  // Pricing
  pricing_tag: string;
  pricing_title: string;
  pricing_subtitle: string;
  pricing_monthly: string;
  pricing_annual: string;
  pricing_save: string;
  pricing_free_name: string;
  pricing_free_desc: string;
  pricing_free_price: string;
  pricing_silver_name: string;
  pricing_silver_desc: string;
  pricing_gold_name: string;
  pricing_gold_desc: string;
  pricing_popular: string;
  pricing_cta_free: string;
  pricing_cta_silver: string;
  pricing_cta_gold: string;
  pricing_per_month: string;
  pricing_feature_agents: string;
  pricing_feature_tasks: string;
  pricing_feature_tools: string;
  pricing_feature_logs: string;
  pricing_feature_support: string;
  pricing_feature_docker: string;
  pricing_feature_api: string;
  pricing_feature_priority: string;
  pricing_feature_custom: string;
  pricing_feature_unlimited: string;

  // Testimonials
  testimonials_tag: string;
  testimonials_title: string;

  // CTA
  cta_title: string;
  cta_subtitle: string;
  cta_button: string;

  // Footer
  footer_desc: string;
  footer_product: string;
  footer_company: string;
  footer_legal: string;
  footer_features: string;
  footer_pricing: string;
  footer_docs: string;
  footer_api: string;
  footer_about: string;
  footer_blog: string;
  footer_careers: string;
  footer_contact: string;
  footer_privacy: string;
  footer_terms: string;
  footer_cookies: string;
  footer_rights: string;

  // Auth
  auth_login_title: string;
  auth_login_subtitle: string;
  auth_register_title: string;
  auth_register_subtitle: string;
  auth_email: string;
  auth_password: string;
  auth_confirm_password: string;
  auth_name: string;
  auth_login_btn: string;
  auth_register_btn: string;
  auth_no_account: string;
  auth_has_account: string;
  auth_forgot: string;
  auth_or: string;
  auth_google: string;
  auth_github: string;

  // Dashboard
  dash_welcome: string;
  dash_plan: string;
  dash_upgrade: string;
};

const en: TranslationKeys = {
  nav_home: "Home",
  nav_features: "Features",
  nav_pricing: "Pricing",
  nav_about: "About",
  nav_login: "Login",
  nav_register: "Get Started",
  nav_dashboard: "Dashboard",
  nav_logout: "Logout",

  hero_badge: "Next-Gen AI Automation",
  hero_title_1: "Automate Everything",
  hero_title_2: "With Intelligent Agents",
  hero_subtitle: "XpertAgent is a full automation AI platform with Dispatcher, Planner, and Actor agents that collaborate to solve complex tasks autonomously.",
  hero_cta_start: "Start Free",
  hero_cta_demo: "Watch Demo",
  hero_trusted: "Trusted by innovative teams worldwide",

  features_tag: "CAPABILITIES",
  features_title: "Everything you need to automate",
  features_subtitle: "A unified platform replacing disconnected tools with a single engine for speed, precision, and scale.",
  feat_autonomy_title: "Full Autonomy",
  feat_autonomy_desc: "Agents collaborate to solve tasks end-to-end without human intervention. Just describe what you need.",
  feat_safety_title: "Docker Sandbox",
  feat_safety_desc: "All code execution runs inside isolated Docker containers with memory and CPU limits for maximum safety.",
  feat_extend_title: "Extensible Plugins",
  feat_extend_desc: "Add custom tools, agents, and integrations through a simple plugin system. Limitless possibilities.",
  feat_collab_title: "Human Collaboration",
  feat_collab_desc: "Agents can request human approval for critical actions, maintaining control where it matters.",
  feat_tools_title: "8+ Built-in Tools",
  feat_tools_desc: "Web search, code execution, file management, terminal, data analysis, email, and more out of the box.",
  feat_monitor_title: "Real-time Monitoring",
  feat_monitor_desc: "Watch agents work in real-time with live action logs, task progress, and performance metrics.",

  how_tag: "HOW IT WORKS",
  how_title: "From task to completion in seconds",
  how_step1_title: "Describe Your Task",
  how_step1_desc: "Tell XpertAgent what you need in plain language. No coding required.",
  how_step2_title: "Dispatcher Routes",
  how_step2_desc: "The Dispatcher analyzes your request and routes it to the right agents.",
  how_step3_title: "Planner Decomposes",
  how_step3_desc: "The Planner breaks your task into subtasks with milestones and timelines.",
  how_step4_title: "Actor Executes",
  how_step4_desc: "The Actor uses tools to execute each subtask, delivering results back to you.",

  stats_agents: "AI Agents",
  stats_tasks: "Tasks Completed",
  stats_uptime: "Uptime",
  stats_users: "Active Users",

  pricing_tag: "PRICING",
  pricing_title: "Simple, transparent pricing",
  pricing_subtitle: "Start free. Upgrade when you need more power.",
  pricing_monthly: "Monthly",
  pricing_annual: "Annual",
  pricing_save: "Save 20%",
  pricing_free_name: "Free",
  pricing_free_desc: "Perfect for trying out XpertAgent",
  pricing_free_price: "$0",
  pricing_silver_name: "Silver",
  pricing_silver_desc: "For professionals who need more power",
  pricing_gold_name: "Gold",
  pricing_gold_desc: "Unlimited access for teams and enterprises",
  pricing_popular: "Most Popular",
  pricing_cta_free: "Get Started Free",
  pricing_cta_silver: "Upgrade to Silver",
  pricing_cta_gold: "Upgrade to Gold",
  pricing_per_month: "/month",
  pricing_feature_agents: "agents",
  pricing_feature_tasks: "tasks/month",
  pricing_feature_tools: "tools",
  pricing_feature_logs: "Action log history",
  pricing_feature_support: "Community support",
  pricing_feature_docker: "Docker sandbox",
  pricing_feature_api: "API access",
  pricing_feature_priority: "Priority support",
  pricing_feature_custom: "Custom agents",
  pricing_feature_unlimited: "Unlimited",

  testimonials_tag: "TESTIMONIALS",
  testimonials_title: "Loved by developers worldwide",

  cta_title: "Ready to automate with AI?",
  cta_subtitle: "Join thousands of teams using XpertAgent to eliminate repetitive work and scale operations.",
  cta_button: "Start Free Today",

  footer_desc: "Full automation AI agent platform with Dispatcher, Planner, and Actor architecture.",
  footer_product: "Product",
  footer_company: "Company",
  footer_legal: "Legal",
  footer_features: "Features",
  footer_pricing: "Pricing",
  footer_docs: "Documentation",
  footer_api: "API Reference",
  footer_about: "About Us",
  footer_blog: "Blog",
  footer_careers: "Careers",
  footer_contact: "Contact",
  footer_privacy: "Privacy Policy",
  footer_terms: "Terms of Service",
  footer_cookies: "Cookie Policy",
  footer_rights: "All rights reserved.",

  auth_login_title: "Welcome back",
  auth_login_subtitle: "Sign in to your XpertAgent account",
  auth_register_title: "Create your account",
  auth_register_subtitle: "Start automating with AI agents today",
  auth_email: "Email address",
  auth_password: "Password",
  auth_confirm_password: "Confirm password",
  auth_name: "Full name",
  auth_login_btn: "Sign In",
  auth_register_btn: "Create Account",
  auth_no_account: "Don't have an account?",
  auth_has_account: "Already have an account?",
  auth_forgot: "Forgot password?",
  auth_or: "or continue with",
  auth_google: "Google",
  auth_github: "GitHub",

  dash_welcome: "Welcome back",
  dash_plan: "Current plan",
  dash_upgrade: "Upgrade Plan",
};

const ms: TranslationKeys = {
  nav_home: "Utama",
  nav_features: "Ciri-ciri",
  nav_pricing: "Harga",
  nav_about: "Tentang",
  nav_login: "Log Masuk",
  nav_register: "Mula Sekarang",
  nav_dashboard: "Papan Pemuka",
  nav_logout: "Log Keluar",

  hero_badge: "Automasi AI Generasi Baharu",
  hero_title_1: "Automatikkan Semua",
  hero_title_2: "Dengan Ejen Pintar",
  hero_subtitle: "XpertAgent ialah platform automasi AI penuh dengan ejen Penghantar, Perancang, dan Pelaku yang bekerjasama menyelesaikan tugas kompleks secara autonomi.",
  hero_cta_start: "Mula Percuma",
  hero_cta_demo: "Tonton Demo",
  hero_trusted: "Dipercayai oleh pasukan inovatif di seluruh dunia",

  features_tag: "KEUPAYAAN",
  features_title: "Semua yang anda perlukan untuk automasi",
  features_subtitle: "Platform bersepadu menggantikan alat terpisah dengan enjin tunggal untuk kelajuan, ketepatan, dan skala.",
  feat_autonomy_title: "Autonomi Penuh",
  feat_autonomy_desc: "Ejen bekerjasama menyelesaikan tugas dari awal hingga akhir tanpa campur tangan manusia.",
  feat_safety_title: "Kotak Pasir Docker",
  feat_safety_desc: "Semua pelaksanaan kod berjalan dalam bekas Docker terpencil dengan had memori dan CPU.",
  feat_extend_title: "Plugin Boleh Dilanjutkan",
  feat_extend_desc: "Tambah alat, ejen, dan integrasi tersuai melalui sistem plugin yang mudah.",
  feat_collab_title: "Kerjasama Manusia",
  feat_collab_desc: "Ejen boleh meminta kelulusan manusia untuk tindakan kritikal.",
  feat_tools_title: "8+ Alat Terbina",
  feat_tools_desc: "Carian web, pelaksanaan kod, pengurusan fail, terminal, analisis data, dan banyak lagi.",
  feat_monitor_title: "Pemantauan Masa Nyata",
  feat_monitor_desc: "Pantau ejen bekerja secara langsung dengan log tindakan dan metrik prestasi.",

  how_tag: "CARA BERFUNGSI",
  how_title: "Dari tugas ke penyelesaian dalam beberapa saat",
  how_step1_title: "Terangkan Tugas Anda",
  how_step1_desc: "Beritahu XpertAgent apa yang anda perlukan dalam bahasa biasa.",
  how_step2_title: "Penghantar Menghalakan",
  how_step2_desc: "Penghantar menganalisis permintaan anda dan menghalakan ke ejen yang sesuai.",
  how_step3_title: "Perancang Memecahkan",
  how_step3_desc: "Perancang memecahkan tugas anda kepada subtugas dengan pencapaian.",
  how_step4_title: "Pelaku Melaksanakan",
  how_step4_desc: "Pelaku menggunakan alat untuk melaksanakan setiap subtugas.",

  stats_agents: "Ejen AI",
  stats_tasks: "Tugas Selesai",
  stats_uptime: "Masa Aktif",
  stats_users: "Pengguna Aktif",

  pricing_tag: "HARGA",
  pricing_title: "Harga mudah dan telus",
  pricing_subtitle: "Mula percuma. Naik taraf apabila perlu.",
  pricing_monthly: "Bulanan",
  pricing_annual: "Tahunan",
  pricing_save: "Jimat 20%",
  pricing_free_name: "Percuma",
  pricing_free_desc: "Sesuai untuk mencuba XpertAgent",
  pricing_free_price: "$0",
  pricing_silver_name: "Silver",
  pricing_silver_desc: "Untuk profesional yang memerlukan lebih kuasa",
  pricing_gold_name: "Gold",
  pricing_gold_desc: "Akses tanpa had untuk pasukan dan perusahaan",
  pricing_popular: "Paling Popular",
  pricing_cta_free: "Mula Percuma",
  pricing_cta_silver: "Naik Taraf ke Silver",
  pricing_cta_gold: "Naik Taraf ke Gold",
  pricing_per_month: "/bulan",
  pricing_feature_agents: "ejen",
  pricing_feature_tasks: "tugas/bulan",
  pricing_feature_tools: "alat",
  pricing_feature_logs: "Sejarah log tindakan",
  pricing_feature_support: "Sokongan komuniti",
  pricing_feature_docker: "Kotak pasir Docker",
  pricing_feature_api: "Akses API",
  pricing_feature_priority: "Sokongan keutamaan",
  pricing_feature_custom: "Ejen tersuai",
  pricing_feature_unlimited: "Tanpa had",

  testimonials_tag: "TESTIMONI",
  testimonials_title: "Disukai pembangun di seluruh dunia",

  cta_title: "Bersedia untuk automasi dengan AI?",
  cta_subtitle: "Sertai ribuan pasukan yang menggunakan XpertAgent untuk menghapuskan kerja berulang.",
  cta_button: "Mula Percuma Hari Ini",

  footer_desc: "Platform ejen automasi AI penuh dengan seni bina Penghantar, Perancang, dan Pelaku.",
  footer_product: "Produk",
  footer_company: "Syarikat",
  footer_legal: "Undang-undang",
  footer_features: "Ciri-ciri",
  footer_pricing: "Harga",
  footer_docs: "Dokumentasi",
  footer_api: "Rujukan API",
  footer_about: "Tentang Kami",
  footer_blog: "Blog",
  footer_careers: "Kerjaya",
  footer_contact: "Hubungi",
  footer_privacy: "Dasar Privasi",
  footer_terms: "Syarat Perkhidmatan",
  footer_cookies: "Dasar Kuki",
  footer_rights: "Hak cipta terpelihara.",

  auth_login_title: "Selamat kembali",
  auth_login_subtitle: "Log masuk ke akaun XpertAgent anda",
  auth_register_title: "Cipta akaun anda",
  auth_register_subtitle: "Mula automatik dengan ejen AI hari ini",
  auth_email: "Alamat e-mel",
  auth_password: "Kata laluan",
  auth_confirm_password: "Sahkan kata laluan",
  auth_name: "Nama penuh",
  auth_login_btn: "Log Masuk",
  auth_register_btn: "Cipta Akaun",
  auth_no_account: "Tiada akaun?",
  auth_has_account: "Sudah ada akaun?",
  auth_forgot: "Lupa kata laluan?",
  auth_or: "atau teruskan dengan",
  auth_google: "Google",
  auth_github: "GitHub",

  dash_welcome: "Selamat kembali",
  dash_plan: "Pelan semasa",
  dash_upgrade: "Naik Taraf Pelan",
};

const zh: TranslationKeys = {
  nav_home: "首页",
  nav_features: "功能",
  nav_pricing: "价格",
  nav_about: "关于",
  nav_login: "登录",
  nav_register: "开始使用",
  nav_dashboard: "控制台",
  nav_logout: "登出",

  hero_badge: "新一代AI自动化",
  hero_title_1: "自动化一切",
  hero_title_2: "智能代理驱动",
  hero_subtitle: "XpertAgent是一个完整的AI自动化平台，配备调度器、规划器和执行器代理，协作自主解决复杂任务。",
  hero_cta_start: "免费开始",
  hero_cta_demo: "观看演示",
  hero_trusted: "全球创新团队的信赖之选",

  features_tag: "核心能力",
  features_title: "自动化所需的一切",
  features_subtitle: "统一平台，以单一引擎替代分散工具，实现速度、精确和规模。",
  feat_autonomy_title: "完全自主",
  feat_autonomy_desc: "代理协作端到端解决任务，无需人工干预。",
  feat_safety_title: "Docker沙箱",
  feat_safety_desc: "所有代码执行在隔离的Docker容器中运行，有内存和CPU限制。",
  feat_extend_title: "可扩展插件",
  feat_extend_desc: "通过简单的插件系统添加自定义工具、代理和集成。",
  feat_collab_title: "人机协作",
  feat_collab_desc: "代理可以请求人类批准关键操作。",
  feat_tools_title: "8+内置工具",
  feat_tools_desc: "网络搜索、代码执行、文件管理、终端、数据分析等。",
  feat_monitor_title: "实时监控",
  feat_monitor_desc: "实时观看代理工作，查看操作日志和性能指标。",

  how_tag: "工作原理",
  how_title: "从任务到完成只需几秒",
  how_step1_title: "描述您的任务",
  how_step1_desc: "用自然语言告诉XpertAgent您需要什么。",
  how_step2_title: "调度器路由",
  how_step2_desc: "调度器分析您的请求并路由到合适的代理。",
  how_step3_title: "规划器分解",
  how_step3_desc: "规划器将任务分解为带里程碑的子任务。",
  how_step4_title: "执行器执行",
  how_step4_desc: "执行器使用工具执行每个子任务。",

  stats_agents: "AI代理",
  stats_tasks: "已完成任务",
  stats_uptime: "运行时间",
  stats_users: "活跃用户",

  pricing_tag: "价格方案",
  pricing_title: "简单透明的定价",
  pricing_subtitle: "免费开始。需要更多功能时升级。",
  pricing_monthly: "月付",
  pricing_annual: "年付",
  pricing_save: "节省20%",
  pricing_free_name: "免费版",
  pricing_free_desc: "适合试用XpertAgent",
  pricing_free_price: "$0",
  pricing_silver_name: "银牌版",
  pricing_silver_desc: "为需要更多功能的专业人士",
  pricing_gold_name: "金牌版",
  pricing_gold_desc: "团队和企业的无限访问",
  pricing_popular: "最受欢迎",
  pricing_cta_free: "免费开始",
  pricing_cta_silver: "升级至银牌版",
  pricing_cta_gold: "升级至金牌版",
  pricing_per_month: "/月",
  pricing_feature_agents: "个代理",
  pricing_feature_tasks: "个任务/月",
  pricing_feature_tools: "个工具",
  pricing_feature_logs: "操作日志历史",
  pricing_feature_support: "社区支持",
  pricing_feature_docker: "Docker沙箱",
  pricing_feature_api: "API访问",
  pricing_feature_priority: "优先支持",
  pricing_feature_custom: "自定义代理",
  pricing_feature_unlimited: "无限制",

  testimonials_tag: "用户评价",
  testimonials_title: "全球开发者的喜爱",

  cta_title: "准备好用AI自动化了吗？",
  cta_subtitle: "加入数千个使用XpertAgent消除重复工作的团队。",
  cta_button: "今天免费开始",

  footer_desc: "完整的AI代理自动化平台。",
  footer_product: "产品",
  footer_company: "公司",
  footer_legal: "法律",
  footer_features: "功能",
  footer_pricing: "价格",
  footer_docs: "文档",
  footer_api: "API参考",
  footer_about: "关于我们",
  footer_blog: "博客",
  footer_careers: "招聘",
  footer_contact: "联系",
  footer_privacy: "隐私政策",
  footer_terms: "服务条款",
  footer_cookies: "Cookie政策",
  footer_rights: "保留所有权利。",

  auth_login_title: "欢迎回来",
  auth_login_subtitle: "登录您的XpertAgent账户",
  auth_register_title: "创建账户",
  auth_register_subtitle: "今天开始使用AI代理自动化",
  auth_email: "电子邮件",
  auth_password: "密码",
  auth_confirm_password: "确认密码",
  auth_name: "全名",
  auth_login_btn: "登录",
  auth_register_btn: "创建账户",
  auth_no_account: "没有账户？",
  auth_has_account: "已有账户？",
  auth_forgot: "忘记密码？",
  auth_or: "或继续使用",
  auth_google: "Google",
  auth_github: "GitHub",

  dash_welcome: "欢迎回来",
  dash_plan: "当前计划",
  dash_upgrade: "升级计划",
};

const ja: TranslationKeys = {
  nav_home: "ホーム",
  nav_features: "機能",
  nav_pricing: "料金",
  nav_about: "概要",
  nav_login: "ログイン",
  nav_register: "始める",
  nav_dashboard: "ダッシュボード",
  nav_logout: "ログアウト",

  hero_badge: "次世代AI自動化",
  hero_title_1: "すべてを自動化",
  hero_title_2: "インテリジェントエージェントで",
  hero_subtitle: "XpertAgentは、ディスパッチャー、プランナー、アクターエージェントが協力して複雑なタスクを自律的に解決するAI自動化プラットフォームです。",
  hero_cta_start: "無料で始める",
  hero_cta_demo: "デモを見る",
  hero_trusted: "世界中の革新的なチームに信頼されています",

  features_tag: "機能",
  features_title: "自動化に必要なすべて",
  features_subtitle: "分散したツールを単一のエンジンに置き換える統合プラットフォーム。",
  feat_autonomy_title: "完全自律",
  feat_autonomy_desc: "エージェントが協力してタスクをエンドツーエンドで解決します。",
  feat_safety_title: "Dockerサンドボックス",
  feat_safety_desc: "すべてのコード実行は隔離されたDockerコンテナ内で行われます。",
  feat_extend_title: "拡張プラグイン",
  feat_extend_desc: "シンプルなプラグインシステムでカスタムツールを追加。",
  feat_collab_title: "人間との協力",
  feat_collab_desc: "エージェントは重要なアクションに対して人間の承認を求めます。",
  feat_tools_title: "8+組み込みツール",
  feat_tools_desc: "Web検索、コード実行、ファイル管理、ターミナルなど。",
  feat_monitor_title: "リアルタイム監視",
  feat_monitor_desc: "エージェントの作業をリアルタイムで監視。",

  how_tag: "仕組み",
  how_title: "タスクから完了まで数秒",
  how_step1_title: "タスクを説明",
  how_step1_desc: "自然言語でXpertAgentに必要なことを伝えてください。",
  how_step2_title: "ディスパッチャーがルーティング",
  how_step2_desc: "ディスパッチャーがリクエストを分析し適切なエージェントに割り当てます。",
  how_step3_title: "プランナーが分解",
  how_step3_desc: "プランナーがタスクをマイルストーン付きのサブタスクに分解します。",
  how_step4_title: "アクターが実行",
  how_step4_desc: "アクターがツールを使用して各サブタスクを実行します。",

  stats_agents: "AIエージェント",
  stats_tasks: "完了タスク",
  stats_uptime: "稼働時間",
  stats_users: "アクティブユーザー",

  pricing_tag: "料金プラン",
  pricing_title: "シンプルで透明な料金",
  pricing_subtitle: "無料で始めましょう。必要に応じてアップグレード。",
  pricing_monthly: "月額",
  pricing_annual: "年額",
  pricing_save: "20%割引",
  pricing_free_name: "無料",
  pricing_free_desc: "XpertAgentを試すのに最適",
  pricing_free_price: "$0",
  pricing_silver_name: "シルバー",
  pricing_silver_desc: "より多くの機能が必要なプロ向け",
  pricing_gold_name: "ゴールド",
  pricing_gold_desc: "チームと企業のための無制限アクセス",
  pricing_popular: "最も人気",
  pricing_cta_free: "無料で始める",
  pricing_cta_silver: "シルバーにアップグレード",
  pricing_cta_gold: "ゴールドにアップグレード",
  pricing_per_month: "/月",
  pricing_feature_agents: "エージェント",
  pricing_feature_tasks: "タスク/月",
  pricing_feature_tools: "ツール",
  pricing_feature_logs: "アクションログ履歴",
  pricing_feature_support: "コミュニティサポート",
  pricing_feature_docker: "Dockerサンドボックス",
  pricing_feature_api: "APIアクセス",
  pricing_feature_priority: "優先サポート",
  pricing_feature_custom: "カスタムエージェント",
  pricing_feature_unlimited: "無制限",

  testimonials_tag: "ユーザーの声",
  testimonials_title: "世界中の開発者に愛されています",

  cta_title: "AIで自動化する準備はできましたか？",
  cta_subtitle: "XpertAgentを使用して反復作業を排除する数千のチームに参加しましょう。",
  cta_button: "今日から無料で始める",

  footer_desc: "完全なAIエージェント自動化プラットフォーム。",
  footer_product: "製品",
  footer_company: "会社",
  footer_legal: "法的",
  footer_features: "機能",
  footer_pricing: "料金",
  footer_docs: "ドキュメント",
  footer_api: "APIリファレンス",
  footer_about: "会社概要",
  footer_blog: "ブログ",
  footer_careers: "採用",
  footer_contact: "お問い合わせ",
  footer_privacy: "プライバシーポリシー",
  footer_terms: "利用規約",
  footer_cookies: "Cookieポリシー",
  footer_rights: "全著作権所有。",

  auth_login_title: "おかえりなさい",
  auth_login_subtitle: "XpertAgentアカウントにログイン",
  auth_register_title: "アカウントを作成",
  auth_register_subtitle: "今日からAIエージェントで自動化を始めましょう",
  auth_email: "メールアドレス",
  auth_password: "パスワード",
  auth_confirm_password: "パスワード確認",
  auth_name: "氏名",
  auth_login_btn: "ログイン",
  auth_register_btn: "アカウント作成",
  auth_no_account: "アカウントをお持ちでない？",
  auth_has_account: "すでにアカウントをお持ち？",
  auth_forgot: "パスワードを忘れた？",
  auth_or: "または次で続ける",
  auth_google: "Google",
  auth_github: "GitHub",

  dash_welcome: "おかえりなさい",
  dash_plan: "現在のプラン",
  dash_upgrade: "プランをアップグレード",
};

const ar: TranslationKeys = {
  nav_home: "الرئيسية",
  nav_features: "المميزات",
  nav_pricing: "الأسعار",
  nav_about: "حول",
  nav_login: "تسجيل الدخول",
  nav_register: "ابدأ الآن",
  nav_dashboard: "لوحة التحكم",
  nav_logout: "تسجيل الخروج",

  hero_badge: "أتمتة الذكاء الاصطناعي الجيل القادم",
  hero_title_1: "أتمتة كل شيء",
  hero_title_2: "بوكلاء أذكياء",
  hero_subtitle: "XpertAgent هي منصة أتمتة ذكاء اصطناعي كاملة مع وكلاء المرسل والمخطط والمنفذ.",
  hero_cta_start: "ابدأ مجاناً",
  hero_cta_demo: "شاهد العرض",
  hero_trusted: "موثوق به من فرق مبتكرة حول العالم",

  features_tag: "القدرات",
  features_title: "كل ما تحتاجه للأتمتة",
  features_subtitle: "منصة موحدة تستبدل الأدوات المنفصلة بمحرك واحد.",
  feat_autonomy_title: "استقلالية كاملة",
  feat_autonomy_desc: "يتعاون الوكلاء لحل المهام من البداية إلى النهاية.",
  feat_safety_title: "صندوق حماية Docker",
  feat_safety_desc: "جميع عمليات تنفيذ الكود تعمل داخل حاويات Docker معزولة.",
  feat_extend_title: "إضافات قابلة للتوسيع",
  feat_extend_desc: "أضف أدوات ووكلاء مخصصين من خلال نظام إضافات بسيط.",
  feat_collab_title: "تعاون بشري",
  feat_collab_desc: "يمكن للوكلاء طلب موافقة بشرية للإجراءات الحرجة.",
  feat_tools_title: "8+ أدوات مدمجة",
  feat_tools_desc: "بحث الويب، تنفيذ الكود، إدارة الملفات، والمزيد.",
  feat_monitor_title: "مراقبة فورية",
  feat_monitor_desc: "راقب عمل الوكلاء في الوقت الفعلي.",

  how_tag: "كيف يعمل",
  how_title: "من المهمة إلى الإنجاز في ثوانٍ",
  how_step1_title: "صف مهمتك",
  how_step1_desc: "أخبر XpertAgent بما تحتاجه بلغة طبيعية.",
  how_step2_title: "المرسل يوجه",
  how_step2_desc: "يحلل المرسل طلبك ويوجهه للوكلاء المناسبين.",
  how_step3_title: "المخطط يقسم",
  how_step3_desc: "يقسم المخطط مهمتك إلى مهام فرعية.",
  how_step4_title: "المنفذ ينجز",
  how_step4_desc: "يستخدم المنفذ الأدوات لتنفيذ كل مهمة فرعية.",

  stats_agents: "وكلاء الذكاء الاصطناعي",
  stats_tasks: "المهام المنجزة",
  stats_uptime: "وقت التشغيل",
  stats_users: "المستخدمون النشطون",

  pricing_tag: "الأسعار",
  pricing_title: "أسعار بسيطة وشفافة",
  pricing_subtitle: "ابدأ مجاناً. ترقية عند الحاجة.",
  pricing_monthly: "شهري",
  pricing_annual: "سنوي",
  pricing_save: "وفر 20%",
  pricing_free_name: "مجاني",
  pricing_free_desc: "مثالي لتجربة XpertAgent",
  pricing_free_price: "$0",
  pricing_silver_name: "فضي",
  pricing_silver_desc: "للمحترفين الذين يحتاجون المزيد",
  pricing_gold_name: "ذهبي",
  pricing_gold_desc: "وصول غير محدود للفرق والمؤسسات",
  pricing_popular: "الأكثر شعبية",
  pricing_cta_free: "ابدأ مجاناً",
  pricing_cta_silver: "ترقية إلى الفضي",
  pricing_cta_gold: "ترقية إلى الذهبي",
  pricing_per_month: "/شهر",
  pricing_feature_agents: "وكلاء",
  pricing_feature_tasks: "مهام/شهر",
  pricing_feature_tools: "أدوات",
  pricing_feature_logs: "سجل الإجراءات",
  pricing_feature_support: "دعم المجتمع",
  pricing_feature_docker: "صندوق حماية Docker",
  pricing_feature_api: "وصول API",
  pricing_feature_priority: "دعم أولوية",
  pricing_feature_custom: "وكلاء مخصصون",
  pricing_feature_unlimited: "غير محدود",

  testimonials_tag: "آراء المستخدمين",
  testimonials_title: "محبوب من المطورين حول العالم",

  cta_title: "هل أنت مستعد للأتمتة بالذكاء الاصطناعي؟",
  cta_subtitle: "انضم إلى آلاف الفرق التي تستخدم XpertAgent.",
  cta_button: "ابدأ مجاناً اليوم",

  footer_desc: "منصة أتمتة وكلاء الذكاء الاصطناعي الكاملة.",
  footer_product: "المنتج",
  footer_company: "الشركة",
  footer_legal: "قانوني",
  footer_features: "المميزات",
  footer_pricing: "الأسعار",
  footer_docs: "التوثيق",
  footer_api: "مرجع API",
  footer_about: "من نحن",
  footer_blog: "المدونة",
  footer_careers: "وظائف",
  footer_contact: "اتصل بنا",
  footer_privacy: "سياسة الخصوصية",
  footer_terms: "شروط الخدمة",
  footer_cookies: "سياسة الكوكيز",
  footer_rights: "جميع الحقوق محفوظة.",

  auth_login_title: "مرحباً بعودتك",
  auth_login_subtitle: "سجل الدخول إلى حسابك",
  auth_register_title: "أنشئ حسابك",
  auth_register_subtitle: "ابدأ الأتمتة مع وكلاء الذكاء الاصطناعي",
  auth_email: "البريد الإلكتروني",
  auth_password: "كلمة المرور",
  auth_confirm_password: "تأكيد كلمة المرور",
  auth_name: "الاسم الكامل",
  auth_login_btn: "تسجيل الدخول",
  auth_register_btn: "إنشاء حساب",
  auth_no_account: "ليس لديك حساب؟",
  auth_has_account: "لديك حساب بالفعل؟",
  auth_forgot: "نسيت كلمة المرور؟",
  auth_or: "أو تابع باستخدام",
  auth_google: "Google",
  auth_github: "GitHub",

  dash_welcome: "مرحباً بعودتك",
  dash_plan: "الخطة الحالية",
  dash_upgrade: "ترقية الخطة",
};

export const translations: Record<Language, TranslationKeys> = { en, ms, zh, ja, ar };

export function t(key: keyof TranslationKeys, lang: Language): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
