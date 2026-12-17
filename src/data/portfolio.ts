/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL CONTENT FILE
 *  Everything you see on the site lives here. Replace the text,
 *  links, projects and images below — no layout code needs to change.
 *
 *  Anything marked  PLACEHOLDER  is demo content.
 * ─────────────────────────────────────────────────────────────
 */

export type MockupKind = 'commerce' | 'dashboard' | 'mobile' | 'assistant';

/* ───────────── Identity & global ───────────── */
export const identity = {
  name: 'Fizra Yaser',
  initials: 'FY',
  title: 'UI/UX Designer & UX Researcher',
  positioning: 'AI-enhanced product designer',
  location: 'Remote · Open to worldwide projects',
  email: 'fizradev@gmail.com', // drives every mailto: link
  availability: {
    open: true, // false turns the dot grey and swaps in `closedLabel`
    label: 'Available for new projects',
    closedLabel: 'Fully booked — join the waitlist',
    note: 'Replace with your next open slot',
  },
};

/** Social / portfolio links. PLACEHOLDER — these point at the platform home pages until you add your own URLs. */
export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fizrayaser/', handle: '/in/fizrayaser' },
  { label: 'Behance', href: 'https://www.behance.net/fizrayaser', handle: '@fizrayaser' },
  { label: 'Dribbble', href: 'https://dribbble.com/fizray', handle: '@fizray' },
];

export const nav = [
  { id: 'why', label: 'Why me' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'ai', label: 'AI Workflow' },
  { id: 'contact', label: 'Contact' },
];

/* ───────────── Hero ───────────── */
export const hero = {
  eyebrow: "Hey, I'm Fizra, a",
  title: ['UI/UX', 'Designer'],
  headline: 'I design products people understand at first glance.',
  accentWords: ['first', 'glance.'],
  tagline: 'Good design should feel obvious.',
  support: 'Research-led UI/UX for startups and product teams. AI speeds up the work; every decision stays human.',
  primaryCta: "Let's talk",
  secondaryCta: 'See my work',
  services: [
    { n: '01', label: 'UX research' },
    { n: '02', label: 'Product & UI design' },
    { n: '03', label: 'Prototyping' },
    { n: '04', label: 'AI-enhanced workflow' },
  ],
  image: 'work/hero.jpg',
};

/* ───────────── Selected work ───────────── */
export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  tags: string[];
  mockup: MockupKind;
  /** Device frame used for the screens. */
  device: 'phone' | 'desktop';
  /** Real screens (public/work). Order = display order. */
  screens: string[];
  /** Optional real image. When set it replaces the built-in mockup on the work list. */
  image?: string;
  /** Optional clickable prototype. `embed: true` shows it inline (Figma/Framer/hosted URL that allows iframes); otherwise it's a button. */
  /** Prototype walkthrough video (public/work/<slug>.mp4 + .jpg poster). */
  video?: { src: string; poster: string };
  /** Short looping clip of animated and loading states. */
  motion?: { src: string; poster: string };
  prototype?: { url: string; label?: string; embed?: boolean };
  /** Editorial composition on the home page. */
  layout: 'wide' | 'offset' | 'stage' | 'split';
  meta: { role: string; timeline: string; team: string; platform: string };
  case: {
    overview: string;
    problemDetail: string;
    research: { method: string; detail: string }[];
    insights: { title: string; body: string }[];
    strategy: { title: string; body: string }[];
    flow: string[];
    wireframeNote: string;
    decisions: { title: string; body: string }[];
    finalNote: string;
    results: { value: string; label: string; demo: boolean }[];
  };
}

export const projectsMeta = {
  eyebrow: 'Portfolio',
  title: 'Five products, five problems, one way of thinking.',
  disclaimer:
    'Independent concept projects. Screens are real design work; all figures on screen are sample data, and outcomes listed are intended, not measured.',
};

const w = (f: string) => `${import.meta.env.BASE_URL}work/${f}.jpg`;
const vid = (slug: string) => ({ src: `${import.meta.env.BASE_URL}work/${slug}.mp4`, poster: `${import.meta.env.BASE_URL}work/${slug}-poster.jpg` });

export const projects: Project[] = [
  {
    slug: 'pause',
    video: vid('pause'),
    title: 'Pause',
    category: 'Mindful spending app · iOS',
    year: '2026',
    summary: 'A Pakistan-first money app that puts a calm pause between wanting something and paying for it.',
    problem: 'Impulse purchases happen in seconds, and most finance apps only report the damage afterwards.',
    solution: 'A wallet with a built-in Purchase Pause: hold an item for a set time, see the plan, then decide.',
    tags: ['Fintech', 'Product design', 'Design system', 'Visual direction'],
    mockup: 'mobile',
    device: 'phone',
    layout: 'stage',
    screens: ['home','sneakers','wallet','list','insights','assistant','welcome','intro','signup','loading','summary','walletfull','send','receive','activity','vaults','vault','add','length','timer','headphones','mindful','budgets','forecast','chat','challenges','profile','bills'].map((n) => w(`pause-${n}`)),
    image: w('pause-home'),
    meta: { role: 'UI/UX design, visual direction, design system', timeline: 'Independent concept', team: 'Solo', platform: 'iOS, 390 × 844' },
    case: {
      overview:
        'Pause is a wallet and budgeting app built around one idea: a purchase you are unsure about can wait. The flow covers onboarding, wallet, vaults, Purchase Pause, budgets and insights, an assistant, bills and profile, with loading, empty, error and offline states designed for the main screens.',
      problemDetail:
        'Spending tools tend to either block you or lecture you. People want to keep control of their money without feeling policed, so the product has to make the pause feel like a choice they made, not a rule applied to them.',
      research: [
        { method: 'Reference study', detail: 'Three visual references were taken apart: what to keep (cobalt light, pill actions, hairline lists, a floating dock) and what to leave behind (card stacks, playful chips).' },
        { method: 'Concept framing', detail: 'A Pakistan-first brief: local-feeling money flows, future Urdu support and right-to-left layouts planned from the start.' },
        { method: 'Screen map', detail: 'A full screen map organised into onboarding, home, wallet, vaults, Purchase Pause, budget and insights, assistant, challenges, notifications and profile.' },
      ],
      insights: [
        { title: 'Waiting is a feature', body: 'A pause only works if time is visible, so every held item carries a ring that shows how long is left.' },
        { title: 'Intentions are not charges', body: 'Paused purchases must never look like spent money. Dashed outlines mark what has not been charged.' },
        { title: 'Colour should carry meaning', body: 'Lime means money that is protected, blue means act, mist means time. Spending is never red.' },
      ],
      strategy: [
        { title: 'Make the pause the hero', body: 'Purchase Pause gets its own tab, its own list and the one raised surface on its screens.' },
        { title: 'Explain, do not scold', body: 'The assistant answers plain questions about your own wallet and shows why it is seeing a pattern.' },
        { title: 'One decision per screen', body: 'Reconsider, postpone or proceed. The screen is built so a single choice can breathe.' },
      ],
      flow: ['Onboarding', 'Home', 'Add an item', 'Set a pause', 'Wait', 'Decide', 'Insights'],
      wireframeNote: 'Six of the screens from the full set: home, a pause in progress, wallet, the pause list, insights and the assistant.',
      decisions: [
        { title: 'Solid is real money, dashed is an intention', body: 'A consistent visual rule that stops planned purchases being mistaken for spending.' },
        { title: 'Lime for saved, blue for action, mist for time', body: 'Colour is reserved for meaning, so the interface stays calm until something matters.' },
        { title: 'Lists on hairlines, not in cards', body: 'Keeps dense money screens light and leaves the single raised surface for the signature feature.' },
        { title: 'Motion is time', body: 'On the pause screen the horizon light rises as the pause elapses, so the wait has a shape.' },
      ],
      finalNote: 'Calm light over deep ink: a dark navy base, cobalt light in one place, and a floating pill dock.',
      results: [
        { value: '5', label: 'Design rules every screen follows', demo: false },
        { value: '7', label: 'Colours, each with one job', demo: false },
        { value: 'Aim', label: 'Fewer regretted impulse purchases (to be tested)', demo: true },
      ],
    },
  },
  {
    slug: 'claritydesk',
    video: vid('claritydesk'),
    title: 'ClarityDesk',
    category: 'AI feedback workspace · SaaS',
    year: '2026',
    summary: 'A calm workspace that turns scattered customer feedback into patterns a team can read, question and verify.',
    problem: 'Feedback arrives from tickets, reviews, surveys and interviews in different shapes, so recurring issues are hard to spot and harder to prove.',
    solution: 'One inbox, grouped insights with the real comments behind them, and AI that shows its work and leaves decisions to a person.',
    tags: ['SaaS', 'AI transparency', 'Research tools', 'Dashboard'],
    mockup: 'dashboard',
    device: 'desktop',
    layout: 'wide',
    screens: ['insights','research','reports','welcome','sources','settings','help'].map((n) => w(`clarity-${n}`)),
    image: w('clarity-insights'),
    meta: { role: 'UX research framing, UI design, AI interaction', timeline: 'Independent concept', team: 'Solo', platform: 'Responsive web' },
    case: {
      overview:
        'ClarityDesk brings feedback from support tools, forms and imports into one place, groups it into clear patterns and keeps every pattern attached to the real comments behind it. It is for product managers and UX researchers at growing SaaS companies who need evidence, not just opinions.',
      problemDetail:
        'Product teams hear customers through support tickets, reviews, surveys, interviews and feature requests. Each arrives in a different tool and format, which makes it hard to identify recurring problems, separate isolated feedback from real patterns and connect decisions to evidence. The problem framing is for this concept and is not research findings.',
      research: [
        { method: 'Problem framing', detail: 'Five feedback sources compared side by side, using illustrative fragments written for the concept.' },
        { method: 'Competitor review', detail: 'A review of existing feedback and research tools to find where evidence gets lost.' },
        { method: 'Personas and needs', detail: 'Product managers and UX researchers, and what each needs to trust a pattern.' },
      ],
      insights: [
        { title: 'Patterns need proof', body: 'A summary is only useful if the customer’s own words are one click away.' },
        { title: 'AI must be separable from evidence', body: 'People need to see which words are customers’, which are an AI summary and which a person confirmed.' },
        { title: 'Calm beats dense', body: 'Teams that read feedback all week need a quiet interface that ranks what matters.' },
      ],
      strategy: [
        { title: 'One headline, then the detail', body: 'The Overview opens with the biggest insight and three patterns; the rest waits behind a click.' },
        { title: 'Evidence under every insight', body: 'Comments with name, plan, source and date sit beside the summary.' },
        { title: 'Human validation built in', body: 'Confirmed and Draft states, and a visible “not yet checked” line, keep the decision with a person.' },
      ],
      flow: ['Welcome', 'Overview', 'Inbox', 'Insight detail', 'Research', 'Report'],
      wireframeNote: 'Three of the final screens: Insights with evidence, Research findings from interviews, and Reports.',
      decisions: [
        { title: 'Evidence sits under every AI insight', body: 'Customers’ own words stay beside the summary so it can be checked at a glance.' },
        { title: 'AI is labelled four ways', body: 'Customer words, AI summary, AI suggestion and a guess to test each get a distinct label style.' },
        { title: 'Information is ranked by size and colour', body: 'The accent colour and the largest card go to the biggest issue; everything else steps down.' },
        { title: 'Filters and topics stay within reach', body: 'Mood filters sit above the list and the topic is printed under every comment.' },
      ],
      finalNote: 'Warm neutrals, light type and soft cards. The interface stays quiet so the feedback can be heard.',
      results: [
        { value: 'Aim', label: 'Shorter time to a first confirmed insight', demo: true },
        { value: 'Aim', label: 'Fewer clicks from an insight to the original comment', demo: true },
        { value: 'Aim', label: 'Testers can say where an AI statement came from', demo: true },
      ],
    },
  },
  {
    slug: 'mise',
    video: vid('mise'),
    title: 'MISE',
    category: 'AI cooking assistant · iOS',
    year: '2026',
    summary: 'A kitchen app that knows what you have, what expires tomorrow and what you can cook tonight.',
    problem: 'Home cooks juggle recipes, pantry stock and expiry dates across notes, photos and memory.',
    solution: 'One app that tracks the kitchen, plans the week and cooks alongside you with an AI chef that respects allergies.',
    tags: ['Mobile app', 'AI assistant', 'Kitchen management', 'Bilingual'],
    mockup: 'mobile',
    device: 'phone',
    layout: 'stage',
    screens: [w('m-Welcome'), w('m-Welcome2'), w('m-Welcome3'), w('m-SignUp'), w('m-LogIn'), w('m-LogInDark'), w('m-WelcomeUr'), w('m-WelcomeUr2'), w('m-WelcomeUr3'), w('m-LogInUr'), w('m-CuisinesUr'), w('m-Cooking'), w('m-Cuisines'), w('m-Dietary'), w('m-Skill'), w('m-Reminders'), w('m-Home'), w('m-HomeFull'), w('m-HomeFirstRun'), w('m-HomeDark'), w('m-Search'), w('m-Cuisine'), w('m-QuickMeals'), w('m-ForYou'), w('m-Notifications'), w('m-Kitchen'), w('m-KitchenItems'), w('m-IngredientDetail'), w('m-Expiry'), w('m-LowStock'), w('m-CameraPermission'), w('m-Scanner'), w('m-Scanning'), w('m-KitchenEmpty'), w('m-SuggestionsLoading'), w('m-Suggestions'), w('m-SuggestionsEmpty'), w('m-Chef'), w('m-ChefCustomize'), w('m-LeftoverRescue'), w('m-RecipeMissing'), w('m-RecipeLoading'), w('m-Cook'), w('m-CookHandsfree'), w('m-CookDone'), w('m-Planner'), w('m-PlannerEmpty'), w('m-MealDetail'), w('m-Cookbook'), w('m-History'), w('m-Profile'), w('m-Personal'), w('m-Preferences'), w('m-DietarySettings'), w('m-LanguageUnits'), w('m-Subscription'), w('m-NotificationSettings'), w('m-Privacy'), w('m-DeleteAccount'), w('m-Support'), w('m-Error'), w('m-Offline'), w('m-Feedback'), w('m-StopCooking'), w('m-PlanGenerating'), w('m-PlanGeneratingLast'), w('m-PlanGeneratingPlus'), w('m-PlanFailed'), w('m-PlanReady'), w('m-PlanReadyLast'), w('m-PlanReadyPlus'), w('m-PlanLimit'), w('m-AIUsage'), w('m-PlannerNext'), w('m-Plus'), w('m-PlansCompare'), w('m-PayMethod'), w('m-PlusConfirm'), w('m-PayProcessing'), w('m-PaySuccess'), w('m-PayFailed'), w('m-PlusConfirmAndroid'), w('m-PlusConfirmWeb'), w('m-PaySuccessWeb'), w('m-PayPending'), w('m-PayCancelled'), w('m-PayProcessingWeb'), w('m-SubscriptionPlus'), w('m-SubscriptionEnding'), w('m-SubManage'), w('m-CancelPlus'), w('m-CancelConfirm'), w('m-CancelDone'), w('m-PlusExpired'), w('m-SubManageAndroid'), w('m-SubManageWeb'), w('m-PlusExpiredUsed'), w('m-Restore'), w('m-RestoreDone'), w('m-RestoreNone'), w('m-ForgotPassword'), w('m-ResetPassword'), w('m-ResetDone'), w('m-LinkExpired'), w('m-EmailVerified'), w('m-SessionExpired'), w('m-SignOutConfirm'), w('m-ChangePassword'), w('m-DeleteAccountStart'), w('m-AccountDeleted'), w('m-DataExport'), w('m-DataRequested'), w('m-Terms'), w('m-PrivacyPolicy'), w('m-HelpCenter'), w('m-ContactSupport'), w('m-SupportSent'), w('m-About'), w('m-PhotoPermission'), w('m-CameraDenied'), w('m-ScanFailed'), w('m-ScanNothing'), w('m-IngredientEdit'), w('m-RemoveItemConfirm'), w('m-NotificationsDenied'), w('m-RecipeFailed'), w('m-AIUnavailable'), w('m-ChefLimit'), w('m-QuietHours'), w('m-Maintenance'), w('m-UpdateRequired'), w('m-SavedEmpty'), w('m-GroceryEmpty'), w('m-NotificationsEmpty'), w('m-HomeSkeleton'), w('m-LogInEmpty'), w('m-LogInBadEmail'), w('m-LogInWrong'), w('m-LogInLocked'), w('m-LogInOffline'), w('m-LogInFailed'), w('m-LogInLoading'), w('m-SignUpEmpty'), w('m-SignUpTyping'), w('m-SignUpInvalid'), w('m-SignUpEmailTaken'), w('m-SignUpLoading'), w('m-SignUpOffline'), w('m-SocialFailed'), w('m-SocialExists'), w('m-ForgotInvalid'), w('m-ResetInvalid'), w('m-ChangeWrong'), w('m-VerifyWrong'), w('m-VerifyExpired'), w('m-ChefEmpty'), w('m-ChefThinking'), w('m-ChefStreaming'), w('m-ChefFailed'), w('m-ChefOffline'), w('m-ChefReport'), w('m-MicPermission'), w('m-ChefListening'), w('m-ChefNoSpeech'), w('m-MicDenied'), w('m-IngredientEditInvalid'), w('m-IngredientEditAmount'), w('m-IngredientEditPrice'), w('m-PickUnit'), w('m-PriceList'), w('m-PricesEmpty')],
    motion: { src: `${import.meta.env.BASE_URL}work/mise-motion.mp4`, poster: `${import.meta.env.BASE_URL}work/mise-motion-poster.jpg` },
    image: w('mise-home'),
    meta: { role: 'Product design, UI design, design system', timeline: 'Independent concept', team: 'Solo', platform: 'iOS, 390 × 844' },
    case: {
      overview:
        'MISE is an AI cooking assistant and kitchen manager for Pakistan and international users. It scans the fridge, keeps a live list of what is in stock, plans the week and walks through a recipe with a chef you can talk to. The design set covers sign-up, home, kitchen, planner, recipes, cook mode, grocery, scanner, subscription and settings, with empty, error, offline and permission states.',
      problemDetail:
        'Cooking at home is a stream of small decisions made with incomplete information: what is about to go off, what can be cooked with what is there, and what to buy. Existing tools handle recipes or pantry lists, rarely both.',
      research: [
        { method: 'Product brief', detail: 'A kitchen-first assistant with Pakistani and international cuisines and allergy-aware suggestions.' },
        { method: 'Reference review', detail: 'Reviewed cooking and grocery apps for what to borrow and what to drop.' },
        { method: 'State inventory', detail: 'Listed every empty, loading, offline and failed state up front, so the app behaves when things go wrong.' },
      ],
      insights: [
        { title: 'Start from what you have', body: 'The first question is not “what recipe?” but “what do I already have?”.' },
        { title: 'Expiry drives decisions', body: 'Items that expire tomorrow should lead the home screen, not sit in a list.' },
        { title: 'Safety has to be visible', body: 'Allergies applied is shown in the chef screen itself, not hidden in settings.' },
      ],
      strategy: [
        { title: 'Ask or scan', body: 'One prompt bar for questions, voice and camera, with quick suggestions beneath it.' },
        { title: 'Kitchen as a source of truth', body: 'Fridge, pantry and freezer with expiry shown as a bar.' },
        { title: 'Plan and cook in one app', body: 'A weekly planner links meals to the grocery list and to hands-free cook mode.' },
      ],
      flow: ['Sign up', 'Home', 'Scan or ask', 'Recipe match', 'Plan the week', 'Cook', 'Grocery list'],
      wireframeNote: 'Four of the main screens: Home, AI Chef, My Kitchen and the Planner.',
      decisions: [
        { title: 'A raised centre tab for the AI Chef', body: 'The assistant is the signature feature, so it gets the centre of the tab bar.' },
        { title: 'Expiry as colour and a bar', body: 'Amber and a shrinking bar read faster than a date.' },
        { title: 'Quick-prompt chips', body: 'Use up the chicken, dinner in 30 minutes: common intents are one tap away.' },
        { title: 'Designed for two scripts', body: 'English and Urdu screen variants exist for sign-in and cuisines, with right-to-left in mind.' },
      ],
      finalNote: 'Warm and light, with a deep amber accent and a single dark card for the scanning moment.',
      results: [
        { value: 'EN + UR', label: 'English and Urdu screens in the set', demo: false },
        { value: 'Aim', label: 'Less food wasted through earlier expiry nudges (to be tested)', demo: true },
        { value: 'Aim', label: 'Faster “what shall I cook?” decisions (to be tested)', demo: true },
      ],
    },
  },
  {
    slug: 'plumb',
    video: vid('plumb'),
    title: 'Plumb',
    category: 'AI form coach · iOS',
    year: '2026',
    summary: 'A coach that watches every rep: the camera fixes your form while you train, not after.',
    problem: 'Solo lifters repeat small form errors for months, and video libraries never compare their rep with yours.',
    solution: 'Live joint tracking with one short cue at a time, then a summary of what to repeat and what to fix.',
    tags: ['Fitness', 'Computer vision UX', 'Motion', 'Prototype'],
    mockup: 'mobile',
    device: 'phone',
    layout: 'stage',
    screens: [w('plumb-home'), w('plumb-live'), w('plumb-workout'), w('plumb-summary'), ...['welcome','goals','generating','plan','library','exercise','placement','detecting','tracking','warning','rep','lost','dark','fullbody','paused','rest','done','analysing','analysis','replay'].map((n) => w(`plumb-${n}`))],
    image: w('plumb-home'),
    meta: { role: 'UI/UX design, interaction, motion', timeline: 'Independent concept', team: 'Solo', platform: 'iOS, 390 × 844' },
    case: {
      overview:
        'Most people train alone and never see their own form. Plumb turns the phone camera into a spotter: it tracks joints in real time, scores each rep and gives a single short cue when something drifts. After the set it shows what to repeat and what to fix. The flow runs from first launch to post-workout review.',
      problemDetail:
        'You cannot watch yourself lift, and a mirror is not feedback. Nobody is watching a solo session, apps show videos rather than you, and anything that needs reading a paragraph is useless when you are under a bar.',
      research: [
        { method: 'Problem framing', detail: 'No one is watching, apps show videos not you, and mid-set is hard to read.' },
        { method: 'Visual direction', detail: 'Black, white and glass, with colour only where it means something.' },
        { method: 'Test plan', detail: 'Three bets to check next: readability mid-set, whether one cue is enough, and where people put the phone.' },
      ],
      insights: [
        { title: 'Glanceable beats complete', body: 'Everything on the live screen has to be read in a glance, with weight overhead.' },
        { title: 'One cue at a time', body: 'A single prioritised instruction is easier to act on than a stacked list.' },
        { title: 'Explain the camera', body: 'Camera access is explained before the system prompt, so the ask makes sense.' },
      ],
      strategy: [
        { title: 'Sell the idea in three lines', body: 'Three intro screens, then four questions where tapping an option moves straight on.' },
        { title: 'Today’s plan in two taps', body: 'Home answers one question, what am I training today, and one button starts the camera.' },
        { title: 'End with learning', body: 'A summary that leads with the form score and the one thing to fix.' },
      ],
      flow: ['Splash', 'Intro', 'Goal', 'Camera access', 'Home', 'Workout', 'Live coaching', 'Summary'],
      wireframeNote: 'Four screens: Home, Workout details, Live coaching with the skeleton overlay, and the Summary.',
      decisions: [
        { title: 'The hardest screen has the fewest words', body: 'Live cue, rep counter, joint angle, back line and a form ring, each large enough for a glance.' },
        { title: 'Amber means fix', body: 'Blue is reserved for the active tab and primary action; amber marks the one thing to correct.' },
        { title: 'Instant transitions, motion inside screens', body: 'Screens change instantly; joints pulse and headlines rise within them.' },
      ],
      finalNote: 'Charcoal glass over photography, Archivo for numbers and an interface that gets out of the way.',
      results: [
        { value: '19', label: 'Screens designed', demo: false },
        { value: '1', label: 'Clickable motion prototype', demo: false },
        { value: 'Aim', label: 'Form improves across sets (to be tested)', demo: true },
      ],
    },
  },
  {
    slug: 'carebuddy',
    video: vid('carebuddy'),
    title: 'CareBuddy',
    category: 'Emotional wellbeing companion · Mobile',
    year: '2026',
    summary: 'A quiet place to notice, name and ease what you feel, with a buddy rather than a form.',
    problem: 'Wellbeing apps often feel clinical or demanding, so people close them when they most need support.',
    solution: 'A gentle check-in built around a drag-to-feel mood grid, a buddy that responds, and Help now always in reach.',
    tags: ['Wellbeing', 'Interaction design', 'UX research', 'Prototype'],
    mockup: 'mobile',
    device: 'phone',
    layout: 'stage',
    screens: ['welcome', 'shape', 'home', 'reflect', 'privacy', 'setup', 'words', 'result', 'breathe', 'sky', 'me', 'talk', 'talkend', 'ground', 'support'].map((n) => w(`care-${n}`)),
    image: w('care-welcome'),
    meta: { role: 'UX research, interaction and UI design', timeline: 'Independent concept', team: 'Solo', platform: 'Mobile, 390 × 844' },
    case: {
      overview:
        'CareBuddy is an emotional wellbeing companion. It starts with a warm welcome and no account, asks three quick things, and then offers a check-in where you drag an orb across a grid of energy and pleasantness. A buddy reflects it back, and you can breathe, add a note or talk it through. A clickable prototype covers onboarding, check-in, reflection and home.',
      problemDetail:
        'People often cannot name what they feel. Apps that ask for a rating or a long form add effort at the wrong moment, and any hint of judgement makes people leave. The design has to lower the cost of noticing a feeling.',
      research: [
        { method: 'UX research report', detail: 'A written research document sits behind the concept: who it is for, what they need and what the experience must avoid.' },
        { method: 'Prototype', detail: 'A clickable prototype was built to try the check-in flow end to end.' },
        { method: 'Safety review', detail: 'Help now is present on every screen, and the tone is checked against over-promising.' },
      ],
      insights: [
        { title: 'Starting must be easy', body: 'No account is needed to begin, and only three quick questions follow.' },
        { title: 'Naming comes after noticing', body: 'Dragging an orb lets someone place a feeling before they find the word for it.' },
        { title: 'Support must be reachable', body: 'A Help now button stays visible throughout, so a hard moment is never a dead end.' },
      ],
      strategy: [
        { title: 'Open with warmth', body: 'A buddy, a soft gradient and one question: how are you, really?' },
        { title: 'Feel first, words second', body: 'A mood grid of energy against pleasantness, then a reflection that counts every answer.' },
        { title: 'Small next steps', body: 'Breathe, add a note, or save and close. Nothing is mandatory.' },
      ],
      flow: ['Welcome', 'Three quick things', 'Check in', 'Reflection', 'Breathe or note', 'Home'],
      wireframeNote: 'Four screens from the prototype: Welcome, the mood grid, the reflection and Home.',
      decisions: [
        { title: 'A buddy instead of a form', body: 'A character that changes with your answer makes the screen feel like a conversation.' },
        { title: 'Serif for warmth, sans for clarity', body: 'Headlines are soft and human; controls stay plain and readable.' },
        { title: 'Help now is always there', body: 'A calm but visible button sits at the top of every screen.' },
      ],
      finalNote: 'Lavender light, one dark action per screen and generous space.',
      results: [
        { value: '0', label: 'Accounts needed to start', demo: false },
        { value: '3', label: 'Quick questions before the first check-in', demo: false },
        { value: 'Aim', label: 'People complete a first check-in (to be tested)', demo: true },
      ],
    },
  },
];

/* ───────────── About ───────────── */
export const about = {
  eyebrow: 'Approach',
  statement:
    "Good design isn't about making things look better. It's about making the right things work better.",
  intro: [
    'I design products by starting with people and ending with pixels. Research tells me what matters, structure makes it usable, and craft makes it feel inevitable.',
    "I also build. Working fluently in code and AI-assisted tools means my designs are made to be shipped, and my ideas get tested while they're still cheap to change.",
  ],
  portrait: { src: '' as string, alt: 'Portrait of Your Name', caption: 'Replace with your portrait' },
  lensesTitle: 'Eight lenses I look through',
  lenses: [
    { label: 'UX research', line: 'Evidence before opinion: interviews, observation and data that change decisions.' },
    { label: 'Human-centred thinking', line: 'Design for the person at 6pm on a bad connection, not the ideal user.' },
    { label: 'UI craftsmanship', line: 'Hierarchy, rhythm and detail that make interfaces feel considered.' },
    { label: 'AI-enhanced workflows', line: 'AI accelerates execution. I keep judgment and direction human.' },
    { label: 'Prototyping', line: 'Make it tangible early so the team argues about reality, not slides.' },
    { label: 'Product thinking', line: 'Tie every screen to a user outcome and a business outcome.' },
    { label: 'Frontend awareness', line: 'Designs that respect the platform and hand off without friction.' },
    { label: 'Creative problem-solving', line: 'Constraints are the brief. Good ideas usually hide inside them.' },
  ],
};

/* ───────────── Process ───────────── */
export type StageVisual = 'understand' | 'define' | 'explore' | 'design' | 'prototype' | 'deliver';

export const processData = {
  eyebrow: 'Process',
  title: 'From a fuzzy problem to a shipped solution.',
  stages: [
    {
      n: '01',
      name: 'Understand',
      summary: 'Research, goals, business requirements and user needs.',
      points: ['Stakeholder and user interviews', 'Analytics and existing-product audit', 'Goals, constraints and success measures'],
      output: 'Research brief',
      visual: 'understand' as StageVisual,
    },
    {
      n: '02',
      name: 'Define',
      summary: 'Identify problems, prioritise opportunities and establish direction.',
      points: ['Insight synthesis and themes', 'Problem statements and principles', 'Prioritised opportunity map'],
      output: 'Design strategy',
      visual: 'define' as StageVisual,
    },
    {
      n: '03',
      name: 'Explore',
      summary: 'Sketch, ideate, experiment and develop concepts.',
      points: ['Rapid sketching and crazy-eights', 'AI-assisted divergent exploration', 'Concept comparison against principles'],
      output: 'Chosen concept',
      visual: 'explore' as StageVisual,
    },
    {
      n: '04',
      name: 'Design',
      summary: 'Create wireframes, interfaces, systems and interactions.',
      points: ['Flows, wireframes and hi-fi UI', 'Components and design tokens', 'Interaction and motion details'],
      output: 'Interface & system',
      visual: 'design' as StageVisual,
    },
    {
      n: '05',
      name: 'Prototype',
      summary: 'Test interactions, validate ideas and refine the experience.',
      points: ['Clickable and coded prototypes', 'Usability testing rounds', 'Fast iteration on what we learn'],
      output: 'Validated prototype',
      visual: 'prototype' as StageVisual,
    },
    {
      n: '06',
      name: 'Deliver',
      summary: 'Prepare design handoff, documentation and implementation-ready assets.',
      points: ['Specs, tokens and annotated flows', 'Documentation and QA support', 'Measurement plan after launch'],
      output: 'Handoff package',
      visual: 'deliver' as StageVisual,
    },
  ],
};

/* ───────────── AI-enhanced workflow ───────────── */
export const aiWorkflow = {
  eyebrow: 'AI-enhanced workflow',
  title: 'AI accelerates execution. Design thinking directs it.',
  intro:
    'I use AI the way a good director uses a crew: it makes the work faster and broader, while taste, strategy and accountability stay with me. Select a node to see the split.',
  hub: { label: 'Human judgment', sub: 'Strategy · Taste · Decisions' },
  nodes: [
    { id: 'research', label: 'Research synthesis', ai: 'Clusters interview notes, surfaces themes and drafts first-pass insight statements.', human: 'I decide which insights matter, challenge weak patterns and go back to participants.' },
    { id: 'ideation', label: 'Ideation', ai: 'Generates a wide spread of directions and edge cases to react against.', human: 'I frame the problem, set the principles and choose what is worth pursuing.' },
    { id: 'prototyping', label: 'Rapid prototyping', ai: 'Turns rough flows into testable prototypes in hours instead of days.', human: 'I define the interactions and check them against real user behaviour.' },
    { id: 'exploration', label: 'Design exploration', ai: 'Produces variations of layout, tone and hierarchy for quick comparison.', human: 'I judge craft, consistency and fit with the brand and the product.' },
    { id: 'content', label: 'Content structuring', ai: 'Proposes information hierarchy and drafts microcopy options.', human: 'I edit for voice, clarity and what the user actually needs to read.' },
    { id: 'automation', label: 'Workflow automation', ai: 'Handles repetitive tasks: naming, exporting, tagging and documentation.', human: 'I decide what is safe to automate and review the output.' },
    { id: 'dev', label: 'Development assistance', ai: 'Scaffolds components and translates designs into working front-end code.', human: 'I review for accessibility, performance and design fidelity.' },
    { id: 'iteration', label: 'Faster iteration', ai: 'Shortens the loop between idea, test and improvement.', human: 'I set the question each iteration answers and when to stop.' },
  ],
  principles: ['Human-led', 'Evidence-checked', 'Reviewed before shipped'],
};

/* ───────────── Skills & toolkit ───────────── */
export const skills = {
  eyebrow: 'Skills & toolkit',
  title: 'What I bring to a project.',
  hint: 'Hover or tap a skill to see how I use it.',
  groups: [
    {
      name: 'UX & Research',
      items: [
        { label: 'User research', note: 'Interviews, diary studies and field observation that settle debates.' },
        { label: 'User journeys', note: 'Mapping emotion and friction across the whole experience.' },
        { label: 'Information architecture', note: 'Structures and labels people find without thinking.' },
        { label: 'Usability testing', note: 'Moderated and unmoderated rounds, fast and repeatable.' },
        { label: 'UX strategy', note: 'Turning research into priorities a team can act on.' },
      ],
    },
    {
      name: 'UI & Product Design',
      items: [
        { label: 'Interface design', note: 'Hierarchy, type and detail with a point of view.' },
        { label: 'Responsive design', note: 'Layouts that are designed, not merely shrunk.' },
        { label: 'Design systems', note: 'Tokens and components that keep teams consistent and quick.' },
        { label: 'Prototyping', note: 'From clickable flows to interactive, coded prototypes.' },
        { label: 'Interaction design', note: 'Motion and feedback that guide attention.' },
      ],
    },
    {
      name: 'AI-Enhanced Workflow',
      items: [
        { label: 'AI-assisted design', note: 'Exploration at speed, curated by judgment.' },
        { label: 'Prompt engineering', note: 'Structured prompts that produce usable, repeatable output.' },
        { label: 'AI prototyping', note: 'Working prototypes from rough intent in hours.' },
        { label: 'Workflow automation', note: 'Removing repetitive handoff and documentation work.' },
        { label: 'AI-assisted development', note: 'Faster front-end builds, reviewed by a human.' },
      ],
    },
    {
      name: 'Development',
      items: [
        { label: 'HTML', note: 'Semantic, accessible markup as the foundation.' },
        { label: 'CSS', note: 'Layout, custom properties and motion without bloat.' },
        { label: 'JavaScript', note: 'Enough to prototype behaviour and talk to engineers clearly.' },
        { label: 'React', note: 'Component thinking in both design and code.' },
        { label: 'Responsive frontend implementation', note: 'Shipping designs faithfully across devices.' },
      ],
    },
    {
      name: 'Tools',
      items: [
        { label: 'Figma', note: 'Primary workspace for interface, systems and prototypes.' },
        { label: 'FigJam', note: 'Workshops, journey maps and synthesis boards.' },
        { label: 'AI tools', note: 'Research, ideation and build assistants, used deliberately.' },
        { label: 'Developer tools', note: 'Browser tooling and code editors for design-in-the-browser.' },
      ],
    },
  ],
};

/* ───────────── Testimonials (PLACEHOLDER) ───────────── */
export const testimonialsData = {
  eyebrow: 'Kind words',
  placeholderNote: 'Placeholder testimonials — replace with real quotes and set placeholder to false.',
  items: [
    {
      quote: 'They asked better questions than anyone else on the project, and the design got simpler every time they did.',
      name: 'Alex Rivera',
      role: 'Head of Product',
      company: 'Example Company',
      placeholder: true,
    },
    {
      quote: 'We went from debating opinions to watching users. That shift alone changed how our whole team works.',
      name: 'Sam Okafor',
      role: 'Founder',
      company: 'Sample Startup',
      placeholder: true,
    },
    {
      quote: 'Design and front-end in one person meant zero lost-in-translation. What we reviewed is what we shipped.',
      name: 'Jordan Lee',
      role: 'Engineering Lead',
      company: 'Demo Studio',
      placeholder: true,
    },
  ],
};

/* ───────────── Contact ───────────── */
export const contact = {
  eyebrow: 'Contact',
  headline: 'Have a product that deserves a better experience?',
  sub: "Let's turn your next idea into something people actually love using.",
  cta: 'Start a conversation',
  formTitle: 'Project inquiry',
  /**
   * Form behaviour:
   *  • Leave `formEndpoint` empty → the form opens the visitor's email app with the message pre-filled (works with no backend).
   *  • Set it to a form-backend URL (Formspree, Basin, Getform, your own API…) → the form POSTs JSON there and shows success/error states.
   */
  formEndpoint: '',
  projectTypes: ['UX/UI design', 'UX research', 'Design system', 'Landing page', 'Product concept', 'Something else'],
};

export const footer = {
  note: 'Designed and built with care.',
};


/* ───────────── Why work with me ───────────── PLACEHOLDER copy — make it yours */
export const why = {
  eyebrow: 'Why work with me',
  title: 'Real research and real decisions, not generated guesswork.',
  lede: 'Anyone can prompt a screen. The difference is knowing which screen to make, and why.',
  points: [
    { n: '01', title: 'I start with your users', body: 'Interviews, observation and data shape the design before a single screen is drawn.' },
    { n: '02', title: 'AI speeds me up. I decide.', body: 'AI drafts and explores options. Every choice that reaches you is reviewed and made by me.' },
    { n: '03', title: 'Design that ships', body: 'I prototype in code, so what you approve is what gets built.' },
  ],
  showcase: {
    pins: ['Main action chosen from user interviews', 'Order follows what people check first', 'Every choice reviewed by a human'],
    screens: [w('care-shape'), w('pause-insights'), w('mise-chef')],
    note: 'Screens from my own concept projects.',
  },
};

/* ───────────── What I bring ───────────── PLACEHOLDER copy */
export const bring = {
  eyebrow: 'What I bring',
  title: 'What you get on every project',
  items: [
    { title: 'Research', body: 'Clear findings about your users, written so a team can act on them.' },
    { title: 'Product design', body: 'Flows and interfaces designed around one outcome at a time.' },
    { title: 'Prototyping', body: 'Clickable, testable prototypes before anyone writes production code.' },
    { title: 'Handoff and support', body: 'Specs, components and answers for the people building it.' },
  ],
};
