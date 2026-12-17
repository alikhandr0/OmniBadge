export const variants = [
  [
    {
      "topic": "Product Hypothesis",
      "prompt": "A team expects coordination failures in a co-op cafe to feel funny. Which first test best challenges that product assumption?",
      "options": [
        "Show target friend groups the cover and record whether they identify the intended co-op genre.",
        "Ask the developers to rehearse the scenario and record how quickly they complete their assigned roles.",
        "Ask target friend groups to rank planned features and count how often they select role switching.",
        "Study successful cafe games and use their review totals to estimate demand for the failure system.",
        "Observe target friend groups playing a short failure scenario and record frustration versus voluntary replay."
      ],
      "correct": [
        4
      ],
      "explanation": "Гипотеза касается поведения и реакции целевых игроков во время сбоя. Короткий playable test позволяет увидеть, раздражает ли сбой или даёт повод посмеяться и добровольно сыграть ещё раз. Cover проверяет понимание жанра, а опрос о фичах измеряет заявленный интерес."
    },
    {
      "topic": "Player Motivation",
      "prompt": "Two players replay the same boss. One wants to master timing; the other wants the next character scene. What follows for audience research?",
      "options": [
        "The same observable action can serve different motivations; investigate context before inferring a profile.",
        "The players need separate core loops because one mechanic cannot support both kinds of motivation.",
        "Genre membership is a stronger explanation of repeated attempts than the players’ reported goals.",
        "Interest in a character scene places the second player outside the game’s relevant combat audience.",
        "Repeated boss attempts establish Challenge as the primary motivation for both of the observed players."
      ],
      "correct": [
        0
      ],
      "explanation": "Один и тот же повтор боя может обслуживать разные motivations. Первый игрок ищет mastery и Challenge, второй стремится к сюжетной сцене. Для persona важны цель и контекст действия, поэтому по числу попыток профиль определить нельзя."
    },
    {
      "topic": "Market Research",
      "prompt": "A co-op cafe game competes with a horror game for a short, funny evening with friends. The cafe team also studies museum signage for navigation. Which classification fits?",
      "options": [
        "The horror game is a direct competitor; museum signage is a presentation competitor.",
        "The horror game is an indirect competitor; museum signage is a direct competitor.",
        "The horror game is a design reference only; museum signage is an indirect competitor.",
        "The horror game is an indirect competitor; museum signage is a reference.",
        "The horror game is a direct competitor; museum signage is an anti-reference."
      ],
      "correct": [
        3
      ],
      "explanation": "Хоррор предлагает другой игровой опыт, но конкурирует за ту же ситуацию — весёлый короткий вечер с друзьями. Это indirect competitor. Музейная навигация изучается ради конкретного решения и выступает как reference."
    },
    {
      "topic": "Positioning & USP",
      "prompt": "Select the INCORRECT statement about positioning and USP.",
      "options": [
        "A useful USP needs to be visible, credible, valuable and consistent with the product hypothesis.",
        "A longer explanation should develop the initial promise rather than introduce a different product.",
        "Positioning connects the intended player, a recognisable category, value and a meaningful difference.",
        "A hook can attract attention while the USP explains why the intended player should prefer the game.",
        "A difference becomes a useful USP once competing games lack it, even before its player value is examined."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Одного отсутствия механики у конкурентов недостаточно. Полезный USP должен быть Valuable, Visible, Credible и Fits — соответствовать аудитории, категории и Product Hypothesis."
    },
    {
      "topic": "MVP & Scope",
      "prompt": "A team has six weeks, limited animation skills and an untested role-switching promise. Which scope decision best protects learning?",
      "options": [
        "Build all planned systems in simplified form so the first test includes the complete feature range.",
        "Build one readable role-switch scenario and defer content that does not affect its test.",
        "Build additional characters first so players can evaluate variety before the core interaction.",
        "Build a representative art-quality segment first and defer the role-switch test until it looks final.",
        "Build a public demo with a longer opening so the test audience understands the entire world."
      ],
      "correct": [
        1
      ],
      "explanation": "Самый ценный вопрос — работает ли обещание role switching. Один читаемый сценарий даёт нужное поведение для наблюдения за минимальный scope. Остальной контент имеет смысл планировать после результата."
    },
    {
      "topic": "Engagement & Retention",
      "prompt": "A Day-0 cohort has 1,000 users. On Day 7, 180 cohort members return, alongside 420 other active users. What is cohort D7 retention?",
      "options": [
        "30%",
        "60%",
        "18%",
        "15.3%",
        "42%"
      ],
      "correct": [
        2
      ],
      "explanation": "D7 Retention = участники исходной Day-0 cohort, активные в Day 7, ÷ размер исходной когорты × 100%. Это 180 ÷ 1 000 × 100% = 18%. Другие 420 игроков относятся к общей активности дня."
    },
    {
      "topic": "Revenue Metrics",
      "prompt": "In a defined month, 5,000 active users include 200 unique payers and generate $6,000. Which pair is correct: ARPU; ARPPU?",
      "options": [
        "$1.20; $1.25",
        "$1.20; $30",
        "$30; $1.25",
        "$30; $1.20",
        "$1.25; $30"
      ],
      "correct": [
        1
      ],
      "explanation": "ARPU делит выручку на всех активных пользователей: $6 000 ÷ 5 000 = $1.20. ARPPU делит ту же выручку на платящих: $6 000 ÷ 200 = $30. Оба показателя относятся к одному месяцу."
    },
    {
      "topic": "Business Model",
      "prompt": "A project uses a publisher advance, charges $15 for access, and releases through Steam Early Access. Which statement separates the decisions correctly?",
      "options": [
        "The advance funds development; paid access monetizes it; Early Access defines a release route.",
        "The advance monetizes the game; Steam funds production; the access price defines the release route.",
        "The advance sets pricing; Early Access funds the team; paid access describes the distribution platform.",
        "The advance defines distribution; paid access funds development; Steam defines the monetization model.",
        "The advance funds development; Early Access is the monetization model; paid access defines distribution."
      ],
      "correct": [
        0
      ],
      "explanation": "Publisher advance — Funding. Разовая плата за доступ — Premium Monetization, а $15 — Pricing. Steam — канал Distribution, Early Access — формат выхода играбельной версии в разработке."
    },
    {
      "topic": "Store Pages",
      "prompt": "Select the INCORRECT statement about public project pages.",
      "options": [
        "A one-liner should help a new reader identify the main activity and a distinctive constraint.",
        "Accurate tags and current status help align visitor expectations with what the project offers.",
        "Concept visuals can explain intended experience if their status is made explicit to the visitor.",
        "A public page with an uploaded cover automatically qualifies for discovery indexing, even without accessible content.",
        "A readable theme should support the page hierarchy and leave the main action easy to find."
      ],
      "correct": [
        3
      ],
      "explanation": "Вопрос просит INCORRECT. У itch.io для discovery indexing нужна обложка и доступный контент: покупка, скачивание или игра в браузере. Публичная страница-заглушка может открываться по ссылке, но одного cover для индексации недостаточно."
    },
    {
      "topic": "Partners & Validation",
      "prompt": "A concept-stage team needs feedback on its main decision mechanic. A partner accepts early concepts in this genre; another requires a playable PC build. Which response fits?",
      "options": [
        "Request a release contract from the first partner because concept acceptance confirms funding fit.",
        "Ask both partners to choose the project’s audience before sharing the current concept.",
        "Request a focused concept review from the first partner and link a labelled storyboard.",
        "Delay every conversation until the team has completed a representative production-quality segment.",
        "Submit the storyboard to the second partner as a build-equivalent demonstration of readiness."
      ],
      "correct": [
        2
      ],
      "explanation": "Первый партнёр работает с текущей стадией и жанром. Маркированный storyboard показывает решение игрока и даёт основу для конкретного concept review. У второго партнёра другой входной порог — playable PC build."
    },
    {
      "topic": "Acquisition Metrics",
      "prompt": "A campaign spends $2,400 on 1,200 attributed installs and earns $1,800 attributed revenue by D30. Which statements are justified?",
      "options": [
        "D30 ROAS is 75%.",
        "D30 ROAS is 133.33%.",
        "Observed D30 revenue establishes the cohort’s final lifetime value.",
        "Observed D30 revenue per acquired cohort user is $1.50.",
        "CPI is $1.50 per attributed install.",
        "CPI is $2 per attributed install."
      ],
      "correct": [
        0,
        3,
        5
      ],
      "explanation": "D30 ROAS = $1 800 ÷ $2 400 = 75%. Observed D30 revenue per acquired user = $1 800 ÷ 1 200 = $1.50. CPI = $2 400 ÷ 1 200 = $2. Выручка к D30 отражает измеренное окно, а итоговый LTV может вырасти позднее."
    },
    {
      "topic": "Promotion & Community",
      "prompt": "After changing a clip opening, posting time and community together, a team records more sign-ups. Which next steps preserve a useful interpretation?",
      "options": [
        "Treat the larger sign-up count as proof that the new community is the primary audience.",
        "Replace further observation with a higher posting frequency to reproduce the same result.",
        "Report the improvement and the changed conditions without attributing it only to the opening.",
        "Use the old post’s unmeasured conversion as zero to complete the comparison table.",
        "Compare raw views alone because sign-ups depend on the page and cannot inform promotion.",
        "Keep the destination consistent in a follow-up test aimed at the opening’s contribution."
      ],
      "correct": [
        2,
        5
      ],
      "explanation": "Одновременно поменялись opening, время и площадка, поэтому рост sign-ups можно описать вместе с этими условиями. Для проверки вклада opening нужно варьировать его при одинаковых destination, CTA, аудитории и окне наблюдения. Неизмеренное значение остаётся неизвестным."
    },
    {
      "topic": "Pitch Deck",
      "prompt": "A team pitches publicly and privately to a publisher. Select the INCORRECT statement(s).",
      "options": [
        "An emailed deck should remain understandable without the speaker’s live explanation.",
        "A publisher pitch may treat comparable-game sales as the project’s own forecast without a separate model.",
        "A public showcase can foreground the player experience and a suitable next action.",
        "A concept-stage pitch can use a labelled storyboard to explain a decision and its consequence.",
        "A publisher pitch can connect scope, current state, team capabilities and requested support.",
        "A project budget should distinguish estimates, covered costs and the remaining funding gap."
      ],
      "correct": [
        1
      ],
      "explanation": "Вопрос просит INCORRECT. Comparable-game sales — контекст и входные данные для допущений. Чтобы получить forecast своего проекта, нужна отдельная модель с релевантной ценой, конверсией и периодом. Остальные утверждения соответствуют задачам public pitch и publisher pitch."
    },
    {
      "topic": "Product Validation",
      "prompt": "A four-person team targets friends seeking funny 15-minute co-op sessions. Its unfamiliar-role mechanic may instead cause frustration; a polished eight-level campaign is planned before testing. Write a testable product hypothesis, define one suitable participant profile, propose the smallest useful test and explain one scope decision it could change.",
      "explanation": "Сильный ответ связывает Product Hypothesis, одного наблюдаемого участника, минимальную сцену и решение по scope. Полезный сигнал — как группы справляются со сменой ролей и хотят ли повторить сессию.",
      "model": "Audience — компании друзей, которым нравятся короткие кооперативы. Need — расслабиться и получить смешную общую историю. Proposed Value — за 15 минут команда совместно решает задачу, даже когда игрокам достаются непривычные роли. Return — новые комбинации ролей и шанс лучше сработаться. Riskiest assumption — смена ролей вызывает приятную импровизацию. Позову компании друзей, которые уже регулярно играют в короткий co-op. Дам одну greybox-сцену с понятной целью, подсказкой ролей и одной неожиданной сменой. Запишу, нужна ли помощь, что говорят игроки после сбоя и выбирают ли добровольный повтор. Если группы часто теряются и прерывают игру, изменю интерфейс или темп смены ролей до производства восьми уровней.",
      "rubric": [
        "Названы Audience, Need, Proposed Value, Return и проверяемый риск.",
        "Профиль задаёт мотивацию, привычное поведение и контекст игры.",
        "Описан минимальный тест и наблюдаемый сигнал.",
        "Названо конкретное решение по восьми уровням или механике."
      ]
    },
    {
      "topic": "Store Funnel & Pitch",
      "prompt": "A short-session PC game records 60,000 impressions, 1,500 page visits and 120 new wishlists in the same week. Some readers expect combat, although the game is about negotiation. Calculate visit rate and wishlist rate; propose one evidence-led page revision, then name one result with context and one specific next-step request you could include in a publisher pitch.",
      "explanation": "У Visit Rate знаменатель — impressions, у Visit → Wishlist Rate — visits. Сведения о путанице с боем дают основание проверить новую подачу переговоров. Контекст превращает проценты в интерпретируемую evidence для издателя.",
      "model": "Visit Rate = 1 500 ÷ 60 000 × 100% = 2.5%. Visit → Wishlist Rate = 120 ÷ 1 500 × 100% = 8%. Поставлю реальный выбор реплики и его последствия в первые секунды трейлера, чтобы геймплей переговоров считывался сразу. После изменения покажу страницу новым людям и спрошу, какое действие игрок повторяет. В pitch можно сказать: «За одну неделю страница получила 120 wishlists из 1 500 посещений, то есть 8% Visit → Wishlist». Конкретный ask: «Можем назначить 20-минутный review текущего билда и плана следующего milestone?»",
      "rubric": [
        "Оба процента вычислены с правильными знаменателями.",
        "Предложена правка, которая делает переговоры очевидными.",
        "Приведено одно измерение с периодом и базой.",
        "Есть один конкретный следующий шаг для издателя."
      ]
    }
  ],
  [
    {
      "topic": "Product Hypothesis",
      "prompt": "A city delivery co-op promises that sudden road closures will create funny teamwork. Which early test most directly challenges the promise?",
      "options": [
        "Show the logo to players and ask whether it suggests a delivery game.",
        "Ask solo players which district looks most appealing in screenshots.",
        "Compare the total review counts of three popular co-op games.",
        "Give target friend groups one playable shift with a closure and observe replanning, frustration and voluntary replay.",
        "Run an internal benchmark to find how many routes the simulation can support."
      ],
      "correct": [
        3
      ],
      "explanation": "Обещание касается совместной импровизации именно у целевой аудитории. Один playable shift позволяет увидеть, что группы делают при сбое и выбирают ли повтор. Узнаваемость логотипа и скорость симуляции проверяют другие вопросы."
    },
    {
      "topic": "Player Motivation",
      "prompt": "Two friends replay the same delivery shift. One wants a cleaner route, the other wants more stories to share with the group. Which conclusion is best supported?",
      "options": [
        "Both players are motivated primarily by Completion because they replayed a finished shift.",
        "Repeated play can serve both Strategy and Community, so the team should investigate why each person returns.",
        "The social player is outside the audience because the game has route optimization.",
        "A player's motive can be inferred from session length alone.",
        "The game needs a separate map for every motive in the audience."
      ],
      "correct": [
        1
      ],
      "explanation": "Одинаковое действие может обслуживать Strategy у одного игрока и Community у другого. Для вывода о motivation выясняем, зачем человек возвращается и с кем играет."
    },
    {
      "topic": "Market Research",
      "prompt": "A delivery game shares its target friends and time-pressured task coordination with a kitchen co-op. The team studies a transit map to make detours readable. Which classification fits?",
      "options": [
        "The kitchen co-op is a reference only, and the transit map is a direct competitor.",
        "Both are indirect competitors because neither is set in a delivery depot.",
        "Both are direct competitors because they help players plan routes.",
        "The kitchen co-op is an anti-reference, and the transit map is an indirect competitor.",
        "The kitchen co-op is a direct competitor, and the transit map is a design reference."
      ],
      "correct": [
        4
      ],
      "explanation": "Кухонный кооператив близок по аудитории, обещанию и структуре совместных задач, поэтому подходит как direct competitor. Карта транспорта помогает решить конкретную задачу читаемости и выступает как design reference."
    },
    {
      "topic": "Positioning & USP",
      "prompt": "Select the INCORRECT statement about the delivery game's positioning.",
      "options": [
        "“Short-session delivery co-op” can be the anchor if it gives players a familiar category.",
        "A clip where a bridge shuts mid-shift can communicate the hook.",
        "A technical difference qualifies as a useful USP as soon as the team can implement it.",
        "The position should connect the intended audience to a category, value and a meaningful difference.",
        "A USP should be visible in the experience and credible for the team to deliver."
      ],
      "correct": [
        2
      ],
      "explanation": "Вопрос просит INCORRECT. Реализуемость отвечает только за Credible. Для USP нужны ещё Valuable, Visible и Fits. Например, неожиданное перекрытие ценно, если целевая группа действительно любит вместе менять план."
    },
    {
      "topic": "MVP & Scope",
      "prompt": "The team wants to learn whether rerouting together is fun. Which milestone is the best MVP for that question?",
      "options": [
        "One rough district, readable jobs, a shared route choice and a playable disruption tested with target friends.",
        "One release-quality district built to measure the art and audio pipeline.",
        "A polished public teaser designed to generate wishlists.",
        "A paper sketch tested only for recognition of a single map icon.",
        "A ship-ready menu, progression tree and several cosmetic rewards before the first cooperative test."
      ],
      "correct": [
        0
      ],
      "explanation": "MVP должен дать целевым игрокам минимальный, но целостный опыт проверки core value. Art-quality district для производства ближе к vertical slice, а узнаваемый значок проверяется с помощью narrow prototype."
    },
    {
      "topic": "Engagement & Retention",
      "prompt": "There were 800 new players in a Day-0 cohort. On Day 7, 120 of them played along with 480 players from other cohorts. What is D7 retention for the original cohort?",
      "options": [
        "12%",
        "20%",
        "60%",
        "15%",
        "75%"
      ],
      "correct": [
        3
      ],
      "explanation": "D7 Retention = 120 вернувшихся из исходной когорты ÷ 800 участников Day 0 × 100% = 15%. Остальные 480 активных не входят в эту когорту."
    },
    {
      "topic": "Revenue Metrics",
      "prompt": "In one month, 2,400 active users include 120 unique payers and generate $3,600. Which pair is correct: monthly ARPU; monthly ARPPU?",
      "options": [
        "$30; $1.50",
        "$1.50; $15",
        "$1.50; $30",
        "$0.50; $30",
        "$3; $15"
      ],
      "correct": [
        2
      ],
      "explanation": "ARPU = $3 600 ÷ 2 400 = $1.50. ARPPU = $3 600 ÷ 120 = $30. У этих показателей общий числитель, но разные группы в знаменателе."
    },
    {
      "topic": "Business Model",
      "prompt": "Backers finance development. The finished game is sold once for $12 through a console storefront. Which classification is correct?",
      "options": [
        "Backers choose the distribution channel, and the console storefront funds development.",
        "Crowdfunding is funding, one-time paid access is premium monetization, and the storefront is distribution.",
        "The $12 amount is funding, and the console storefront is the monetization model.",
        "Crowdfunding and the base price are both distribution choices.",
        "One-time paid access is a release route, and crowdfunding is the game's final revenue model."
      ],
      "correct": [
        1
      ],
      "explanation": "Crowdfunding финансирует разработку, premium описывает разовую продажу доступа, а console storefront — место, где игрок получает игру. Сама сумма $12 относится к pricing."
    },
    {
      "topic": "Store Pages",
      "prompt": "Select the INCORRECT statement about a store page for a playable delivery prototype.",
      "options": [
        "A one-liner can identify the courier role, repeated action and disruption.",
        "A screenshot can communicate route readability and show the real interface.",
        "A playable build gives visitors a realistic “Play” or “Download” action.",
        "Status and platform metadata should match the uploaded build.",
        "On Steam, concept art counts toward the minimum number of gameplay screenshots if it has a label."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. В галерее Steam требуются реальные gameplay screenshots. Подпись может прояснить статус concept art там, где допустимы концептуальные материалы, но не делает его скриншотом игры."
    },
    {
      "topic": "Partners & Validation",
      "prompt": "A delivery prototype can be demonstrated today. The current need is to identify why players miss the reassignment button. Which request best fits?",
      "options": [
        "Ask a UX specialist for a focused usability review and share the playable scene and one observed hesitation.",
        "Ask a fund for an unrestricted budget before defining a milestone or eligibility.",
        "Send a studio a long trailer and ask it to choose the team's entire roadmap.",
        "Offer a release contract to a showcase as a condition for receiving feedback.",
        "Send a pricing survey to an animation studio and ask if the control is discoverable."
      ],
      "correct": [
        0
      ],
      "explanation": "Проблема относится к UX и требует целевого review взаимодействия. Playable scene и конкретное наблюдение дают специалисту подходящий материал и понятный ask."
    },
    {
      "topic": "Acquisition Metrics",
      "prompt": "A trailer campaign costs $900 and brings 300 attributed installs. The cohort earns $450 by D7 and $720 by D30. Which statements are justified?",
      "options": [
        "D7 ROAS is 80%.",
        "CPI is $3.",
        "D30 ROAS is 80%.",
        "Observed D30 revenue per acquired user is $2.40.",
        "D30 observed revenue proves the final LTV is below $3.",
        "CPI is $2.40."
      ],
      "correct": [
        1,
        2,
        3
      ],
      "explanation": "CPI = $900 ÷ 300 = $3. D30 ROAS = $720 ÷ $900 = 80%, а D30 observed LTV = $720 ÷ 300 = $2.40. D7 ROAS составляет 50%, и будущая выручка когорты ещё неизвестна."
    },
    {
      "topic": "Promotion & Community",
      "prompt": "A team changes the clip opening, CTA and platform together. Sign-ups increase. Which follow-up actions support a useful conclusion?",
      "options": [
        "Report each changed condition alongside the sign-up result.",
        "Credit the opening because it is the first thing viewers see.",
        "Replace unknown visits from the first test with zero.",
        "Compare total likes only and ignore the sign-up goal.",
        "When testing the opening, keep the CTA, destination and observation window consistent.",
        "Treat higher sign-ups as proof of a recurring community."
      ],
      "correct": [
        0,
        4
      ],
      "explanation": "Из результата видно, что изменённая комбинация сработала лучше по наблюдаемой метрике. Чтобы выяснить вклад opening, нужен отдельный тест с одним изменяемым фактором. Sign-ups показывают действие аудитории, а community требует повторяющегося взаимодействия."
    },
    {
      "topic": "Pitch Deck",
      "prompt": "Select the INCORRECT statement(s) about preparing a public pitch and a publisher deck.",
      "options": [
        "A public pitch can end with one clear invitation to play or wishlist.",
        "A publisher deck can use a short game clip to explain the player experience.",
        "A deck sent by email can rely on spoken context for its key claims and funding request.",
        "A publisher pitch should identify the current build and next milestone.",
        "A public clip can be adapted from the same footage that appears in the publisher pitch.",
        "A public showcase should use team salary estimates as its primary closing call to action."
      ],
      "correct": [
        2,
        5
      ],
      "explanation": "Вопрос просит INCORRECT. Отправленный deck должен читаться самостоятельно. Public pitch завершает одно действие для игрока, а зарплаты и расходы относятся к бизнес-материалам."
    },
    {
      "topic": "Product Validation",
      "prompt": "Friend groups say they enjoy chaotic co-op, but the prototype's surprise detours might make them feel powerless. Write a product hypothesis, specify a participant profile, design the smallest useful test, and explain one scope decision it could change.",
      "explanation": "Ответ должен описать ценность для конкретной группы, сделать риск наблюдаемым и связать возможный результат с изменением scope.",
      "model": "Audience — друзья, которые уже играют в короткие co-op сессии. Need — вместе импровизировать и получить смешную историю. Proposed Value — одна смена городских доставок, где перекрытия заставляют договариваться. Return — новые маршруты и шанс улучшить совместный план. Риск: закрытие дороги воспринимается как потеря контроля. Позову несколько групп по 2–4 друга с опытом коротких кооперативов. В одном greybox-квартале устрою одно перекрытие с двумя читаемыми объездами. Запишу, пробуют ли они строить план сами и выбирают ли повтор. Если группы часто ждут подсказки или прекращают играть, сначала переделаю предупреждение и варианты объезда, а новые районы отложу.",
      "rubric": [
        "Есть четыре элемента гипотезы и проверяемый риск.",
        "Профиль соответствует игровому контексту.",
        "Одна сцена позволяет увидеть реакцию на детур.",
        "Результат связан с конкретным решением по scope."
      ]
    },
    {
      "topic": "Store Funnel & Pitch",
      "prompt": "In one week a demo page gets 20,000 impressions, 1,000 visits and 100 new wishlists. Several readers think it is a solo driving simulator. Calculate impression-to-visit and visit-to-wishlist rates, suggest one page revision and give one contextual result and one specific request for a publisher.",
      "explanation": "Воронка использует предыдущий шаг как знаменатель. Правка должна сделать совместное действие заметнее, а pitch — сообщить результат с периодом и одним ask.",
      "model": "Visit Rate = 1 000 ÷ 20 000 × 100% = 5%. Visit → Wishlist = 100 ÷ 1 000 × 100% = 10%. Первым кадром трейлера покажу двух курьеров, которые в реальном интерфейсе передают заказ и согласуют объезд. В pitch скажу: «За неделю страница собрала 100 новых wishlists из 1 000 посещений, то есть 10%». Попрошу назначить 20-минутный review билда и плана vertical slice.",
      "rubric": [
        "Рассчитано 5% impression-to-visit.",
        "Рассчитано 10% visit-to-wishlist.",
        "Правка показывает co-op в действии.",
        "Есть contextual result и один конкретный запрос издателю."
      ]
    }
  ],
  [
    {
      "topic": "Product Hypothesis",
      "prompt": "A museum mystery lets players interview suspects. The team assumes the appeal is reconstructing events from conflicting testimony. Which observation best tests the assumption?",
      "options": [
        "Visitors correctly identify the game as a mystery from its thumbnail.",
        "Target mystery players complete a short conflicting-testimony case and voluntarily discuss or revisit their conclusions.",
        "The developers estimate how many suspects they can animate this month.",
        "A survey reports which color palette looks most like a mystery.",
        "A store query finds that several successful mysteries feature museums."
      ],
      "correct": [
        1
      ],
      "explanation": "Короткое дело даёт игрокам испытать обещанную работу с противоречиями. Их выводы, обсуждение и добровольный возврат проверяют proposed value напрямую."
    },
    {
      "topic": "Player Motivation",
      "prompt": "Two players read every optional witness file. One wants to understand the world; the other wants every checklist item marked complete. Which interpretation is strongest?",
      "options": [
        "Both are motivated by Competition because they want all files.",
        "Both are motivated by Story because the repeated action is reading.",
        "The group should be segmented only by age before evaluating motive.",
        "The same behavior may reflect Discovery or Completion, so interview players about their goals and context.",
        "Players with different motives cannot share the same audience segment."
      ],
      "correct": [
        3
      ],
      "explanation": "Discovery и Completion могут приводить к одному наблюдаемому действию. Вопрос о цели игрока помогает объяснить, ищет ли он сведения о мире или хочет закрыть коллекцию."
    },
    {
      "topic": "Market Research",
      "prompt": "A detective game competes with a crime podcast for a player's quiet evening of solving a mystery. The team studies a library catalogue to organize evidence. Which terms fit?",
      "options": [
        "The podcast is an indirect competitor, and the catalogue is a reference.",
        "The podcast is a direct competitor, and the catalogue is an indirect competitor.",
        "The podcast is only an anti-reference, and the catalogue is a direct competitor.",
        "The podcast and catalogue are both direct competitors.",
        "The podcast is a reference, and the catalogue is a competing store page."
      ],
      "correct": [
        0
      ],
      "explanation": "Подкаст конкурирует за ту же ситуацию и мотивацию через другой формат, поэтому это indirect competitor. Каталог помогает решить задачу организации улик и работает как reference."
    },
    {
      "topic": "Positioning & USP",
      "prompt": "Select the INCORRECT statement about presenting a detective game.",
      "options": [
        "“Short narrative detective game” gives players a category anchor.",
        "“Suspects remember earlier questions and revise their testimony” can function as a hook.",
        "Useful positioning can include an intended player, core value and meaningful difference.",
        "A USP should matter to players and be credible for the team to deliver.",
        "Listing camera angle and playtime alone establishes the game's complete positioning."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Камера и длительность описывают продукт. Positioning связывает аудиторию, категорию, ценность и существенное отличие среди альтернатив."
    },
    {
      "topic": "MVP & Scope",
      "prompt": "Which build best answers whether challenging conflicting testimony is a rewarding core loop?",
      "options": [
        "A full-quality room to check whether the art pipeline can meet production targets.",
        "A single interactive button to check whether tooltips render correctly.",
        "A rough but complete short case with contradictory statements, a chance to challenge them and a target-player test.",
        "A publicly downloadable teaser designed to create launch interest.",
        "Three finished levels without contradiction choices so that writing quality can be rated first."
      ],
      "correct": [
        2
      ],
      "explanation": "MVP — маленькая законченная проверка core value. Короткое дело даёт игроку найти противоречие, сделать выбор и увидеть ответ. Полировка комнаты отвечает на вопрос production pipeline."
    },
    {
      "topic": "Engagement & Retention",
      "prompt": "On Day 1, 90 users from an original cohort of 300 are active. Total Day-1 activity is 450 users. What is D1 retention?",
      "options": [
        "20%",
        "30%",
        "33.33%",
        "50%",
        "66.67%"
      ],
      "correct": [
        1
      ],
      "explanation": "Для D1 Retention берём только участников исходной группы: 90 ÷ 300 × 100% = 30%. Общие 450 активных игроков — показатель Day-1 DAU."
    },
    {
      "topic": "Revenue Metrics",
      "prompt": "A premium detective game sells 250 copies at the same $8 price. Ten copies are refunded, and platform fees and taxes total $420. Which pair is correct: refund rate; net revenue?",
      "options": [
        "4%; $1,920",
        "4.17%; $1,500",
        "5%; $1,580",
        "4%; $1,500",
        "10%; $1,920"
      ],
      "correct": [
        3
      ],
      "explanation": "Refund Rate = 10 ÷ 250 = 4%. Gross Revenue = 250 × $8 = $2 000. Net Revenue = $2 000 − 10 × $8 − $420 = $1 500."
    },
    {
      "topic": "Business Model",
      "prompt": "A university grant covers a milestone. The game launches on itch.io at a standard price with a temporary 20% reduction. Which statement is correct?",
      "options": [
        "The grant is monetization, and the discount is distribution.",
        "itch.io is funding, and the discount is the game's revenue model.",
        "The launch discount replaces the paid-access model with F2P.",
        "The grant sets the price, and itch.io defines the game's core value.",
        "The grant is funding, itch.io is distribution, and the discount is pricing."
      ],
      "correct": [
        4
      ],
      "explanation": "Грант покрывает разработку, itch.io доставляет продукт игрокам, а скидка меняет цену предложения. Разовый платный доступ по-прежнему описывает premium monetization."
    },
    {
      "topic": "Store Pages",
      "prompt": "Select the INCORRECT statement about preparing the detective game's page.",
      "options": [
        "Visitors can infer the game's real core loop from a broad genre tag alone, so gameplay proof is unnecessary.",
        "A short description should quickly communicate the value to its intended player.",
        "A real screenshot can show how the player compares two statements.",
        "A page should accurately label whether the project is a prototype or a finished release.",
        "The main action should remain easy to find on a narrow screen."
      ],
      "correct": [
        0
      ],
      "explanation": "Вопрос просит INCORRECT. Genre помогает узнавать категорию, а gameplay proof показывает, как именно игрок взаимодействует с уликами и почему этот вариант интересен. Для страницы важны оба слоя."
    },
    {
      "topic": "Partners & Validation",
      "prompt": "A team can afford one short consultation. It needs to know whether the evidence board is readable by new players. Which option is the best fit?",
      "options": [
        "Ask a grant panel to commit to a release date before sending any prototype.",
        "Ask a distributor to approve licensing rights before showing the board.",
        "Ask a UX specialist to review one evidence-board task and share a build plus an observation log.",
        "Ask a music studio to judge how often players buy detective games.",
        "Ask a showcase manager to promise a publishing contract if players complete the task."
      ],
      "correct": [
        2
      ],
      "explanation": "Запрос относится к читаемости интерфейса, поэтому UX specialist — подходящий partner. Build и наблюдения позволяют дать обратную связь о конкретном шаге."
    },
    {
      "topic": "F2P Revenue Metrics",
      "prompt": "During one month, a game has 2,000 eligible active users, 100 unique payers and $1,500 revenue. It records 4,000 installs across channels. Which statements are justified?",
      "options": [
        "Monthly payer conversion is 5%.",
        "Monthly payer conversion is 2.5%.",
        "Monthly ARPU is $0.75.",
        "Monthly ARPU is $15.",
        "The data establishes D7 retention.",
        "Monthly ARPPU is $15."
      ],
      "correct": [
        0,
        2,
        5
      ],
      "explanation": "Payer Conversion = 100 ÷ 2 000 = 5%. ARPU = $1 500 ÷ 2 000 = $0.75. ARPPU = $1 500 ÷ 100 = $15. Installs не заменяют eligible active users, а retention требует Day-0 cohort и наблюдения за возвратом."
    },
    {
      "topic": "Promotion & Community",
      "prompt": "A museum-mystery clip gets 9,000 views, 9 page visits and no recorded playtest enrolments. Which next checks focus on the earliest weak step?",
      "options": [
        "Declare that visitors dislike the game before checking how many reached the page.",
        "Check whether the post had a clear working route to the playtest page.",
        "Use total video views as the number of people who played.",
        "Replace the clip with a full budget deck for public viewers.",
        "Check whether the clip reached people interested in short mystery games and whether the CTA was visible.",
        "Conclude that a recurring community exists because the clip was served many times."
      ],
      "correct": [
        1,
        4
      ],
      "explanation": "На переходе view → visit дошла лишь малая доля просмотров. Сначала проверяем audience fit, видимость CTA и рабочую ссылку. Данных о качестве игры и повторном участии здесь мало."
    },
    {
      "topic": "Pitch Deck",
      "prompt": "Select the INCORRECT statement(s) about a publisher pitch for a concept-stage game.",
      "options": [
        "A labelled storyboard can explain the intended decision and consequence.",
        "Current state and the next milestone should be distinguishable.",
        "The funding request can specify which milestone it pays for.",
        "The team should present an unfinished storyboard as footage from a playable build.",
        "A readable emailed deck can include contact details and links the recipient can open.",
        "The team's competence makes a model unnecessary when presenting comparable-game sales as a sales forecast."
      ],
      "correct": [
        3,
        5
      ],
      "explanation": "Вопрос просит INCORRECT. Storyboard предъявляют с точным status, а сравнимые игры дают входные данные для отдельной forecast model. Остальные пункты помогают издателю оценить стадию и запрос."
    },
    {
      "topic": "Product Validation",
      "prompt": "A detective team expects players to enjoy disputing testimony but plans a ten-case campaign before testing. Form a testable product hypothesis, define a participant profile and choose the smallest useful experiment with one decision it could change.",
      "explanation": "Проверка должна дать игроку столкнуться с противоречием и объяснить своё решение. Один небольшой случай позволяет получить evidence до производства кампании.",
      "model": "Audience — любители коротких сюжетных расследований, которые обычно играют соло. Need — почувствовать, что они сами раскрыли дело. Proposed Value — в одном деле нужно сопоставлять противоречивые показания и видеть реакцию на обвинение. Return — новые комбинации улик в следующих делах. Riskiest assumption — спор воспринимается как вывод игрока, а не угадывание нужной реплики. Позову тех, кто добровольно проходил похожие mystery games. Дам бумажный сценарий с двумя свидетелями и одним противоречием. Смотрю, находят ли они улику и могут ли объяснить выбор без подсказки. Если часто угадывают, переработаю связь показаний и улик до написания десяти дел.",
      "rubric": [
        "Названы Audience, Need, Proposed Value, Return и риск.",
        "Описан релевантный профиль участников.",
        "Тест даёт игроку одно решение и наблюдаемый критерий.",
        "Результат меняет конкретный scope decision."
      ]
    },
    {
      "topic": "Store Funnel & Pitch",
      "prompt": "A mystery game receives 40,000 impressions, 2,000 visits and 300 new wishlists in one festival week. Some visitors expect a combat game. Calculate visit rate and visit-to-wishlist rate, propose one revision and supply one pitch result with context and a specific request.",
      "explanation": "Показатели считают для одинакового окна. Evidence о неверном ожидании даёт направление правки и следующего небольшого теста.",
      "model": "Visit Rate = 2 000 ÷ 40 000 × 100% = 5%. Visit → Wishlist = 300 ÷ 2 000 × 100% = 15%. В начале трейлера покажу, как игрок сравнивает две реплики и оспаривает показание. В pitch отмечу: «За неделю фестиваля 300 из 2 000 посещений привели к wishlist, то есть 15%». Попрошу встречу для review короткого билда и обсуждения помощи с выпуском.",
      "rubric": [
        "Получено 5% для impression-to-visit.",
        "Получено 15% для visit-to-wishlist.",
        "Правка связана с путаницей насчёт combat.",
        "Включены результат с контекстом и один ask."
      ]
    }
  ],
  [
    {
      "topic": "Product Hypothesis",
      "prompt": "A greenhouse co-op promises calm teamwork under occasional equipment failures. Which first test best challenges that promise?",
      "options": [
        "Ask the developers if the planned garden art feels relaxing.",
        "Compare tags on popular farming games and count their reviews.",
        "Let target friend pairs play one repair event and observe whether they coordinate calmly or become frustrated.",
        "Show several logos and measure which one is remembered.",
        "Time how quickly the physics simulation runs during a failure."
      ],
      "correct": [
        2
      ],
      "explanation": "Нужны реальные действия и реакции целевой аудитории. Пары сами переживают сбой, а команда видит, помогает ли он совместной работе или разрушает обещанный спокойный опыт."
    },
    {
      "topic": "Player Motivation",
      "prompt": "One player decorates the greenhouse to express a personal style. Another decorates it to finish a collection. What should the team infer?",
      "options": [
        "Both players are Socializers because the game supports co-op.",
        "Both are motivated by Power because decorating adds items.",
        "Different motives require unrelated games with different loops.",
        "Collection progress is the best proxy for both motives.",
        "The same action can serve Design for one player and Completion for another."
      ],
      "correct": [
        4
      ],
      "explanation": "В Quantic Foundry Design связан с самовыражением, а Completion — со стремлением собрать или закончить всё. Одна и та же декорация может служить разным мотивам."
    },
    {
      "topic": "Market Research",
      "prompt": "A greenhouse co-op team has strong interface skills, little animation capacity, an unserved demand for quiet co-op, and intense competition for launch visibility. Which SWOT mapping fits?",
      "options": [
        "Interface skills = O, animation capacity = T, demand = S, launch competition = W.",
        "Interface skills = S, animation capacity = W, demand = O, launch competition = T.",
        "Interface skills = T, animation capacity = O, demand = W, launch competition = S.",
        "Interface skills = W, animation capacity = S, demand = T, launch competition = O.",
        "Interface skills and demand are S, while animation capacity and launch competition are both T."
      ],
      "correct": [
        1
      ],
      "explanation": "S/W описывают внутренние свойства команды или проекта. O/T — внешние условия. Умение делать интерфейсы помогает, ограничение анимации мешает, неудовлетворённый спрос даёт возможность, конкуренция за видимость создаёт угрозу."
    },
    {
      "topic": "Positioning & USP",
      "prompt": "Select the INCORRECT statement about a greenhouse co-op's message.",
      "options": [
        "“The most charming game ever” establishes the full positioning because it communicates tone.",
        "“Cozy co-op management” can anchor the category.",
        "A sudden irrigation failure can make a concrete hook if shown clearly.",
        "Positioning can identify friend pairs, a familiar category and the value of calm coordination.",
        "A credible USP should be visible in the pitch or early gameplay."
      ],
      "correct": [
        0
      ],
      "explanation": "Вопрос просит INCORRECT. Общая эмоциональная фраза может работать как slogan. Полный positioning определяет intended player, category, core value и difference."
    },
    {
      "topic": "MVP & Scope",
      "prompt": "A producer asks for one greenhouse room at final art, audio and interface quality to measure how much work future rooms will take. Which artifact fits?",
      "options": [
        "An MVP built to test demand for the core value.",
        "A low-fidelity prototype of a single valve control.",
        "A launch demo prepared mainly to generate public visibility.",
        "A vertical slice that represents the target quality and tests the pipeline.",
        "An alpha build including almost all planned features."
      ],
      "correct": [
        3
      ],
      "explanation": "Формулировка target quality + production pipeline указывает на vertical slice. Один законченный образец показывает качество и стоимость последующих комнат."
    },
    {
      "topic": "Engagement & Retention",
      "prompt": "Fifty active players log 80 sessions and 1,200 minutes on the same day. What are average daily playtime per active player and average session length?",
      "options": [
        "15 min; 24 min",
        "24 min; 30 min",
        "24 min; 15 min",
        "20 min; 24 min",
        "15 min; 20 min"
      ],
      "correct": [
        2
      ],
      "explanation": "Daily Playtime = 1 200 ÷ 50 = 24 минуты на активного игрока. Average Session Length = 1 200 ÷ 80 = 15 минут на сессию."
    },
    {
      "topic": "Revenue Metrics",
      "prompt": "An expansion has 60 buyers among 300 eligible base-game owners. Another 100 base owners could not buy the expansion in the measured window. DLC revenue is $480. Which pair is correct: attach rate; add-on revenue per eligible owner?",
      "options": [
        "15%; $8",
        "20%; $8",
        "15%; $1.20",
        "20%; $1.60",
        "60%; $1.60"
      ],
      "correct": [
        3
      ],
      "explanation": "DLC Attach Rate = 60 ÷ 300 = 20%. Add-on Revenue per Owner = $480 ÷ 300 = $1.60. Eligible означает, что владелец мог купить DLC в том же окне."
    },
    {
      "topic": "Business Model",
      "prompt": "A greenhouse game uses internal savings, charges a one-time base price plus optional paid expansions, and is sold through Steam. Which statement is correct?",
      "options": [
        "Savings are self-funding, paid base plus expansions is paymium, and Steam is distribution.",
        "Savings are pricing, expansions are a release route, and Steam funds development.",
        "Savings are monetization, paid expansions are funding, and Steam is paymium.",
        "Paid base plus expansions defines distribution, and Steam is a pricing tier.",
        "The optional expansion makes the base game a subscription."
      ],
      "correct": [
        0
      ],
      "explanation": "Self-funding описывает источник денег на разработку. Платная база плюс платный дополнительный контент — Paymium. Steam — канал Distribution."
    },
    {
      "topic": "Store Pages",
      "prompt": "Select the INCORRECT statement about a greenhouse prototype on itch.io.",
      "options": [
        "A draft should make the co-op activity and original twist quickly understandable.",
        "Accurate status and platform metadata help players choose a compatible build.",
        "A playable prototype must have five gameplay screenshots to meet itch.io's same minimum as Steam.",
        "The Theme Editor can adapt colors and layout to suit the game's tone.",
        "A public page can provide a download action for a prototype."
      ],
      "correct": [
        2
      ],
      "explanation": "Вопрос просит INCORRECT. Не менее пяти реальных gameplay screenshots требует Steam. Для itch.io в конспекте 3–5 изображений — рекомендация, а редактируемая тема помогает подаче."
    },
    {
      "topic": "Partners & Validation",
      "prompt": "A team wants funding to produce a final-quality sample in eight weeks. Which first step fits a grant application?",
      "options": [
        "Treat a grant as automatically available to any project with a game jam submission.",
        "Check eligibility and terms, then link the requested costs to a named milestone and date.",
        "Send the same budget to every fund without checking what development expenses it supports.",
        "Offer royalties before finding out whether the programme asks for them.",
        "Submit an estimate without a deliverable so that the team can keep scope flexible."
      ],
      "correct": [
        1
      ],
      "explanation": "Grant оценивают по eligibility и terms. Сумму обосновывают через use of funds: какой deliverable появится к конкретному milestone и какие расходы нужны для его выполнения."
    },
    {
      "topic": "Advertising Metrics",
      "prompt": "On the same day, 400 active players generate 8,000 ad impressions and $40 ad revenue. Which statements are justified?",
      "options": [
        "eCPM is $5.",
        "Each unique player generated exactly 20 impressions.",
        "Average impressions per DAU is 20.",
        "Ad ARPDAU is $5.",
        "Ad ARPDAU is $0.10.",
        "The figures establish the next day's retention."
      ],
      "correct": [
        0,
        2,
        4
      ],
      "explanation": "eCPM = $40 ÷ 8 000 × 1 000 = $5. Impressions ÷ DAU = 8 000 ÷ 400 = 20 в среднем. Ad ARPDAU = $40 ÷ 400 = $0.10. Среднее не говорит, сколько показов увидел каждый человек."
    },
    {
      "topic": "Promotion & Community",
      "prompt": "The team has a playable demo and can moderate one channel. Which signals or conditions support choosing a channel and building a community?",
      "options": [
        "High member count is enough even when self-promotion is prohibited.",
        "Recent posts show discussion of comparable games and similar clips.",
        "One large spike in impressions establishes an active community.",
        "The channel permits the post and gives players a clear route to the demo.",
        "A volunteer's account can be counted as retention from demo downloads without cohort data.",
        "Players repeatedly share strategies and return for subsequent playtests."
      ],
      "correct": [
        1,
        3,
        5
      ],
      "explanation": "Channel fit требует совпадения аудитории и формата, разрешения и полезного следующего шага. Повторяемый обмен стратегиями и участие в плейтестах показывают признаки community."
    },
    {
      "topic": "Pitch Deck",
      "prompt": "Select the INCORRECT statement(s) about presenting a greenhouse game to players and a potential publisher.",
      "options": [
        "The public pitch should end with a detailed project funding ask instead of a player action.",
        "Both audiences can benefit from seeing the core interaction early.",
        "A publisher may ask which work is left before the next milestone.",
        "The public pitch can mention where an available demo can be played.",
        "A business deck can omit the stage because clear artwork proves that a release build exists.",
        "A funding request should make the currency, period and intended milestone clear."
      ],
      "correct": [
        0,
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Public pitch заканчивается подходящим player CTA. Publisher pitch явно обозначает stage, потому что графика сама по себе не показывает готовность билда."
    },
    {
      "topic": "Product Validation",
      "prompt": "A greenhouse team believes quiet co-op players enjoy recovering from minor failures, but roof damage may feel too stressful. State a product hypothesis, participant profile, smallest test, and one scope decision based on the result.",
      "explanation": "Гипотеза должна перевести слово «спокойно» в наблюдаемое поведение и связать результат с промежуточным решением о темпе или карте.",
      "model": "Audience — пары, которые играют в короткие cozy co-op после работы. Need — спокойно пообщаться и вместе решить небольшую задачу. Proposed Value — за смену игроки ухаживают за теплицей и делят простые ремонтные задачи. Return — другие сочетания растений и поломок. Риск: внезапный ущерб вызывает слишком сильный стресс. Позову пары, регулярно играющие в спокойные кооперативы, и дам один greybox-отсек с одной видимой поломкой и понятным способом восстановления. Запишу, договариваются ли они спокойно, где спешат и хотят ли повторить. Если сбой ломает тон, сначала уменьшу последствия и отложу разработку новых аварий.",
      "rubric": [
        "Есть Audience, Need, Proposed Value, Return и риск.",
        "Участники подходят по мотивации и play context.",
        "Минимальная сцена и критерии наблюдения сформулированы.",
        "Названо конкретное следствие для scope."
      ]
    },
    {
      "topic": "Store Funnel & Pitch",
      "prompt": "In a weekend showcase, a greenhouse game records 30,000 impressions, 900 visits and 90 new wishlists. Some people think it is solo. Calculate visit rate and visit-to-wishlist rate, propose one page revision, and give a contextual pitch result and a specific request.",
      "explanation": "У visitor conversion база — люди на странице. Правка должна показать совместное действие и дать аудитории более точное ожидание.",
      "model": "Visit Rate = 900 ÷ 30 000 × 100% = 3%. Visit → Wishlist = 90 ÷ 900 × 100% = 10%. Первым геймплейным кадром покажу двух игроков, которые одновременно выполняют разные части ремонта. В pitch скажу: «За выходные показа 90 из 900 посетителей добавили игру в wishlist». Попрошу встречу по возможной поддержке выпуска после просмотра текущего демо.",
      "rubric": [
        "Приведён Visit Rate 3%.",
        "Приведён Visit → Wishlist 10%.",
        "Правка помогает распознать co-op.",
        "Подан результат с периодом и одна конкретная просьба."
      ]
    }
  ],
  [
    {
      "topic": "Product Hypothesis",
      "prompt": "A mountain logistics game promises that rerouting a supply convoy under weather pressure feels satisfying. Which first experiment best tests the riskiest product assumption?",
      "options": [
        "Let target players solve one weather interruption with a real trade-off and observe whether they voluntarily attempt a new route.",
        "Poll the team about which truck model suits the setting.",
        "Compare thumbnail click rates to select the fastest-loading image.",
        "Find another game with weather and reuse its review count as a demand estimate.",
        "Measure how quickly a scripted convoy reroutes with every decision automated."
      ],
      "correct": [
        0
      ],
      "explanation": "Одна ситуация с последствиями позволяет проверить, приносит ли решение ценность игрокам. Добровольная повторная попытка и объяснение выбора информативнее внутренних оценок и автоматического benchmark."
    },
    {
      "topic": "Player Motivation",
      "prompt": "A player studies weather charts to find system patterns. A teammate uses the same charts to coordinate with friends. Which research conclusion is most defensible?",
      "options": [
        "Each screen can support only one motivation, so one of the reports is mistaken.",
        "Both players are driven by Power because they use the same feature.",
        "The feature may support Discovery or Strategy as well as Social or Teamwork, depending on player goals and context.",
        "Both players must be assigned to one fixed Bartle type for all games.",
        "Using a chart proves that both players want a competitive leaderboard."
      ],
      "correct": [
        2
      ],
      "explanation": "Модель зависит от задачи исследования. Quantic Foundry помогает назвать Discovery или Strategy, а Yee — Teamwork. Одинаковое действие может обслуживать одновременно несколько мотивов."
    },
    {
      "topic": "Market Research",
      "prompt": "A PC mountain logistics game shares tactical route planning and its target players with another PC trucking sim. A sports broadcast inspires the team's way of showing live conditions. Which classification is best?",
      "options": [
        "Both are direct competitors because both use updates about changing conditions.",
        "The trucking sim is an anti-reference, and the broadcast is an indirect competitor.",
        "The broadcast is a direct competitor because it appears on a screen.",
        "The trucking sim is a direct competitor, and the broadcast is a presentation reference.",
        "The trucking sim is indirect because the vehicles look different, and the broadcast is a direct competitor."
      ],
      "correct": [
        3
      ],
      "explanation": "Общая аудитория и близкое обещание делают trucking sim прямым конкурентом. Трансляцию команда изучает ради конкретного презентационного решения — как передавать меняющиеся условия."
    },
    {
      "topic": "Positioning & USP",
      "prompt": "Select the INCORRECT statement about a mountain logistics game's message.",
      "options": [
        "“A tactical convoy management game” can make the category recognizable.",
        "A memorable slogan alone establishes the intended audience, value and reason to prefer the game.",
        "A live clip of a route collapsing can work as a hook.",
        "The same feature can appear as both a hook and part of a USP if it plays a different role in each context.",
        "A complete positioning statement can link a target player, category, value and difference."
      ],
      "correct": [
        1
      ],
      "explanation": "Вопрос просит INCORRECT. Slogan передаёт тон или запоминающуюся фразу. Positioning задаёт продуктовую рамку, включая кому это нужно и почему этот опыт выделяется среди альтернатив."
    },
    {
      "topic": "MVP & Scope",
      "prompt": "For the next playtest, which task should the team prioritize using the validation value × cost matrix?",
      "options": [
        "High-cost cinematic polish with little relevance to the route choice.",
        "New vehicle skins that are cheap but add no information about the risk.",
        "A second content pipeline before the first route is playable.",
        "A high-cost multiplayer backend before checking whether the planning decision has value.",
        "A low-cost paper scenario that exposes a crucial weather-versus-time trade-off."
      ],
      "correct": [
        4
      ],
      "explanation": "Матрица ставит первым high validation value + low cost. Бумажная развилка быстро показывает, считывают ли игроки важный компромисс, до затрат на backend, контент и полировку."
    },
    {
      "topic": "Engagement & Retention",
      "prompt": "At the start of a month there are 600 active subscribers. Sixty cancel and 90 new subscribers join. What are subscriber churn and the ending subscriber count?",
      "options": [
        "10%; 690",
        "9.52%; 630",
        "15%; 630",
        "10%; 630",
        "6.67%; 540"
      ],
      "correct": [
        3
      ],
      "explanation": "Subscriber Churn = 60 ÷ 600 = 10%. Ending Subscribers = 600 − 60 + 90 = 630. Для churn база берётся на начало периода."
    },
    {
      "topic": "Revenue Metrics",
      "prompt": "A game has 5,000 prelaunch wishlists and assumes 12% of that cohort will buy in launch week. Every forecast sale is at $20 after discounts. Which pair is correct: forecast units; forecast gross revenue?",
      "options": [
        "600; $12,000",
        "600; $10,560",
        "500; $10,000",
        "4,400; $88,000",
        "5,000; $100,000"
      ],
      "correct": [
        0
      ],
      "explanation": "Forecast Units = 5 000 × 12% = 600. Gross Revenue в заданном сценарии = 600 × $20 = $12 000. Число зависит от assumed conversion и ещё не учитывает возвраты, комиссии и налоги."
    },
    {
      "topic": "Business Model",
      "prompt": "A team uses a milestone grant, asks players to pay monthly for access, and distributes directly through its own website. Which statement fits?",
      "options": [
        "The grant is distribution, the website is pricing, and the subscription is funding.",
        "All three decisions describe how the project receives development funding.",
        "The grant is funding, the recurring payment is monetization, and the website is direct distribution.",
        "Recurring payment is a one-time premium model because users pay for access.",
        "Direct distribution requires a traditional storefront to intermediate the download."
      ],
      "correct": [
        2
      ],
      "explanation": "Грант финансирует milestone. Recurring payment — Subscription Monetization. Собственный сайт, через который игрок получает игру, — direct distribution."
    },
    {
      "topic": "Store Pages",
      "prompt": "Select the INCORRECT statement about a store page for the convoy game.",
      "options": [
        "A “Coming Soon” message can set accurate expectations about release status.",
        "A title and readable artwork help the listing communicate at small sizes.",
        "A short gameplay clip can show the weather interruption and the player's response.",
        "A Steam page and an itch.io page require the same single cover format.",
        "The description can provide supported controls and practical requirements."
      ],
      "correct": [
        3
      ],
      "explanation": "Вопрос просит INCORRECT. Steam использует несколько capsule formats. На itch.io в каталоге центральная картинка — cover, рекомендуемые пропорции 315:250."
    },
    {
      "topic": "Partners & Validation",
      "prompt": "A team attends a showcase with a rough build and wants feedback on one route decision. Which plan fits the goal?",
      "options": [
        "Ask every contact for a publishing advance before showing any material.",
        "Use the event only to count foot traffic, even if nobody tries the build.",
        "Skip contact notes because informal feedback is never useful evidence.",
        "Ask each visitor to design a complete replacement for the core loop.",
        "Give a short introduction, show the route decision, ask one focused question and log the response and next action."
      ],
      "correct": [
        4
      ],
      "explanation": "Выставка полезна для одной понятной цели. Короткое представление, игровой пример, фокусный вопрос и notes позволяют превратить разговор в follow-up или следующий тест."
    },
    {
      "topic": "Acquisition Metrics",
      "prompt": "A campaign costs $1,000 and receives 500 attributed installs plus 200 organic installs. Attributed revenue is $800 by D30. Which statements are justified?",
      "options": [
        "CPI is about $1.43 because all installs belong in the denominator.",
        "CPI is $2 per attributed install.",
        "D30 ROAS is 125%.",
        "D30 ROAS is 80%.",
        "Observed D30 revenue per attributed user is $1.60.",
        "The campaign has been proven unprofitable over the users' entire lifetime."
      ],
      "correct": [
        1,
        3,
        4
      ],
      "explanation": "CPI = $1 000 ÷ 500 = $2. D30 ROAS = $800 ÷ $1 000 = 80%. Observed D30 LTV = $800 ÷ 500 = $1.60. Organic installs остаются вне расчёта кампании, а D30 ограничивает период измерения."
    },
    {
      "topic": "Promotion & Community",
      "prompt": "A team wants to test whether an avalanche opening attracts more relevant store visits than a road-closure opening. Which choices support the test?",
      "options": [
        "Show the same destination and CTA for both versions.",
        "Change both the opening and community to maximize reach before measuring.",
        "Define the same observation window and track visits associated with each version.",
        "Compare unrelated platform totals without tracking each clip.",
        "Treat missing visit data for one version as zero to compute a lift.",
        "Claim that more impressions alone prove more community engagement."
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "В A/B-проверке меняется opening. Общие destination, CTA и observation window плюс учёт переходов по каждой версии помогают проверить его вклад."
    },
    {
      "topic": "Pitch Deck",
      "prompt": "Select the INCORRECT statement(s) about choosing what to show a player and a funding partner.",
      "options": [
        "An available demo can be the public pitch's clear CTA.",
        "When contacting a funding partner, an unsupported claim of guaranteed future sales is stronger than a measured pilot result.",
        "A business pitch can explain who will play, what exists and what is left to build.",
        "A labelled concept sketch is appropriate when the team has only a concept.",
        "A deck for independent reading can omit context and working links because the pitch is usually delivered live.",
        "A milestone can specify a deliverable, date and completion criterion."
      ],
      "correct": [
        1,
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Измеренное наблюдение с контекстом — evidence. Гарантия продаж без оснований им не является. Standalone deck должен читаться без выступающего, а ссылки должны открываться у получателя."
    },
    {
      "topic": "Product Validation",
      "prompt": "A small team expects tactical PC players to enjoy rerouting convoys after storms. It plans six regions, but early feedback suggests failures may feel arbitrary. Write a product hypothesis, one participant profile, the smallest useful test and a resulting scope decision.",
      "explanation": "Сфокусируйся на одном сравнении маршрутов и измеримом поведении. Неясная случайность и интересный trade-off требуют разных изменений в дизайне.",
      "model": "Audience — любители тактических PC-игр, которым нравятся короткие задачи на планирование. Need — принимать осмысленные решения под меняющимися условиями. Proposed Value — менять маршрут каравана по читаемым сигналам погоды. Return — новые сочетания маршрутов и возможность улучшать план. Риск: шторм воспринимается как произвольное наказание. Дам подходящим игрокам одну бумажную карту с прогнозом, коротким рискованным и длинным безопасным маршрутом. Попрошу выбрать и объяснить обмен времени на риск. Если прогноз игнорируют или неправильно интерпретируют, переделаю его подачу до разработки шести регионов.",
      "rubric": [
        "Названы четыре компонента гипотезы и конкретный риск.",
        "Характеристика участников связана с мотивацией и контекстом.",
        "Предложен дешёвый тест с наблюдаемым критерием.",
        "Задан результат, который меняет решение по scope."
      ]
    },
    {
      "topic": "Store Funnel & Pitch",
      "prompt": "A PC convoy game gets 80,000 impressions, 2,000 visits and 160 new wishlists in the same week. Readers think it is a realistic driving sim rather than a tactical routing game. Calculate both funnel rates, suggest one evidence-led page revision, and give a contextual result and a concrete publisher request.",
      "explanation": "Считать нужно переход на страницу и переход со страницы в wishlist. Прямая правка должна показать тактический выбор и его последствия.",
      "model": "Visit Rate = 2 000 ÷ 80 000 × 100% = 2.5%. Visit → Wishlist = 160 ÷ 2 000 × 100% = 8%. Поставлю в начало трейлера карту, выбор двух маршрутов и видимые последствия погоды. В pitch отмечу: «За неделю 160 из 2 000 посещений привели к wishlist, то есть 8%». Попрошу встречу для review текущего прототипа и обсуждения поддержки следующего milestone.",
      "rubric": [
        "Получено 2.5% для visits ÷ impressions.",
        "Получено 8% для wishlists ÷ visits.",
        "Правка опирается на ошибочное ожидание игроков.",
        "Результат дан с периодом, request сформулирован конкретно."
      ]
    }
  ],
  [
    {
      "topic": "Playtime & Sessions",
      "prompt": "During one day, 1,800 unique users generate 4,500 sessions and 67,500 minutes of play. Which pair is correct: daily playtime per active user; average session length?",
      "options": [
        "15 min; 37.5 min",
        "2.5 min; 15 min",
        "37.5 min; 2.5 min",
        "37.5 min; 15 min",
        "45 min; 15 min"
      ],
      "correct": [
        3
      ],
      "explanation": "Daily Playtime = 67 500 ÷ 1 800 = 37,5 минуты. Average Session Length = 67 500 ÷ 4 500 = 15 минут. 2,5 — это число сессий на активного игрока."
    },
    {
      "topic": "Retention",
      "prompt": "A Day-0 cohort has 750 users. On Day 1, 240 members return; total DAU that day is 1,200. What is D1 retention?",
      "options": [
        "32%",
        "20%",
        "20.83%",
        "62.5%",
        "24%"
      ],
      "correct": [
        0
      ],
      "explanation": "D1 Retention = 240 ÷ 750 = 32%. В знаменателе размер исходной когорты, а 1 200 — общая активность дня."
    },
    {
      "topic": "Payer Conversion",
      "prompt": "A measured month has 9,000 active users, 450 unique payers and $10,800 in revenue. Which combination is correct: payer conversion; ARPU; ARPPU?",
      "options": [
        "5%; $24; $1.20",
        "4%; $1.20; $24",
        "5%; $1.25; $24",
        "4%; $24; $1.20",
        "5%; $1.20; $24"
      ],
      "correct": [
        4
      ],
      "explanation": "Payer Conversion = 450 ÷ 9 000 = 5%. ARPU = $10 800 ÷ 9 000 = $1.20. ARPPU = $10 800 ÷ 450 = $24."
    },
    {
      "topic": "Paid Acquisition",
      "prompt": "A campaign spends $3,600, produces 1,800 attributed installs and earns $2,700 attributed revenue by D30. Which interpretation is justified?",
      "options": [
        "CPI is $1.50 and D30 ROAS is 75%.",
        "CPI is $2 and D30 revenue covers 75% of acquisition spend.",
        "CPI is $2 and D30 ROAS proves lifetime profitability.",
        "CPI is $2.70 and D30 revenue covers 133.33% of spend.",
        "CPI is $2 and D30 ROAS is 50%."
      ],
      "correct": [
        1
      ],
      "explanation": "CPI = $3 600 ÷ 1 800 = $2. D30 ROAS = $2 700 ÷ $3 600 = 75%. Долгосрочная окупаемость требует более длинного окна и других затрат."
    },
    {
      "topic": "Advertising",
      "prompt": "An ad placement earns $720 from 240,000 impressions. Which eCPM should the team report?",
      "options": [
        "$0.003 per 1,000 impressions",
        "$0.30 per 1,000 impressions",
        "$3 per 1,000 impressions",
        "$30 per 1,000 impressions",
        "$333.33 per 1,000 impressions"
      ],
      "correct": [
        2
      ],
      "explanation": "eCPM = $720 ÷ 240 000 × 1 000 = $3 за тысячу показов."
    },
    {
      "topic": "Subscriber Churn",
      "prompt": "A month starts with 1,600 subscribers. During the month 144 cancel and 240 new subscribers join. What is subscriber churn?",
      "options": [
        "8.49%",
        "6%",
        "15%",
        "9%",
        "5.66%"
      ],
      "correct": [
        3
      ],
      "explanation": "Subscriber Churn = 144 ÷ 1 600 = 9%. Используем базу на начало месяца. Новые подписчики влияют на итоговую базу."
    },
    {
      "topic": "Premium Sales",
      "prompt": "A report lists 2,000 paid copies, $36,000 gross sales and 120 refunded copies. Paid copies include later refunds. What are ASP and unit refund rate?",
      "options": [
        "$18 and 6%",
        "$19.15 and 6.38%",
        "$18 and 6.38%",
        "$19.15 and 6%",
        "$16.92 and 6%"
      ],
      "correct": [
        0
      ],
      "explanation": "ASP = $36 000 ÷ 2 000 = $18. Refund Rate = 120 ÷ 2 000 = 6%. В обоих случаях исходные paid units включают будущие возвраты."
    },
    {
      "topic": "Funding, Distribution & Monetization",
      "prompt": "A university grant covers a prototype. The team sells lifetime access through itch.io for $14. Which classification is correct?",
      "options": [
        "The grant is distribution and itch.io is monetization.",
        "The grant is monetization and permanent access is only a platform choice.",
        "The grant is funding, itch.io is distribution, and one-time paid access is monetization.",
        "Itch.io funds development and $14 identifies the release channel.",
        "The grant determines pricing and lifetime access is a subscription."
      ],
      "correct": [
        2
      ],
      "explanation": "Grant — источник Funding. itch.io — Distribution. За доступ платят один раз, это Premium Monetization. $14 — размер цены."
    },
    {
      "topic": "Store Page Assets",
      "prompt": "Select the INCORRECT statement about a store page for a concept-stage project.",
      "options": [
        "A labelled storyboard can illustrate the intended player action.",
        "Accurate tags help set expectations.",
        "A short animation may clarify an interaction hard to show in a still.",
        "The project status should tell visitors whether a build exists.",
        "A concept image can serve as gameplay proof whenever the final art is intended to look the same."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Concept art показывает намерение команды. Gameplay proof показывает реально работающую механику или интерфейс, поэтому совпадение art style этого требования не выполняет."
    },
    {
      "topic": "Promotion Funnel",
      "prompt": "A post records 10,000 views, 20 store visits and no measured downloads. What conclusion is best supported?",
      "options": [
        "The core loop is unappealing to everyone who watched.",
        "Inspect the path from the post to the page and check attribution before explaining the zero downloads.",
        "All 20 visitors attempted to install the build.",
        "The store page is clearly effective because the post had a high view count.",
        "The results prove that changing the posting frequency will fix downloads."
      ],
      "correct": [
        1
      ],
      "explanation": "Переходы составляют 20 ÷ 10 000 = 0,2%. Сначала проверяем ссылку, CTA и измерение переходов. Эти счётчики не объясняют причину и не измеряют реакцию на геймплей."
    },
    {
      "topic": "Interpreting Tests",
      "prompt": "A team changes thumbnail, posting time and target community. The new post attracts more qualified page visits. Which claim is most defensible?",
      "options": [
        "The new thumbnail caused the increase because it was shown first.",
        "The new community by itself caused the improvement.",
        "Without random assignment the result has no planning value at all.",
        "The new package did better in the measured window, and the contribution of each change needs follow-up.",
        "The destination proves the source of the improvement because it stayed fixed."
      ],
      "correct": [
        3
      ],
      "explanation": "Улучшение относится ко всей комбинации изменений в наблюдаемом окне. Следующий тест может изолировать thumbnail, если оставить другие условия сопоставимыми."
    },
    {
      "topic": "Partner Fit",
      "prompt": "A near-complete game needs audio accessibility review. One specialist has relevant accessibility work; an available fund supports only early concept research. What is the best next step?",
      "options": [
        "Ask the fund to approve the work before checking eligibility.",
        "Ask both for the same general publishing contract.",
        "Discuss scope, capability and cost with the specialist.",
        "Wait until release before defining the accessibility need.",
        "Assume that any external partner can provide the same service."
      ],
      "correct": [
        2
      ],
      "explanation": "Работа определена и стадия поздняя. У специалиста есть подходящий опыт, а eligibility фонда не совпадает со стадией проекта. В запросе к специалисту укажи задачу, сроки и ожидаемый результат."
    },
    {
      "topic": "Validation Evidence",
      "prompt": "Eight readers see a draft page. Six can name the core action, but four expect a multiplayer mode the team does not plan. What follows most directly?",
      "options": [
        "Clarify supported modes and retest expectations with new readers.",
        "Treat six correct answers as a 75% sales conversion estimate.",
        "Add multiplayer before interviewing anyone else.",
        "Use the six answers as proof of good gameplay controls.",
        "Report the page as fully validated because most readers name the action."
      ],
      "correct": [
        0
      ],
      "explanation": "Comprehension основного действия и точность ожиданий — разные признаки. Укажи режимы и проверь с новыми участниками, ушло ли ложное ожидание multiplayer."
    },
    {
      "topic": "Pitch Materials",
      "prompt": "Select the INCORRECT statement about a public showcase and an emailed publisher deck.",
      "options": [
        "A public showcase can prioritize player activity and one suitable next action.",
        "An emailed deck can provide context the live speaker would otherwise supply.",
        "A publisher deck can state current scope and a focused support request.",
        "Production details can be linked for later review.",
        "A live deck is ready to email whenever it looks good on the projector."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Внешний вид слайдов не гарантирует самостоятельную понятность. В reading deck нужны контекст, рабочие ссылки и ясный ask."
    },
    {
      "topic": "First Contact",
      "prompt": "A concept team wants a review of its route-choice idea. What closing request fits its stage?",
      "options": [
        "Approve our release and allocate a marketing budget.",
        "Could we schedule 15 minutes of concept feedback on the route choice? Here is the labelled storyboard.",
        "Offer a porting estimate based on our written concept alone.",
        "Please use festival attendance to estimate our launch sales.",
        "Please agree to publish the game before reviewing the concept."
      ],
      "correct": [
        1
      ],
      "explanation": "Focused concept review соответствует материалу и стадии. Запрос на один следующий шаг и доступный storyboard дают получателю понятный объём работы."
    },
    {
      "topic": "Monthly Monetization",
      "prompt": "The game has 6,000 monthly active users, 300 unique payers and $9,000 monthly revenue. Which statements are correct?",
      "options": [
        "ARPU is $1.50.",
        "Payer conversion is 2.5%.",
        "ARPPU is $30.",
        "ARPU is $30.",
        "ARPPU is $1.50.",
        "Payer conversion is 5%."
      ],
      "correct": [
        0,
        2,
        5
      ],
      "explanation": "ARPU = $9 000 ÷ 6 000 = $1.50. ARPPU = $9 000 ÷ 300 = $30. Payer Conversion = 300 ÷ 6 000 = 5%."
    },
    {
      "topic": "DLC Metrics",
      "prompt": "Of 2,500 eligible base-game owners, 500 buy the expansion. DLC revenue is $7,500 and daily active users are 1,000. Select all correct statements.",
      "options": [
        "The attach rate is 50%.",
        "Add-on revenue per eligible owner is $15.",
        "The attach rate is 25%.",
        "Add-on revenue per eligible owner is $3.",
        "The DLC attach rate is 20%.",
        "DLC revenue establishes base-game ASP."
      ],
      "correct": [
        3,
        4
      ],
      "explanation": "Attach Rate = 500 ÷ 2 500 = 20%. Add-on Revenue per Eligible Owner = $7 500 ÷ 2 500 = $3. DAU и число покупателей DLC не являются знаменателем этих двух метрик."
    },
    {
      "topic": "Observed LTV",
      "prompt": "A paid cohort of 600 users earns $1,800 by D30 on $1,200 acquisition spend. Select the INCORRECT interpretation(s).",
      "options": [
        "Observed D30 cohort LTV is $3 per acquired user.",
        "Observed D30 cohort LTV is $5 after adding acquisition spend.",
        "D30 ROAS guarantees the final lifetime profitability of the cohort.",
        "D30 ROAS is 150%.",
        "Users who have not paid remain in the LTV denominator.",
        "Full profitability may involve costs outside acquisition spend."
      ],
      "correct": [
        1,
        2
      ],
      "explanation": "Вопрос просит INCORRECT. Observed LTV = $1 800 ÷ 600 = $3. ROAS = $1 800 ÷ $1 200 = 150%. UA Spend не прибавляется к доходу, а D30 ROAS не гарантирует итоговую прибыль."
    },
    {
      "topic": "Subscription Model",
      "prompt": "A compact offline game is considering subscription access. Which checks are relevant?",
      "options": [
        "Specify what value renews each billing period.",
        "Treat an initial price survey as evidence of recurring use.",
        "Assume that having no ads creates recurring player value.",
        "Promise frequent updates before estimating their workload.",
        "Check calendar and team capacity for recurring content and support.",
        "Exclude support costs because the game is offline."
      ],
      "correct": [
        0,
        4
      ],
      "explanation": "Subscription требует понятной повторяющейся ценности и ресурсов для поддержки заявленного ритма. Отсутствие рекламы и офлайн-формат сами по себе не ответят, почему игрок продлит доступ."
    },
    {
      "topic": "Store Page Revision",
      "prompt": "Visitors expect racing, but the build is a route-planning puzzle. Which revisions address the mismatch?",
      "options": [
        "Increase the number of broad tags to capture more traffic.",
        "Rewrite the one-liner around planning and trade-offs.",
        "Show a representative clip of map decisions and their consequences.",
        "Correct tags and status to match the available puzzle build.",
        "Move current status below unrelated lore.",
        "Redesign the background before checking the expectation."
      ],
      "correct": [
        1,
        2,
        3
      ],
      "explanation": "Нужны признаки реальной механики в Copy, gameplay proof и Metadata. Узкие релевантные tags помогут привлечь людей, которым подходит головоломка."
    },
    {
      "topic": "Audience & Community",
      "prompt": "Which observations are evidence that a route-planning audience is forming a community?",
      "options": [
        "A one-time trailer view spike comes from an unrelated group.",
        "Players give one another route tips and reply to follow-up questions.",
        "A paid campaign reaches twice as many accounts.",
        "An image receives many impressions in one day.",
        "The team posts weekly while receiving no recurring participation.",
        "Returning participants test the next build and discuss what changed."
      ],
      "correct": [
        1,
        5
      ],
      "explanation": "Повторяющиеся взаимодействия и добровольный возврат к следующему билду показывают community. Охват и частота постов показывают другие этапы пути игрока."
    },
    {
      "topic": "Channel Efficiency",
      "prompt": "Same window: A gets 2,400 views, 96 clicks and 12 sign-ups in 6 team-hours. B gets 1,000 views, 60 clicks and 15 sign-ups in 5 team-hours. Which claims are justified?",
      "options": [
        "B generates 3 sign-ups per team-hour versus A's 2.",
        "A has the higher click/view rate because it has more total clicks.",
        "B's sign-up/click rate is 25% versus A's 12.5%.",
        "The results prove B is permanently superior.",
        "A's sign-up/click rate is 50%.",
        "B's click/view rate is 6% versus A's 4%."
      ],
      "correct": [
        0,
        2,
        5
      ],
      "explanation": "Sign-ups/hour: A 12 ÷ 6 = 2, B 15 ÷ 5 = 3. Sign-up/click: A 12 ÷ 96 = 12,5%, B 15 ÷ 60 = 25%. Click/view: 4% у A и 6% у B. Это сравнение одного окна."
    },
    {
      "topic": "Exhibition Follow-up",
      "prompt": "After a meeting, a partner requests the one-pager by Friday. Which actions make a useful follow-up?",
      "options": [
        "Send all raw assets even if they were not requested.",
        "Reference the meeting and send the promised one-pager.",
        "Record a polite compliment as confirmed funding.",
        "Record who will send the material and the agreed date.",
        "Replace the material with a generic promotional message.",
        "Treat every business card as an active negotiation."
      ],
      "correct": [
        1,
        3
      ],
      "explanation": "Полезный follow-up продолжает конкретный разговор. В записях фиксируем материал, ответственного и дату, а в сообщении отправляем то, что обещали."
    },
    {
      "topic": "Validation Design",
      "prompt": "Which actions support a fair comparison of comprehension across two versions of a page?",
      "options": [
        "Define success before testing either version.",
        "Explain the intended answer before readers see the page.",
        "Use neutral wording and comparable conditions.",
        "Treat unavailable metrics as measured zero.",
        "Record which version was shown and whether participants needed a hint.",
        "Move the criterion after observing which responses were common."
      ],
      "correct": [
        0,
        2,
        4
      ],
      "explanation": "Критерий задаётся заранее. Нейтральное задание и сопоставимые условия дают смысл сравнению, а запись версии и подсказок позволяет отличить unaided comprehension от подсказанного ответа."
    },
    {
      "topic": "Production Readiness",
      "prompt": "A publisher challenges the feasibility of a roadmap. Which additions address that concern?",
      "options": [
        "Add more concept art while keeping the delivery assumptions implicit.",
        "Remove risk information from the deck.",
        "Tie each milestone to a deliverable, completion check and dependency.",
        "Replace missing staff with aspirational job titles.",
        "Use a competitor's release date as the project's internal schedule.",
        "Map available team roles and capability gaps to planned work."
      ],
      "correct": [
        2,
        5
      ],
      "explanation": "Production readiness подтверждают содержание и проверяемость milestone, зависимости и реальная способность команды выполнить работу. Визуальная полировка не заменяет этого плана."
    },
    {
      "topic": "Engagement Calculations",
      "prompt": "DAU is 2,400, sessions are 6,000 and total playtime is 108,000 minutes. The same 2,400 people also play on each of the next two days. Calculate daily playtime, average session length and sessions/DAU. Explain why adding those three DAU counts does not give MAU.",
      "explanation": "Различай единицы: минуты на игрока, минуты на сессию и сессии на игрока. MAU считает уникальных людей за месяц.",
      "model": "Daily Playtime = 108 000 ÷ 2 400 = 45 мин на игрока. Average Session Length = 108 000 ÷ 6 000 = 18 мин. Sessions/DAU = 6 000 ÷ 2 400 = 2,5. Сумма трёх DAU равна 7 200 пользовательским дням, при этом указанная группа содержит 2 400 уникальных людей. Для MAU нужна дедупликация за весь месяц.",
      "rubric": [
        "Daily Playtime = 45 мин.",
        "Average Session Length = 18 мин.",
        "Sessions/DAU = 2,5.",
        "Объяснено повторное включение одних людей."
      ]
    },
    {
      "topic": "Store Funnel",
      "prompt": "A seven-day funnel records 90,000 impressions, 2,700 page visits and 324 new wishlists. Readers mistake a negotiation puzzle for a combat game. Calculate visit rate and wishlist rate; propose one page revision and an evaluation check.",
      "explanation": "Сначала считаем каждый шаг от предыдущего. Наблюдение о путанице даёт гипотезу для проверки новой страницы.",
      "model": "Visit Rate = 2 700 ÷ 90 000 = 3%. Visit → Wishlist Rate = 324 ÷ 2 700 = 12%. Первым кадром ролика покажу выбор реплики и её последствия. Новым читателям покажу страницу и попрошу самостоятельно описать основное действие. Сравню ответы при одинаковом задании и окне. Изменение конверсии можно записать как дополнительный сигнал.",
      "rubric": [
        "Рассчитан Visit Rate 3%.",
        "Рассчитан Visit → Wishlist 12%.",
        "Правка показывает переговоры.",
        "Назван тест понимания без причинного вывода по счётчикам."
      ]
    },
    {
      "topic": "Publisher Ask",
      "prompt": "A team has a playable prototype and asks for $6,000 to reach its next milestone. Describe a reviewable closing request with a specific deliverable, timeframe, use of funds and one immediate action.",
      "explanation": "Publisher может рассмотреть запрос, если понятно, что получится к этапу и как расход связан с работой.",
      "model": "Просим $6 000 на шесть недель, чтобы собрать representative vertical slice одного квартала. Средства пойдут на UX, звук и QA. Критерий приёмки — новые пары проходят одну смену и самостоятельно меняют маршрут при сбое. Просим назначить 20-минутный review билда и сметы.",
      "rubric": [
        "Сумма и срок указаны.",
        "Есть конкретный deliverable.",
        "Понятны расходы и критерий завершения.",
        "Предложено одно следующее действие."
      ]
    },
    {
      "topic": "Concept Validation",
      "prompt": "Four of seven readers can describe a prototype's core action; three think it is competitive. It is co-operative. Propose one next test that separates understanding of the action from understanding of the social format.",
      "explanation": "Задай нейтральный вопрос для каждого свойства. Запиши не только количество успехов, но и содержание ошибок.",
      "model": "Покажу обновлённую карточку новым читателям. Спрошу по отдельности: «Что игрок делает?» и «Что делают остальные игроки?» Успех заранее определю как правильное описание перевозки и общего задания без подсказки. Запишу версию карточки, ответы, число попыток и помощь. Если перевозка понятна, но люди ждут соревнования, изменю первые кадры на совместное решение.",
      "rubric": [
        "Две гипотезы проверены раздельно.",
        "Задание нейтрально и тестируется на новых читателях.",
        "Критерий задан заранее.",
        "Результат меняет конкретный элемент страницы."
      ]
    },
    {
      "topic": "Channel Decision",
      "prompt": "Channel A gives 8 sign-ups in 4 team-hours. B gives 15 in 5 team-hours with different posting hours. Compare efficiency, state one limitation and design a follow-up check.",
      "explanation": "Одинаковая единица сравнения нужна для планирования. Разные часы публикации ограничивают причинную интерпретацию.",
      "model": "A = 8 ÷ 4 = 2 sign-ups/hour. B = 15 ÷ 5 = 3 sign-ups/hour. В этом наблюдении B эффективнее по затратам времени, но отличалось время показа и могли отличаться сами аудитории. Повторю публикации в сопоставимых окнах с одинаковым роликом, CTA и раздельными tracking links.",
      "rubric": [
        "Обе эффективности рассчитаны.",
        "Вывод относится к текущему наблюдению.",
        "Названо ограничение.",
        "Предложена сопоставимая повторная проверка."
      ]
    }
  ],
  [
    {
      "topic": "Playtime & Sessions",
      "prompt": "One day has 2,100 active players, 5,250 sessions and 94,500 minutes played. Which pair is correct: daily playtime per active user; average session length?",
      "options": [
        "18 min; 45 min",
        "45 min; 18 min",
        "45 min; 2.5 min",
        "36 min; 15 min",
        "18 min; 2.5 min"
      ],
      "correct": [
        1
      ],
      "explanation": "Daily Playtime = 94 500 ÷ 2 100 = 45 мин. Average Session Length = 94 500 ÷ 5 250 = 18 мин."
    },
    {
      "topic": "Retention",
      "prompt": "A Day-0 cohort contains 960 users. On Day 7, 144 members return and total DAU is 720. What is cohort D7 retention?",
      "options": [
        "20%",
        "24%",
        "75%",
        "12.5%",
        "15%"
      ],
      "correct": [
        4
      ],
      "explanation": "D7 Retention = 144 ÷ 960 = 15%. 720 относится ко всем активным в Day 7, а формула отслеживает только исходную группу."
    },
    {
      "topic": "Payer Conversion",
      "prompt": "In a defined month, a game records 7,200 active users, 288 unique payers and $5,760 revenue. Which combination is correct: payer conversion; ARPU; ARPPU?",
      "options": [
        "4%; $20; $0.80",
        "5%; $0.80; $20",
        "4%; $0.80; $20",
        "5%; $20; $0.80",
        "4.8%; $0.80; $20"
      ],
      "correct": [
        2
      ],
      "explanation": "Payer Conversion = 288 ÷ 7 200 = 4%. ARPU = $5 760 ÷ 7 200 = $0.80. ARPPU = $5 760 ÷ 288 = $20."
    },
    {
      "topic": "Paid Acquisition",
      "prompt": "A campaign spends $4,500, produces 1,500 attributed installs and earns $3,150 attributed revenue by D30. Which interpretation is justified?",
      "options": [
        "CPI is $3 and D30 revenue covers 70% of acquisition spend.",
        "CPI is $2.10 and D30 revenue covers 70% of acquisition spend.",
        "CPI is $3 and D30 revenue covers 142.86% of acquisition spend.",
        "CPI is $3 and the campaign is therefore unprofitable over a lifetime.",
        "CPI is $2.10 and D30 ROAS fixes eventual LTV."
      ],
      "correct": [
        0
      ],
      "explanation": "CPI = $4 500 ÷ 1 500 = $3. D30 ROAS = $3 150 ÷ $4 500 = 70%. Промежуточная выручка не устанавливает итоговый LTV."
    },
    {
      "topic": "Advertising Yield",
      "prompt": "An ad placement earns $432 from 108,000 impressions. What eCPM should be reported?",
      "options": [
        "$0.004",
        "$0.40",
        "$2.50",
        "$4",
        "$40"
      ],
      "correct": [
        3
      ],
      "explanation": "eCPM = $432 ÷ 108 000 × 1 000 = $4 за 1 000 показов."
    },
    {
      "topic": "Subscriber Churn",
      "prompt": "There are 1,350 subscribers at the beginning of a month. Eighty-one cancel and 180 new subscribers join. What is monthly subscriber churn?",
      "options": [
        "5.59%",
        "13.33%",
        "6%",
        "4.5%",
        "10%"
      ],
      "correct": [
        2
      ],
      "explanation": "Subscriber Churn = 81 ÷ 1 350 = 6%. Делим на количество подписчиков до изменений месячной базы."
    },
    {
      "topic": "Premium Sales",
      "prompt": "A store reports 1,800 paid copies, $27,000 gross sales and 144 refunded copies. What are ASP and unit refund rate?",
      "options": [
        "$16.30 and 8.7%",
        "$15 and 8%",
        "$16.30 and 8%",
        "$15 and 8.7%",
        "$13.80 and 8%"
      ],
      "correct": [
        1
      ],
      "explanation": "ASP = $27 000 ÷ 1 800 = $15. Refund Rate = 144 ÷ 1 800 = 8%. Исключение возвращённых копий из знаменателя даёт неверные 8,7%."
    },
    {
      "topic": "Business Model",
      "prompt": "A team self-funds a complete paid game, then plans optional paid chapters. It distributes through Steam. Which classification fits?",
      "options": [
        "Steam is funding and the optional chapters are pricing only.",
        "Paid chapters turn the game into subscription access.",
        "Self-funding is monetization and Steam is pricing.",
        "Paid chapters are distribution while the base game only funds development.",
        "Savings are funding, the paid base and optional chapters are paymium monetization, and Steam is distribution."
      ],
      "correct": [
        4
      ],
      "explanation": "Собственные средства финансируют разработку. Premium плюс платный дополнительный контент — Paymium. Steam определяет канал получения игры."
    },
    {
      "topic": "Store Page & Indexing",
      "prompt": "Select the INCORRECT statement about a concept-stage public project page on itch.io.",
      "options": [
        "A public page with a cover is automatically indexed even without playable, downloadable or purchasable content.",
        "A draft page can communicate a premise before a build exists.",
        "Labelled concept images can communicate artistic intent.",
        "A readable theme should preserve access to the main action.",
        "A one-liner should describe core activity and a meaningful constraint."
      ],
      "correct": [
        0
      ],
      "explanation": "Вопрос просит INCORRECT. Для discovery indexing нужны обложка и доступный контент. Page status и labelled mockups помогают посетителю понять текущую стадию."
    },
    {
      "topic": "Promotion Funnel",
      "prompt": "A clip records 14,000 views, 35 page visits and zero sign-ups. Which conclusion is best supported?",
      "options": [
        "The whole audience rejected the core loop.",
        "Everyone who visited completed the sign-up form.",
        "The sign-up form is the proven cause of weak acquisition.",
        "Investigate the discovery-to-page step and verify tracking before diagnosing the cause.",
        "The large view count proves the page copy is clear."
      ],
      "correct": [
        3
      ],
      "explanation": "35 переходов на 14 000 просмотров — 0,25%. Проверяем CTA, ссылку, соответствие аудитории и запись переходов. Из этих данных нельзя изолировать причину."
    },
    {
      "topic": "Interpreting Test Results",
      "prompt": "Post B records more demo clicks than post A. B uses a different opening, and both the day and audience exposure also differ. What should the team report?",
      "options": [
        "The opening caused the entire increase.",
        "B performed better in the observed window; the opening is a hypothesis for a comparable retest.",
        "The result is meaningless in all future planning.",
        "B proves its audience likes the game more by every measure.",
        "The destination was shared, so the opening is the only possible explanation."
      ],
      "correct": [
        1
      ],
      "explanation": "Можно зафиксировать наблюдаемое улучшение. Вклад opening проверяется отдельно, потому что различались ещё время и охват аудитории."
    },
    {
      "topic": "Partner Fit",
      "prompt": "A paper prototype needs feedback on a route choice. Contact A accepts genre concepts; B requires playable PC builds for porting. What next step fits?",
      "options": [
        "Send the paper prototype to B and call it a working build.",
        "Ask A for a release contract before concept review.",
        "Ask A to review one route choice and share a clearly labelled storyboard.",
        "Ask B to validate the market because it offers technical services.",
        "Send identical funding requests to both contacts."
      ],
      "correct": [
        2
      ],
      "explanation": "У контакта A подходит жанр и stage. Сфокусированный вопрос и обозначенный storyboard позволяют получить concept feedback без обещания готового build."
    },
    {
      "topic": "Concept Evidence",
      "prompt": "Five of eight readers describe the delivery loop without help, while three expect a racing game. Which response follows most directly?",
      "options": [
        "Revise the hook and test unaided comprehension with new readers.",
        "Use the five responses as evidence that 62.5% of visitors will buy.",
        "Replace delivery with racing because some readers expected that genre.",
        "Treat the result as proof of good controls and fund a full rollout.",
        "Keep the page and assume people will understand after release."
      ],
      "correct": [
        0
      ],
      "explanation": "Тест показывает, как люди читают концепцию. Исправляем формулировку и проверяем на новой группе, чтобы повторный ответ не зависел от памяти о предыдущей версии."
    },
    {
      "topic": "Pitch Recipients",
      "prompt": "Select the INCORRECT statement about a grant, a publisher pitch and a public showcase.",
      "options": [
        "A grant application should address programme fit and eligible costs.",
        "A showcase can foreground player activity and one action.",
        "A publisher pitch can tie support to a production milestone.",
        "A pitch to venture investors can discuss growth assumptions.",
        "A strong venture growth forecast can replace eligibility and required outcomes in a grant application."
      ],
      "correct": [
        4
      ],
      "explanation": "Вопрос просит INCORRECT. Grant оценивается по eligibility, terms и требуемому результату программы. Рост компании может быть темой venture pitch, но не заменяет правила фонда."
    },
    {
      "topic": "Funding Request",
      "prompt": "A team seeks $7,500 to complete a playable prototype milestone. Which closing statement is most reviewable?",
      "options": [
        "Our projected sales are strong and we will accept any support.",
        "Here is our full feature list, and we hope to grow the team.",
        "We request $7,500 for a two-month playable route-choice prototype and would like a meeting to review the deliverable and budget.",
        "Please follow the studio for funding details later.",
        "We would like a standard deal before describing the prototype."
      ],
      "correct": [
        2
      ],
      "explanation": "Reviewable ask связывает funding gap, срок и понятный deliverable. Запрос встречи показывает следующий шаг для обеих сторон."
    },
    {
      "topic": "Monthly Monetization",
      "prompt": "A month has 5,500 active users, 275 unique payers and $11,000 revenue. Select all correct statements.",
      "options": [
        "ARPU is $40.",
        "ARPU is $2.",
        "ARPPU is $2.",
        "Payer conversion is 5%.",
        "ARPPU is $40.",
        "Payer conversion is 4%."
      ],
      "correct": [
        1,
        3,
        4
      ],
      "explanation": "ARPU = $11 000 ÷ 5 500 = $2, ARPPU = $11 000 ÷ 275 = $40, Payer Conversion = 275 ÷ 5 500 = 5%."
    },
    {
      "topic": "DLC Metrics",
      "prompt": "A DLC can be bought by 4,000 eligible base owners. 600 buy it, generating $9,600. The game reports 1,200 DAU. Which statements are correct?",
      "options": [
        "DLC attach rate is 15%.",
        "DLC attach rate is 50%.",
        "DLC attach rate is 24%.",
        "Add-on revenue per eligible owner is $16.",
        "DLC revenue measures premium base-game ASP.",
        "Add-on revenue per eligible owner is $2.40."
      ],
      "correct": [
        0,
        5
      ],
      "explanation": "Attach Rate = 600 ÷ 4 000 = 15%. Add-on Revenue per Eligible Owner = $9 600 ÷ 4 000 = $2.40. Деление на число покупателей показало бы среднюю выручку с покупателя DLC."
    },
    {
      "topic": "Observed LTV",
      "prompt": "An acquired cohort has 400 users and $1,600 cumulative attributed revenue by D30. Acquisition spend is $1,000. Select the INCORRECT interpretation(s).",
      "options": [
        "Observed D30 LTV is $4.",
        "D30 ROAS is 160%.",
        "The eventual cohort value can differ from the observed D30 value.",
        "Observed D30 cohort LTV is $6.50 after including acquisition spend.",
        "Non-payers are included in the cohort denominator.",
        "Overall profitability depends on more than UA spend."
      ],
      "correct": [
        3
      ],
      "explanation": "Вопрос просит INCORRECT. Observed LTV = $1 600 ÷ 400 = $4; ROAS = $1 600 ÷ $1 000 = 160%. Расходы на привлечение не прибавляются к выручке."
    },
    {
      "topic": "Free-to-Play",
      "prompt": "A small team proposes F2P with recurring challenges. Which checks follow from that model?",
      "options": [
        "Evaluate whether the team can sustain content and economy operations.",
        "Treat premium competitor units as a direct F2P player forecast.",
        "Assume free entry guarantees a large reachable audience.",
        "Replace retention evidence with high ARPPU from a few users.",
        "Check whether retention and acquisition economics support recurring operation.",
        "Delay analytics until after the game becomes profitable."
      ],
      "correct": [
        0,
        4
      ],
      "explanation": "F2P с recurring content требует возможности поддерживать cadence и экономику, а также изучать retention и стоимость привлечения. Отдельная метрика о платящих не покрывает эти проверки."
    },
    {
      "topic": "Store Page Revision",
      "prompt": "Visitors cannot tell what they do in a route puzzle. Which page revisions address that issue?",
      "options": [
        "Lead with long world history above every video.",
        "Add unrelated tags to increase traffic.",
        "Review the current status and tags for accuracy.",
        "Change the typeface before checking comprehension.",
        "Show clearly labelled proof of the actual route interaction.",
        "Rewrite the one-liner around the core action and distinctive trade-off."
      ],
      "correct": [
        2,
        4,
        5
      ],
      "explanation": "Тэги и status задают ожидания, one-liner называет действие, а представительский материал показывает его. Эти изменения нацелены на comprehension."
    },
    {
      "topic": "Audience & Community",
      "prompt": "Which single observation is the strongest evidence of repeated community interaction?",
      "options": [
        "A trailer reaches many viewers outside the intended genre.",
        "An advertising campaign doubles impressions for one day.",
        "Players compare route strategies, answer one another and return to discuss later builds.",
        "The team publishes weekly with comments disabled.",
        "A listing gains many visits without later participation.",
        "A short clip receives many views from new accounts."
      ],
      "correct": [
        2
      ],
      "explanation": "Community проявляется через повторяющееся общение участников и возврат к игре. Разовый охват относится к discovery."
    },
    {
      "topic": "Channel Efficiency",
      "prompt": "In the same measured window, A has 4,000 views, 100 clicks and 10 sign-ups in 5 team-hours. B has 1,200 views, 60 clicks and 15 sign-ups in 5 hours. Which claims are justified?",
      "options": [
        "B has 3 recorded sign-ups per team-hour versus 2 for A.",
        "B has a 25% sign-up/click rate versus A's 10%.",
        "A is more efficient because it got more impressions.",
        "B has a 5% click/view rate versus A's 2.5%.",
        "Every future post on B will bring more sign-ups.",
        "A has the higher sign-up/click rate because it produced 100 clicks."
      ],
      "correct": [
        0,
        1,
        3
      ],
      "explanation": "Team-hour: 3 у B против 2 у A. Sign-up/click: 15 ÷ 60 = 25% у B против 10 ÷ 100 = 10%. Click/view: 60 ÷ 1 200 = 5% у B против 100 ÷ 4 000 = 2,5%."
    },
    {
      "topic": "Exhibition Planning",
      "prompt": "A concept-stage team wants to attend an exhibition without a build. Which actions fit the goal of collecting early feedback?",
      "options": [
        "Register for a playable-demo slot and describe sketches as a build.",
        "Prepare a one-pager and a focused concept question.",
        "Use attendance as expected active-user count.",
        "Wait until after the event to identify relevant contacts.",
        "Verify that the event accepts this stage and arrange appropriate meetings.",
        "Treat encouraging comments as approved funding."
      ],
      "correct": [
        1,
        4
      ],
      "explanation": "Exhibition должен подходить стадии и цели. Для concept feedback достаточно one-pager, конкретного вопроса и подходящего места для разговора, если формат это допускает."
    },
    {
      "topic": "Validation Evidence",
      "prompt": "Which choices preserve the meaning of comprehension test evidence?",
      "options": [
        "Mark unavailable tracking as N/A.",
        "Count any eventual task completion as unaided even after hints.",
        "Define a success criterion before observing the results.",
        "Infer market demand from testing only with teammates.",
        "Copy traffic numbers into a comprehension score without testing readers.",
        "Record assistance separately from unaided completions."
      ],
      "correct": [
        0,
        2,
        5
      ],
      "explanation": "N/A показывает отсутствие данных. Заранее заданный критерий и отдельная запись помощи позволяют честно интерпретировать unaided comprehension."
    },
    {
      "topic": "Publisher Pitch",
      "prompt": "A publisher asks for evidence of production readiness. Which pitch changes address that request?",
      "options": [
        "Show what exists today separately from planned features and risks.",
        "Move the main action out of the pitch and show only backstory.",
        "Use competitor sales as a forecast without a model.",
        "Tie requested support to a defined deliverable and cost assumptions.",
        "Explain milestone completion checks and production dependencies.",
        "Describe planned hires as current staff."
      ],
      "correct": [
        0,
        3,
        4
      ],
      "explanation": "Нужно показать current state, проверяемые milestones, зависимости и то, как request закрывает конкретную работу. Ожидаемых сотрудников лучше указать как capability gap с планом закрытия."
    },
    {
      "topic": "Engagement Calculations",
      "prompt": "One day has 1,600 active users, 4,000 sessions and 72,000 minutes of playtime. The same players are active on each of three consecutive days. Calculate daily playtime per active user, average session length and sessions/DAU. Explain why adding DAU values cannot calculate MAU.",
      "explanation": "Выбирай знаменатель по единице ответа. Сумма уникальных внутри дня не устраняет повторы между днями.",
      "model": "Daily Playtime = 72 000 ÷ 1 600 = 45 мин. Average Session Length = 72 000 ÷ 4 000 = 18 мин. Sessions/DAU = 4 000 ÷ 1 600 = 2,5. 4 800 — сумма трёх дневных счётчиков, но во всех трёх фигурируют те же 1 600 человек. MAU считает уникальных за весь месяц.",
      "rubric": [
        "Получено 45 мин на игрока.",
        "Получено 18 мин на сессию.",
        "Получено 2,5 сессии на игрока.",
        "Объяснено дублирование между днями."
      ]
    },
    {
      "topic": "Store Funnel",
      "prompt": "A seven-day funnel records 150,000 impressions, 4,500 visits and 540 wishlists. Several readers cannot name the main action. Calculate visit rate and wishlist rate, propose one change and one way to evaluate it without inferring causation from the counters alone.",
      "explanation": "Различай переход в карточку и действие внутри карточки. Причину путаницы проверяет отдельный тест понимания.",
      "model": "Visit Rate = 4 500 ÷ 150 000 = 3%. Visit → Wishlist = 540 ÷ 4 500 = 12%. Перепишу one-liner, назвав основное действие и его ограничение, и покажу выбор в первом скриншоте. Новые читатели посмотрят одну версию страницы, затем без подсказки опишут действие. Сравню долю по заранее заданному критерию при сопоставимом наборе людей.",
      "rubric": [
        "Visit Rate = 3%.",
        "Visit → Wishlist = 12%.",
        "Правка раскрывает core action.",
        "Спроектирована проверка понимания с сопоставимыми условиями."
      ]
    },
    {
      "topic": "Production Readiness",
      "prompt": "A team has a one-district prototype and wants $8,000 for a vertical slice. Write a milestone statement and one publisher request that a recipient can evaluate.",
      "explanation": "Milestone связывает время, результат и проверку завершения. Ask помогает получателю решить, какое действие сделать сейчас.",
      "model": "За восемь недель подготовим один район с репрезентативным артом, звуком и UI. За $8 000 закроем создание окружения, сборку контрольной смены и QA. Готовность проверим по целевому качеству и замерам времени производства следующего района. Просим 20-минутную встречу, чтобы показать прототип и обсудить финансирование этого этапа.",
      "rubric": [
        "Указаны сумма и срок.",
        "Есть репрезентативный deliverable.",
        "Есть проверка качества и производства.",
        "В запросе одно конкретное действие."
      ]
    },
    {
      "topic": "Validation & Scope",
      "prompt": "A prototype completes 14 of 20 route tasks. Eight of those completions needed hints. The test aimed to check whether players understand the interaction unaided. Report the relevant result, propose one revision and plan a retest.",
      "explanation": "Из 14 завершений вычти 8 подсказанных. Отчёт должен сохранять условия измерения и критерий.",
      "model": "Unaided completions = 14 − 8 = 6 из 20 попыток, или 30%. Всего завершено 14 из 20, в том числе 8 с помощью. Уточню интерфейс передачи заказа в точке, где чаще просили подсказку. Покажу исправленный билд новым участникам, дам то же задание и снова отдельно запишу подсказанные и самостоятельные завершения.",
      "rubric": [
        "Правильно вычислены 6 из 20 и 30%.",
        "Отдельно указана помощь.",
        "Правка связана с наблюдаемой точкой проблемы.",
        "Повторный тест сохраняет задание и критерий."
      ]
    },
    {
      "topic": "Promotion Experiment",
      "prompt": "An A/B campaign reports 80 clicks for one clip and 90 for another, but fails to record impressions for either. State what can be reported, what is unknown and how to run a useful follow-up.",
      "explanation": "Raw counts измеряют события. Для click/view rate нужны измеренные показы в одинаковом окне.",
      "model": "Версия B получила 90 записанных переходов против 80 у A. Без impressions нельзя посчитать click/view rate или сравнить эффективность при разном охвате. В следующем тесте изменю только opening, сохраню CTA и destination, задам одинаковое окно, измерю показы и переходы отдельно для версий и сравню доли.",
      "rubric": [
        "Наблюдаемые 80 и 90 названы.",
        "Указано, что знаменатель неизвестен.",
        "Не заявлена причинность.",
        "Follow-up измеряет показы и переходы при сопоставимых условиях."
      ]
    }
  ]
];
