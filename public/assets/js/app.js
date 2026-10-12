/* Souk El Had field guide — small, dependency-free visitor toolkit. */
(() => {
  'use strict';

  const STORAGE_KEYS = {
    language: 'souk-field-guide-language',
    trip: 'souk-field-guide-trip',
    savedFinds: 'souk-field-guide-finds',
    gate: 'souk-field-guide-gate'
  };

  const COPY = {
    en: {
      'meta.title': 'Souk El Had, Agadir — Visitor Guide',
      'meta.description': 'A thoughtful, practical visitor guide to Souk El Had in Agadir, Morocco. Plan your visit, find your bearings, shop respectfully and save a simple route.',
      'meta.exploreDescription': 'Explore Souk El Had, Agadir’s history, regional culture, agriculture and nearby places with practical visitor guides.',
      'meta.faqDescription': 'Clear answers about Souk El Had’s usual opening days, cash, access, timing and respectful visiting.',
      'meta.fieldDescription': 'Practical advice for browsing Souk El Had respectfully, plus useful Moroccan Darija phrases.',
      'meta.marketDescription': 'Browse Souk El Had market categories, compare goods thoughtfully and save ideas for your visit.',
      'meta.plannerDescription': 'Build and save a flexible Souk El Had visit plan, with time, interests and an entrance reminder kept on your device.',
      'meta.visitDescription': 'Plan a Souk El Had visit with usual opening days, directions, timing and a simple packing checklist.',
      'meta.wayfindingDescription': 'Keep a personal entrance reminder and practical tips for finding your way around Souk El Had in Agadir.',
      'a11y.skip': 'Skip to content',
      'brand.tagline': 'AGADIR · MOROCCO', 'brand.aria': 'Souk El Had visitor guide home',
      'nav.visit': 'Before you go', 'nav.planner': 'Plan your visit', 'nav.finds': 'What to look for', 'nav.map': 'Market map', 'nav.explore': 'Explore Agadir', 'nav.notes': 'Local tips', 'nav.language': 'Choose language', 'home.backGuide': 'Back to all guide pages', 'home.continueAria': 'Continue exploring', 'nav.cta': 'Plan your visit', 'nav.mainAria': 'Main navigation', 'nav.open': 'Open navigation', 'nav.close': 'Close navigation',
      'hero.imageAlt': 'Illustration inspired by the arched entrance and lively lanes of Souk El Had in Agadir', 'hero.modelAria': 'Illustration of the market layout at Souk El Had', 'hero.stamp.aria': 'Souk El Had at a glance',
      'hero.eyebrow': 'A local market, not a checklist', 'hero.title1': 'A little less lost.', 'hero.title2': 'A lot more souk.',
      'hero.description': 'A calm, useful companion for Souk El Had—also known as Souk Al Ahad—the big-hearted market of Agadir: what to expect, how to find your feet, and how to leave with something you love.',
      'hero.primary': 'Build my visit', 'hero.secondary': 'The essentials first', 'hero.footnote': 'Take your time · Leave room for a detour · Enjoy the everyday rhythm',
      'hero.stamp.overline': 'THE SCALE OF IT', 'hero.stamp.unit': ' hectares', 'hero.stamp.caption': 'Give yourself permission to wander.', 'hero.caption': 'Souk El Had · Agadir, Morocco',
      'facts.aria': 'Market facts', 'facts.area': 'hectares to explore', 'facts.shops': 'shops', 'facts.gates': 'gates', 'facts.kind': 'Everyday', 'facts.market': 'market life',
      'story.kicker': 'THE NAME, THE PLACE', 'story.title': 'Its name means Sunday.<br>Its story belongs to Agadir.', 'story.copy': '“El Had” means Sunday, recalling the weekly market once held in old Talborjt. After the 1960 earthquake, the souk was re-established in Amsernat. Today it remains a place of everyday trade as well as a visitor highlight.', 'story.note': 'Come for the beautiful things; notice the everyday life around you.',
      'visit.kicker': 'BEFORE YOU GO', 'visit.title': 'A good visit starts<br>with the little things.', 'visit.intro': 'A few practical details make a sprawling market feel wonderfully manageable. Opening times can shift, so use this as your starting point—not a promise from the gate.',
      'hours.eyebrow': 'OPENING RHYTHM', 'hours.title': 'Pick your day', 'hours.dateLabel': 'When are you thinking of going?', 'hours.statusLoading': 'Checking the usual market day…', 'hours.usualLabel': 'Usual pattern:', 'hours.usual': 'Tuesday–Sunday, roughly 09:00–20:00.', 'hours.note': 'Monday is the weekly cleaning closure. For a calmer visit, aim for an early weekday. Hours may change for Ramadan, holidays or local events—confirm on the day.', 'hours.closedStatus': 'Usually closed — weekly cleaning', 'hours.openStatus': 'Usually an open day (Tuesday–Sunday)',
      'access.eyebrow': 'GETTING THERE', 'access.title': 'Aim for the walls', 'access.text': 'The market is in central Agadir. Depending on where you stay, you can travel by taxi, bus, car or on foot.', 'access.directions': 'Open directions', 'access.addressNote': 'Public map listings use this search address; check the current map pin before setting out.',
      'time.eyebrow': 'HOW LONG TO STAY', 'time.title': 'Let the day breathe', 'time.quick': 'for a focused first look', 'time.slow': 'to browse, snack and linger', 'time.note': 'These are planning suggestions, not a timed tour. The best detour is often the one you didn’t schedule.',
      'cash.eyebrow': 'MONEY & COMFORT', 'cash.title': 'A few things to carry', 'cash.one': 'Small Moroccan-dirham notes; card acceptance is limited.', 'cash.two': 'Comfortable shoes, water and a zipped day bag.', 'cash.three': 'A photo of your entrance or any sign, plus a simple meet-up point.', 'cash.note': 'Access and surfaces vary inside. If step-free access matters, check your preferred entrance locally before travelling.',
      'planner.kicker': 'MAKE IT YOURS', 'planner.title': 'Your kind of<br>market day.', 'planner.intro': 'Choose a pace and a few curiosities. We’ll shape a gentle route you can save to this device—no account, no rigid tour.', 'planner.durationLabel': 'How much time have you got?', 'planner.minutes': 'MIN', 'planner.hours': 'HRS', 'planner.interestLabel': 'What are you curious about?', 'planner.hint': 'Leave space for something you didn’t come looking for.', 'planner.build': 'Shape my route', 'planner.yourRoute': 'YOUR LITTLE ROUTE', 'planner.outputTitle': 'A good route is a loose one.', 'planner.outputIntro': 'Use the gates as anchors, not finish lines. Here’s a simple plan for your chosen pace.', 'planner.save': 'Save this plan', 'planner.saved': 'Plan saved', 'planner.share': 'Copy / share', 'planner.savedNote': 'Your saved plan stays on this device.', 'planner.savedSuccess': 'Saved on this device — ready when you are.', 'planner.minute': 'min', 'planner.total45': '45 min', 'planner.total90': '90 min', 'planner.total180': '2–3 hrs', 'planner.shareTitle': 'My Souk El Had visit plan', 'planner.shareLead': 'A little route for Souk El Had, Agadir', 'planner.planDate': 'Visit day', 'planner.planTime': 'Time to wander', 'planner.planGate': 'Entrance reminder', 'planner.noGate': 'Choose an entrance after you arrive', 'planner.mondayWarning': 'Heads-up: this date is usually the market’s Monday cleaning closure. Check locally before you set out.', 'planner.interestNone': 'Wander by instinct',
      'interest.spices': 'Spices & pantry', 'interest.crafts': 'Craft & keepsakes', 'interest.argan': 'Argan & care', 'interest.food': 'A little something to eat', 'interest.textiles': 'Textiles & everyday finds',
      'route.arriveTitle': 'Arrive & get your bearings', 'route.arriveText': 'Notice the entrance and any sign, save a photo, and agree a meet-up spot before you step into the lanes.', 'route.pauseTitle': 'Take a proper pause', 'route.pauseText': 'Slow down, drink some water, and enjoy a small snack if something catches your eye.', 'route.returnTitle': 'Find your way back', 'route.returnText': 'Keep a few minutes for the return walk. Retrace your steps to the entrance you used.', 'route.gateReturn': 'If the sign matches, use your saved Gate {n} reminder for the return.', 'route.wanderTitle': 'Follow what catches your eye', 'route.wanderText': 'Take an unhurried loop, notice the everyday rhythm, and stop only where you feel curious.',
      'finds.kicker': 'A FEW GOOD FINDS', 'finds.title': 'Follow a colour.<br>Follow a smell.', 'finds.intro': 'The souk is a working market, full of the ordinary and the lovely. Browse by curiosity, compare a few stalls, and save ideas for later.',
      'filter.all': 'Everything', 'filter.taste': 'Taste & scent', 'filter.craft': 'Craft & home', 'filter.wear': 'Wear & carry', 'filter.aria': 'Filter market ideas',
      'saved.eyebrow': 'YOUR SHORTLIST', 'saved.title': 'Saved for your wander', 'saved.clear': 'Clear all', 'saved.countOne': '1 idea saved', 'saved.countMany': '{n} ideas saved', 'saved.empty': 'Tap the heart on a market idea to keep it here.', 'saved.remove': 'Remove {name} from your shortlist', 'saved.removeButton': 'Remove',
      'card.save': 'Save {name} to your shortlist', 'card.unsave': 'Remove {name} from your shortlist', 'card.lookFor': 'A good question',
      'more.kicker': 'EXPLORE AGADIR', 'more.title': 'Get to know the market.<br>Explore Agadir.', 'more.intro': 'Find straightforward visitor advice, a map of the market and short reads about Agadir and the surrounding area.', 'more.mapTitle': 'See the market layout', 'more.mapText': 'Use the market map, or look around a moving illustration of the market.', 'more.openMap': 'Open the market map', 'more.soukTitle': 'The full souk guide', 'more.soukText': 'Opening days, browsing politely, finding your way around and other practical advice.', 'more.historyTitle': 'Agadir, in context', 'more.historyText': 'A deeper history of Agadir, with authentic 1930 photographs and creator-made market walks.', 'more.cultureTitle': 'Food, words & culture', 'more.cultureText': 'Meet a few Amazigh and Souss traditions through regional dishes and everyday language.', 'more.landTitle': 'The Souss landscape', 'more.landText': 'A closer look at argan, farming and the water pressures of the region.', 'more.nearbyTitle': 'Beyond the market', 'more.nearbyText': 'Ideas for adding the beach, Kasbah, mountain valleys or nearby towns to your stay.', 'more.read': 'Read the guide ↗', 'more.languageNote': 'The guide, long-form articles and visitor tools are available in six languages: English, French, Arabic, Spanish, German and Italian.',
      'navigate.kicker': 'FIND YOUR WAY BACK', 'navigate.title': 'Thirteen gates.<br>One easy anchor.', 'navigate.intro': 'The market is big enough to enjoy getting a little lost. Photograph your entrance and any sign, agree on a meet-up point, and return the way you came.', 'navigate.map': 'Open the map outside', 'navigate.mapNote': 'The pin opens an external map. Inside the market, follow current signs and use a photo or landmark to find your entrance again.',
      'gate.eyebrow': 'SET A MEET-UP POINT', 'gate.title': 'Save an entrance reminder', 'gate.help': 'If your entrance displays a number, choose it here. This is a personal reminder—not an official gate directory or a map of market sections.', 'gate.empty': 'Save a posted gate number here, or use a photo or landmark as your reminder.', 'gate.selected': 'Gate number {n} is saved as a reminder. Check that it matches the sign at your chosen entrance.', 'gate.clear': 'Clear entrance reminder', 'gate.selectAria': 'Choose a gate number for your own reminder', 'gate.buttonAria': 'Save gate number {n} as a personal reminder',
      'field.kicker': 'A GOOD GUEST, A BETTER DAY', 'field.title': 'Curiosity looks<br>good on everyone.', 'field.intro': 'A little patience and a friendly greeting go further than a perfect bargain. This is a neighbourhood market first—take your time, and meet people on their terms.',
      'guest.helloTitle': 'Start with salam', 'guest.hello': 'A greeting opens a conversation. Ask the price, and whether it’s fixed, before you decide to negotiate.', 'guest.bargainTitle': 'Keep bargaining kind', 'guest.bargain': 'For some crafts and souvenirs, a friendly offer is part of the exchange. For food or marked prices, simply ask. Leave politely if it’s not for you.', 'guest.photoTitle': 'Ask before a close-up', 'guest.photo': 'People are not the scenery. Ask before photographing a seller, a shopper or a stall at close range.', 'guest.careTitle': 'Look after your small things', 'guest.care': 'Crowded lanes are easier with a zipped bag, discreet cash and a simple family or group meeting point.', 'guest.dayTitle': 'Check the market day', 'guest.day': 'The usual pattern is Tuesday to Sunday, with Monday often reserved for cleaning. Hours can shift for Ramadan, holidays or local events, so confirm before setting out.', 'guest.comfortTitle': 'Make the walk comfortable', 'guest.comfort': 'Wear comfortable shoes, carry water and pause when you need to. If step-free access matters, check the entrance and route locally before your visit.', 'guest.browseTitle': 'Browse before choosing', 'guest.browse': 'Take a first look around and compare a few stalls before you buy. Stock and quality vary, and there is no need to decide at the first stop.', 'guest.quantityTitle': 'Agree on the amount', 'guest.quantity': 'For goods sold by weight or in sets, ask about the quantity and total price. Confirm the amount before the seller packs your purchase.', 'guest.labelsTitle': 'Read labels and ask', 'guest.labels': 'Check ingredients, quantity and intended use on packaged goods or oils. Ask directly about allergens and whether an oil is for food or personal care.', 'guest.budgetTitle': 'Set a comfortable budget', 'guest.budget': 'Decide what you are comfortable spending before you browse. Keep the amount you need easy to reach, and ask for the total before paying.', 'guest.packTitle': 'Plan how to carry it', 'guest.pack': 'For pottery or other fragile finds, check the piece and ask how it can be wrapped for your journey. Bring a reusable bag if you have one.', 'guest.returnTitle': 'Plan your way back', 'guest.return': 'Before entering, note your entrance and agree where to meet your group. Decide how you will get back and confirm the pickup point before you leave.',
      'phrases.kicker': 'A FEW WORDS OF DARIJA', 'phrases.title': 'A small phrasebook.<br>A warmer hello.', 'phrases.intro': 'Tap any phrase to copy the Arabic and an easy pronunciation. Don’t worry about getting it perfect—the effort is the lovely part.', 'phrases.copyAria': 'Copy the phrase {phrase}', 'phrases.copied': 'Phrase copied — shukran!',
      'faq.kicker': 'BEFORE YOU HEAD OUT', 'faq.title': 'A few last<br>good questions.', 'faq.intro': 'Market routines can change. When in doubt, ask your accommodation or a local on the day.', 'faq.q1': 'Is Souk El Had open on Mondays?', 'faq.a1': 'It is generally closed on Mondays for weekly cleaning. Plan for Tuesday to Sunday, and check for holiday or seasonal changes before you travel.', 'faq.q2': 'How much time should I allow?', 'faq.a2': 'About 90 minutes works for a focused first visit. Allow two to three hours if you want to browse, compare, eat and take breaks.', 'faq.q3': 'Should I bring cash?', 'faq.a3': 'Yes. Moroccan dirhams in smaller notes are useful; many small stalls may not take cards. Keep your spending money separate and ask about the total before you pay.', 'faq.q4': 'Is it step-free or wheelchair friendly?', 'faq.a4': 'Access can vary by entrance, aisle, stall and how busy it is. The market is large and can be crowded; contact a local source about your specific needs before you go.', 'faq.q5': 'How do I avoid losing my way?', 'faq.a5': 'Photograph your entrance or any sign, agree on a clear meeting point, and return to the same entrance. Ask market staff if you need help.', 'faq.q6': 'Can I take photos?', 'faq.a6': 'The architecture and displays are lovely, but ask permission before taking close-up photos of people or their stalls.',
      'closing.kicker': 'TAKE YOUR TIME', 'closing.title': 'Go with a plan.<br>Come back with a story.', 'closing.text': 'That’s the trick to Souk El Had: a little direction, and plenty of room for surprise.', 'closing.button': 'Make your little route',
      'footer.note': 'An independent guide for visitors. Practical details are a starting point; local opening patterns and access can change.', 'footer.source': 'Market facts from Visit Agadir', 'footer.top': 'Back to the top ↑', 'footer.hoursNote': 'Hours shown are approximate; confirm locally.', 'toast.copied': 'Copied to your clipboard.', 'toast.saved': 'Saved on this device.', 'toast.saveError': 'This browser could not save your plan.', 'toast.cleared': 'Your shortlist is clear.', 'toast.gateCleared': 'Entrance reminder cleared.', 'toast.copyError': 'Could not copy automatically. Please try again.'
    },
    fr: {
      'meta.title': 'Souk El Had (Souk Al Ahad), Agadir — Guide pratique du visiteur',
      'meta.description': 'Un guide pratique et attentionné du Souk El Had à Agadir, au Maroc. Préparez votre visite, repérez-vous et découvrez le marché avec respect.',
      'meta.exploreDescription': 'Explorez Souk El Had, l’histoire d’Agadir, la culture du Souss, l’agriculture et les environs grâce à nos guides pratiques.',
      'meta.faqDescription': 'Réponses pratiques sur les jours d’ouverture habituels, l’argent, l’accès, la durée de visite et les usages au Souk El Had.',
      'meta.fieldDescription': 'Conseils pratiques pour visiter le Souk El Had avec respect, avec quelques phrases utiles de darija marocaine.',
      'meta.marketDescription': 'Découvrez les catégories du Souk El Had, comparez les articles et gardez des idées pour votre visite.',
      'meta.plannerDescription': 'Préparez et enregistrez un programme souple pour le Souk El Had, selon votre temps et vos envies.',
      'meta.visitDescription': 'Préparez votre visite du Souk El Had : jours habituels, accès, durée et quelques objets utiles à emporter.',
      'meta.wayfindingDescription': 'Gardez un repère personnel pour votre entrée et des conseils simples pour vous orienter au Souk El Had.',
      'a11y.skip': 'Aller au contenu',
      'brand.tagline': 'AGADIR · MAROC', 'brand.aria': 'Accueil du guide du Souk El Had',
      'nav.visit': 'Avant de partir', 'nav.planner': 'Préparer ma visite', 'nav.finds': 'Guide du souk', 'nav.map': 'Plan du marché', 'nav.explore': 'Explorer plus', 'nav.notes': 'Carnet de visite', 'nav.language': 'Choisir la langue', 'home.backGuide': 'Retour à toutes les pages du guide', 'home.continueAria': 'Poursuivre l’exploration', 'nav.cta': 'Préparer ma visite', 'nav.mainAria': 'Navigation principale', 'nav.open': 'Ouvrir la navigation', 'nav.close': 'Fermer la navigation',
      'hero.imageAlt': 'Illustration inspirée de la porte arquée et des allées animées du Souk El Had à Agadir', 'hero.modelAria': 'Illustration du plan du marché du Souk El Had. Faites-la glisser pour regarder autour.', 'hero.stamp.aria': 'Le Souk El Had en un coup d’œil',
      'hero.eyebrow': 'Un marché vivant, pas une liste à cocher', 'hero.title1': 'Un peu moins perdu.', 'hero.title2': 'Beaucoup plus souk.',
      'hero.description': 'Un compagnon simple et utile pour le Souk El Had, aussi appelé Souk Al Ahad, le grand marché d’Agadir : à quoi s’attendre, comment se repérer et comment repartir avec un joli souvenir.',
      'hero.primary': 'Préparer ma visite', 'hero.secondary': 'Les essentiels d’abord', 'hero.footnote': 'Prenez votre temps · Gardez une place pour l’imprévu · Profitez du rythme du marché',
      'hero.stamp.overline': 'UNE AUTRE ÉCHELLE', 'hero.stamp.unit': ' hectares', 'hero.stamp.caption': 'Prenez le temps de flâner.', 'hero.caption': 'Souk El Had · Agadir, Maroc',
      'facts.aria': 'Quelques chiffres sur le marché', 'facts.area': 'hectares à explorer', 'facts.shops': 'boutiques', 'facts.gates': 'portes', 'facts.kind': 'Vie', 'facts.market': 'du marché au quotidien',
      'story.kicker': 'LE NOM, LE LIEU', 'story.title': 'Son nom signifie dimanche.<br>Son histoire est celle d’Agadir.', 'story.copy': '« El Had » signifie dimanche et rappelle le marché hebdomadaire autrefois installé dans l’ancien quartier de Talborjt. Après le séisme de 1960, le souk a été réinstallé à Amsernat. Aujourd’hui, il reste un lieu de commerce quotidien autant qu’une belle découverte pour les visiteurs.', 'story.note': 'Venez pour les belles choses ; prenez aussi le temps d’observer la vie du quartier.',
      'visit.kicker': 'AVANT DE PARTIR', 'visit.title': 'Une belle visite commence<br>par quelques détails.', 'visit.intro': 'Quelques repères pratiques rendent ce vaste marché plus facile à apprivoiser. Les horaires peuvent varier : prenez ces indications comme un point de départ, pas comme une promesse.',
      'hours.eyebrow': 'RYTHME DU MARCHÉ', 'hours.title': 'Choisissez votre jour', 'hours.dateLabel': 'Quand pensez-vous y aller ?', 'hours.statusLoading': 'Vérification du jour habituel…', 'hours.usualLabel': 'En général :', 'hours.usual': 'Du mardi au dimanche, environ 9 h–20 h.', 'hours.note': 'Le lundi, le marché ferme généralement pour le nettoyage hebdomadaire. Pour une visite plus calme, venez tôt un jour de semaine. Les horaires peuvent changer pendant le Ramadan, les fêtes ou certains événements : vérifiez le jour même.', 'hours.closedStatus': 'Généralement fermé — nettoyage hebdomadaire', 'hours.openStatus': 'Généralement ouvert (du mardi au dimanche)',
      'access.eyebrow': 'S’Y RENDRE', 'access.title': 'Visez les remparts', 'access.text': 'Le marché se trouve dans le centre d’Agadir. Selon votre lieu de séjour, vous pouvez venir en taxi, en bus, en voiture ou à pied.', 'access.directions': 'Ouvrir l’itinéraire', 'access.addressNote': 'Les cartes publiques utilisent cette adresse de recherche ; vérifiez le repère actuel avant de partir.',
      'time.eyebrow': 'DURÉE DE LA VISITE', 'time.title': 'Laissez la journée respirer', 'time.quick': 'pour une première visite ciblée', 'time.slow': 'pour flâner, grignoter et comparer', 'time.note': 'Ce sont des repères de planification, pas une visite minutée. Le meilleur détour est souvent celui que vous n’aviez pas prévu.',
      'cash.eyebrow': 'ARGENT & CONFORT', 'cash.title': 'Quelques indispensables', 'cash.one': 'De petits billets en dirhams marocains ; les cartes sont peu acceptées.', 'cash.two': 'Des chaussures confortables, de l’eau et un sac fermé.', 'cash.three': 'Une photo de votre entrée ou de son panneau, et un point de rendez-vous.', 'cash.note': 'Les accès et les sols varient à l’intérieur. Si un accès sans marche est important pour vous, vérifiez l’entrée localement avant de partir.',
      'planner.kicker': 'À VOTRE FAÇON', 'planner.title': 'Une journée au souk<br>qui vous ressemble.', 'planner.intro': 'Choisissez votre rythme et quelques envies. Nous préparons un parcours souple, enregistrable sur cet appareil : sans compte et sans visite rigide.', 'planner.durationLabel': 'Combien de temps avez-vous ?', 'planner.minutes': 'MIN', 'planner.hours': 'H', 'planner.interestLabel': 'Qu’est-ce qui vous attire ?', 'planner.hint': 'Gardez un peu de place pour ce que vous n’étiez pas venu chercher.', 'planner.build': 'Créer mon parcours', 'planner.yourRoute': 'VOTRE PETIT PARCOURS', 'planner.outputTitle': 'Un bon parcours reste souple.', 'planner.outputIntro': 'Servez-vous des portes comme de repères, pas comme d’une ligne d’arrivée. Voici une idée selon votre rythme.', 'planner.save': 'Enregistrer ce plan', 'planner.saved': 'Plan enregistré', 'planner.share': 'Copier / partager', 'planner.savedNote': 'Votre plan reste enregistré sur cet appareil.', 'planner.savedSuccess': 'Enregistré sur cet appareil, prêt pour votre visite.', 'planner.minute': 'min', 'planner.total45': '45 min', 'planner.total90': '90 min', 'planner.total180': '2–3 h', 'planner.shareTitle': 'Mon plan de visite du Souk El Had', 'planner.shareLead': 'Un petit parcours au Souk El Had, Agadir', 'planner.planDate': 'Jour de visite', 'planner.planTime': 'Temps de visite', 'planner.planGate': 'Repère d’entrée', 'planner.noGate': 'Choisissez une entrée à votre arrivée', 'planner.mondayWarning': 'À noter : cette date correspond généralement à la fermeture du lundi pour le nettoyage. Vérifiez localement avant de partir.', 'planner.interestNone': 'Flâner au gré des envies',
      'interest.spices': 'Épices & épicerie', 'interest.crafts': 'Artisanat & souvenirs', 'interest.argan': 'Argan & soins', 'interest.food': 'Une petite pause gourmande', 'interest.textiles': 'Textiles & trouvailles du quotidien',
      'route.arriveTitle': 'Arriver et prendre ses repères', 'route.arriveText': 'Repérez votre entrée et son éventuel panneau, gardez-en une photo et choisissez un lieu de rendez-vous avant d’entrer dans les allées.', 'route.pauseTitle': 'Faire une vraie pause', 'route.pauseText': 'Ralentissez, buvez un peu d’eau et goûtez quelque chose si une spécialité vous tente.', 'route.returnTitle': 'Retrouver la sortie', 'route.returnText': 'Gardez quelques minutes pour revenir à l’entrée que vous avez empruntée.', 'route.gateReturn': 'Si le panneau correspond, utilisez votre repère de porte {n} pour le retour.', 'route.wanderTitle': 'Suivre sa curiosité', 'route.wanderText': 'Flânez sans vous presser, observez le rythme du quartier et arrêtez-vous là où votre curiosité vous mène.',
      'finds.kicker': 'QUELQUES BELLES TROUVAILLES', 'finds.title': 'Suivez une couleur.<br>Suivez un parfum.', 'finds.intro': 'Le souk est un marché vivant, fait de choses utiles et de jolies découvertes. Suivez votre curiosité, comparez quelques échoppes et gardez des idées pour plus tard.',
      'filter.all': 'Tout voir', 'filter.taste': 'Saveurs & parfums', 'filter.craft': 'Artisanat & maison', 'filter.wear': 'À porter & emporter', 'filter.aria': 'Filtrer les idées du marché',
      'saved.eyebrow': 'VOTRE SÉLECTION', 'saved.title': 'À garder en tête', 'saved.clear': 'Tout effacer', 'saved.countOne': '1 idée enregistrée', 'saved.countMany': '{n} idées enregistrées', 'saved.empty': 'Touchez le cœur d’une idée pour la retrouver ici.', 'saved.remove': 'Retirer {name} de votre sélection', 'saved.removeButton': 'Retirer',
      'card.save': 'Ajouter {name} à votre sélection', 'card.unsave': 'Retirer {name} de votre sélection', 'card.lookFor': 'Une bonne question',
      'more.kicker': 'DÉCOUVRIR AGADIR', 'more.title': 'Le marché et la région.<br>Agadir à découvrir.', 'more.intro': 'Retrouvez des conseils pratiques, un plan du marché et de courts articles sur Agadir et ses environs.', 'more.mapTitle': 'Voir le plan du marché', 'more.mapText': 'Consultez le plan du marché ou regardez autour d’une illustration animée.', 'more.openMap': 'Ouvrir le plan du marché', 'more.soukTitle': 'Le guide complet du souk', 'more.soukText': 'Jours d’ouverture, achats respectueux, repères pour se déplacer et conseils pratiques.', 'more.historyTitle': 'Agadir, son histoire', 'more.historyText': 'Un récit plus approfondi de l’histoire d’Agadir, avec des photographies authentiques de 1930 et des visites filmées du marché.', 'more.cultureTitle': 'Cuisine, langues & culture', 'more.cultureText': 'Découvrez quelques traditions amazighes et du Souss à travers les plats et les mots.', 'more.landTitle': 'Le paysage du Souss', 'more.landText': 'L’arganier, l’agriculture et les enjeux de l’eau dans la région.', 'more.nearbyTitle': 'Au-delà du marché', 'more.nearbyText': 'Des idées de sorties vers la plage, la Kasbah, les vallées ou les villes voisines.', 'more.read': 'Lire le guide ↗', 'more.languageNote': 'Le guide, les articles détaillés et les outils sont disponibles en six langues : anglais, français, arabe, espagnol, allemand et italien.',
      'navigate.kicker': 'RETROUVER SON CHEMIN', 'navigate.title': 'Treize portes.<br>Un repère tout simple.', 'navigate.intro': 'Le marché est assez vaste pour aimer s’y perdre un peu. Photographiez votre entrée et tout panneau utile, choisissez un point de rendez-vous et ressortez par là.', 'navigate.map': 'Ouvrir la carte externe', 'navigate.mapNote': 'Le repère ouvre une carte externe. Dans le marché, suivez les panneaux présents et utilisez une photo ou un point de repère pour retrouver votre entrée.',
      'gate.eyebrow': 'CHOISIR UN POINT DE RENDEZ-VOUS', 'gate.title': 'Garder un repère pour votre entrée', 'gate.help': 'Si votre entrée affiche un numéro, choisissez-le ici. Ce rappel personnel n’est ni un annuaire officiel des portes ni un plan des sections.', 'gate.empty': 'Enregistrez ici le numéro affiché, ou utilisez une photo ou un point de repère.', 'gate.selected': 'Le numéro {n} est enregistré comme rappel. Vérifiez qu’il correspond au panneau de votre entrée.', 'gate.clear': 'Effacer ce choix', 'gate.selectAria': 'Choisir un numéro de porte comme rappel personnel', 'gate.buttonAria': 'Enregistrer le numéro {n} comme rappel personnel',
      'field.kicker': 'BIEN VISITER, C’EST AUSSI BIEN ACCUEILLIR', 'field.title': 'La curiosité<br>va à tout le monde.', 'field.intro': 'Un peu de patience et un bonjour chaleureux valent mieux qu’un marchandage parfait. C’est d’abord un marché de quartier : prenez votre temps et échangez simplement.',
      'guest.helloTitle': 'Commencez par salam', 'guest.hello': 'Un bonjour ouvre la conversation. Demandez le prix et s’il est fixe avant de négocier.', 'guest.bargainTitle': 'Marchandez avec le sourire', 'guest.bargain': 'Pour certains objets et souvenirs, une offre cordiale fait partie de l’échange. Pour la nourriture ou un prix affiché, demandez simplement. Remerciez si cela ne vous convient pas.', 'guest.photoTitle': 'Demandez avant un gros plan', 'guest.photo': 'Les personnes ne sont pas un décor. Demandez avant de photographier de près un vendeur, un client ou son étal.', 'guest.careTitle': 'Gardez vos affaires près de vous', 'guest.care': 'Dans les allées fréquentées, préférez un sac fermé, un peu d’argent discret et un point de rendez-vous pour votre groupe.', 'guest.dayTitle': 'Vérifiez le jour du marché', 'guest.day': 'Le rythme habituel va du mardi au dimanche ; le lundi est souvent consacré au nettoyage. Les horaires peuvent changer pendant le Ramadan, les fêtes ou les événements locaux : renseignez-vous avant de partir.', 'guest.comfortTitle': 'Prévoyez une visite confortable', 'guest.comfort': 'Portez des chaussures confortables, emportez de l’eau et faites des pauses. Si vous avez besoin d’un accès sans marche, vérifiez l’entrée et le parcours sur place avant votre visite.', 'guest.browseTitle': 'Faites un tour avant de choisir', 'guest.browse': 'Parcourez d’abord quelques allées et comparez plusieurs étals avant d’acheter. Le choix et la qualité varient ; rien ne vous oblige à décider au premier arrêt.', 'guest.quantityTitle': 'Confirmez la quantité', 'guest.quantity': 'Pour les articles vendus au poids ou en lot, demandez la quantité et le prix total. Confirmez le montant avant que le vendeur prépare votre achat.', 'guest.labelsTitle': 'Lisez les étiquettes et demandez', 'guest.labels': 'Vérifiez les ingrédients, la quantité et l’usage prévu des produits emballés et des huiles. Signalez vos allergies et demandez si une huile est alimentaire ou destinée aux soins.', 'guest.budgetTitle': 'Fixez un budget qui vous convient', 'guest.budget': 'Décidez de la somme que vous souhaitez consacrer à vos achats. Gardez l’argent nécessaire à portée de main et demandez le total avant de payer.', 'guest.packTitle': 'Pensez au transport', 'guest.pack': 'Pour la poterie et les objets fragiles, vérifiez l’article et demandez comment le protéger pour le trajet. Prenez un sac réutilisable si vous en avez un.', 'guest.returnTitle': 'Préparez le retour', 'guest.return': 'Repérez votre entrée et convenez d’un lieu de rendez-vous avec votre groupe avant de vous séparer. Décidez comment rentrer et confirmez le point de prise en charge.',
      'phrases.kicker': 'QUELQUES MOTS DE DARIJA', 'phrases.title': 'Un petit lexique.<br>Un bonjour plus chaleureux.', 'phrases.intro': 'Touchez une phrase pour copier l’arabe et sa prononciation simplifiée. Pas besoin de viser la perfection : l’attention compte déjà.', 'phrases.copyAria': 'Copier la phrase {phrase}', 'phrases.copied': 'Phrase copiée — shukran !',
      'faq.kicker': 'JUSTE AVANT DE PARTIR', 'faq.title': 'Encore quelques<br>bonnes questions.', 'faq.intro': 'Les habitudes du marché peuvent changer. En cas de doute, demandez à votre hébergement ou à une personne du quartier le jour même.', 'faq.q1': 'Le Souk El Had est-il ouvert le lundi ?', 'faq.a1': 'Il est généralement fermé le lundi pour le nettoyage hebdomadaire. Prévoyez une visite du mardi au dimanche et vérifiez les changements liés aux fêtes ou aux saisons.', 'faq.q2': 'Combien de temps faut-il prévoir ?', 'faq.a2': 'Environ 90 minutes suffisent pour une première visite ciblée. Prévoyez deux à trois heures pour flâner, comparer, manger et faire des pauses.', 'faq.q3': 'Faut-il apporter de l’argent liquide ?', 'faq.a3': 'Oui. De petits billets en dirhams marocains sont pratiques ; beaucoup de petites échoppes n’acceptent pas la carte. Gardez votre budget à part et demandez le total avant de payer.', 'faq.q4': 'Le marché est-il accessible sans marche ou en fauteuil ?', 'faq.a4': 'L’accès dépend de l’entrée, des allées, des boutiques et de l’affluence. Le marché est vaste et peut être fréquenté : renseignez-vous localement sur vos besoins précis avant votre visite.', 'faq.q5': 'Comment éviter de me perdre ?', 'faq.a5': 'Photographiez votre entrée et tout panneau utile, choisissez un point de rendez-vous et ressortez par la même entrée. Demandez de l’aide au personnel si besoin.', 'faq.q6': 'Puis-je prendre des photos ?', 'faq.a6': 'L’architecture et les étals sont beaux à regarder, mais demandez la permission avant de photographier des personnes ou leur étal de près.',
      'closing.kicker': 'PRENEZ VOTRE TEMPS', 'closing.title': 'Partez avec un plan.<br>Revenez avec une histoire.', 'closing.text': 'Le secret du Souk El Had : quelques repères, et beaucoup de place pour l’imprévu.', 'closing.button': 'Créer mon petit parcours',
      'footer.note': 'Un guide indépendant pour les visiteurs. Les informations pratiques sont des repères ; horaires et conditions d’accès peuvent changer.', 'footer.source': 'Informations générales : Visit Agadir', 'footer.top': 'Retour en haut ↑', 'footer.hoursNote': 'Horaires indicatifs ; vérifiez sur place.', 'toast.copied': 'Copié dans le presse-papiers.', 'toast.saved': 'Enregistré sur cet appareil.', 'toast.saveError': 'Ce navigateur n’a pas pu enregistrer votre plan.', 'toast.cleared': 'Votre sélection a été effacée.', 'toast.gateCleared': 'Repère d’entrée effacé.', 'toast.copyError': 'Copie impossible automatiquement. Réessayez.'
    },
    ar: {
      'meta.title': 'سوق الأحد، أكادير — دليل الزائر',
      'meta.description': 'دليل عملي ولطيف لزيارة سوق الأحد في أكادير، المغرب. خطّط لزيارتك، تعرّف على المكان وتسوق باحترام.',
      'meta.exploreDescription': 'اكتشف سوق الأحد وتاريخ أكادير وثقافة سوس والزراعة والأماكن القريبة من خلال أدلة عملية للزوار.',
      'meta.faqDescription': 'إجابات واضحة عن أيام الفتح المعتادة والنقود وإمكانية الوصول ومدة الزيارة وآداب التسوق في سوق الأحد.',
      'meta.fieldDescription': 'نصائح عملية للتجول في سوق الأحد باحترام، مع عبارات مفيدة بالدارجة المغربية.',
      'meta.marketDescription': 'تعرّف على فئات المنتجات في سوق الأحد وقارن بينها واحفظ أفكاراً لزيارتك.',
      'meta.plannerDescription': 'أنشئ خطة مرنة لزيارة سوق الأحد واحفظها على جهازك بحسب وقتك واهتماماتك.',
      'meta.visitDescription': 'خطط لزيارة سوق الأحد مع معلومات عن أيام الفتح والاتجاهات والوقت والأغراض المفيدة.',
      'meta.wayfindingDescription': 'احفظ تذكيراً شخصياً بمدخلك ونصائح عملية للتعرّف على الطريق في سوق الأحد بأكادير.',
      'a11y.skip': 'انتقل إلى المحتوى',
      'brand.tagline': 'أكادير · المغرب', 'brand.aria': 'الصفحة الرئيسية لدليل سوق الأحد',
      'nav.visit': 'قبل الزيارة', 'nav.planner': 'خطّط لزيارتك', 'nav.finds': 'دليل السوق', 'nav.map': 'خريطة السوق', 'nav.explore': 'استكشف المزيد', 'nav.notes': 'نصائح للزيارة', 'nav.language': 'اختر اللغة', 'home.backGuide': 'العودة إلى جميع صفحات الدليل', 'home.continueAria': 'تابع الاستكشاف', 'nav.cta': 'خطّط لزيارتك', 'nav.mainAria': 'التنقل الرئيسي', 'nav.open': 'افتح قائمة التنقل', 'nav.close': 'أغلق قائمة التنقل',
      'hero.imageAlt': 'رسم توضيحي مستوحى من البوابة المقوسة والأزقة النابضة بالحياة في سوق الأحد بأكادير', 'hero.modelAria': 'رسم توضيحي لتوزيع سوق الأحد. اسحب لاستكشافه.', 'hero.stamp.aria': 'نظرة سريعة على سوق الأحد',
      'hero.eyebrow': 'سوق حقيقي، لا قائمة مهام', 'hero.title1': 'ضياع أقلّ.', 'hero.title2': 'ومتعة أكثر.',
      'hero.description': 'رفيق عملي وهادئ في سوق الأحد في أكادير، المعروف أيضاً باسم Souk Al Ahad: ما الذي تتوقعه، وكيف تتعرّف على المكان، وكيف تعود بذكرى جميلة.',
      'hero.primary': 'خطّط لزيارتك', 'hero.secondary': 'ابدأ بالمعلومات المهمة', 'hero.footnote': 'تجوّل بهدوء · اترك مجالاً للمفاجآت · استمتع بإيقاع السوق',
      'hero.stamp.overline': 'حجم السوق', 'hero.stamp.unit': ' هكتار', 'hero.stamp.caption': 'اترك لنفسك وقتاً للتجوّل.', 'hero.caption': 'سوق الأحد · أكادير، المغرب',
      'facts.aria': 'معلومات عن السوق', 'facts.area': 'هكتاراً للاستكشاف', 'facts.shops': 'متجر', 'facts.gates': 'بوابة', 'facts.kind': 'حياة', 'facts.market': 'السوق اليومية',
      'story.kicker': 'الاسم والمكان', 'story.title': 'يعني الاسم يوم الأحد.<br>وقصته من أكادير.', 'story.copy': 'تعني كلمة «الأحد» يوم السوق، وتُذكّر بالسوق الأسبوعي الذي كان يُقام في تالبرجت القديمة. بعد زلزال عام 1960، أُعيد إنشاء السوق في أمسيرنات. وما زال اليوم مكاناً للتجارة اليومية ووجهةً محبوبة للزوار.', 'story.note': 'تعال لاكتشاف المنتجات الجميلة، ولاحظ أيضاً تفاصيل الحياة اليومية من حولك.',
      'visit.kicker': 'قبل أن تذهب', 'visit.title': 'زيارة جميلة تبدأ<br>من التفاصيل الصغيرة.', 'visit.intro': 'بعض المعلومات العملية تجعل السوق الواسع أسهل للاستكشاف. قد تتغير ساعات العمل؛ اعتبر هذه التفاصيل نقطة انطلاق لا وعداً ثابتاً.',
      'hours.eyebrow': 'مواعيد السوق', 'hours.title': 'اختر يوم زيارتك', 'hours.dateLabel': 'متى تفكر في الزيارة؟', 'hours.statusLoading': 'جارٍ التحقق من يوم السوق…', 'hours.usualLabel': 'النمط المعتاد:', 'hours.usual': 'من الثلاثاء إلى الأحد، تقريباً 09:00–20:00.', 'hours.note': 'يُغلق السوق عادةً يوم الاثنين للتنظيف الأسبوعي. لزيارة أكثر هدوءاً، تعال في وقت مبكر من أحد أيام الأسبوع. قد تتغير الساعات في رمضان والأعياد والمناسبات المحلية؛ تحقق في يوم الزيارة.', 'hours.closedStatus': 'مغلق عادةً — تنظيف أسبوعي', 'hours.openStatus': 'يوم مفتوح عادةً (الثلاثاء إلى الأحد)',
      'access.eyebrow': 'الوصول إلى السوق', 'access.title': 'اتجه نحو الأسوار', 'access.text': 'يقع السوق في وسط أكادير. يمكنك الوصول بسيارة أجرة أو حافلة أو سيارة خاصة أو سيراً على الأقدام، حسب مكان إقامتك.', 'access.directions': 'افتح الاتجاهات', 'access.addressNote': 'تستخدم بعض الخرائط العامة هذا العنوان للبحث؛ تحقّق من الموقع الحالي قبل الانطلاق.',
      'time.eyebrow': 'مدة الزيارة', 'time.title': 'دع يومك يسير بهدوء', 'time.quick': 'لجولة أولى مركّزة', 'time.slow': 'للتجوّل والتذوق والتمهّل', 'time.note': 'هذه اقتراحات للتخطيط وليست جولة محددة بالدقائق. أمتع المحطات قد تكون غير مخططة.',
      'cash.eyebrow': 'النقود والراحة', 'cash.title': 'أشياء بسيطة خذها معك', 'cash.one': 'أوراق نقدية صغيرة بالدرهم المغربي؛ قبول البطاقات محدود.', 'cash.two': 'حذاء مريح وماء وحقيبة تُغلق بإحكام.', 'cash.three': 'صورة لمدخل السوق أو لافتته، ونقطة واضحة للقاء.', 'cash.note': 'تختلف المداخل والأرضيات داخل السوق. إذا كنت تحتاج إلى مدخل بلا درجات، فتحقق محلياً قبل الذهاب.',
      'planner.kicker': 'اجعلها زيارتك الخاصة', 'planner.title': 'يوم في السوق<br>على طريقتك.', 'planner.intro': 'اختر وقتك وبعض اهتماماتك. سنرتب لك مساراً مرناً يمكنك حفظه على هذا الجهاز، من دون حساب أو جولة ملزمة.', 'planner.durationLabel': 'كم من الوقت لديك؟', 'planner.minutes': 'دقيقة', 'planner.hours': 'ساعات', 'planner.interestLabel': 'ما الذي يثير فضولك؟', 'planner.hint': 'اترك مساحة لشيء لم تأتِ من أجله.', 'planner.build': 'أنشئ مساري', 'planner.yourRoute': 'مسارك الصغير', 'planner.outputTitle': 'المسار الجيد مرن.', 'planner.outputIntro': 'اجعل البوابات علامات استدلال لا خط نهاية. إليك خطة بسيطة تناسب وقتك.', 'planner.save': 'احفظ هذه الخطة', 'planner.saved': 'تم حفظ الخطة', 'planner.share': 'انسخ / شارك', 'planner.savedNote': 'تبقى خطتك محفوظة على هذا الجهاز.', 'planner.savedSuccess': 'حُفظت على هذا الجهاز، وجاهزة لزيارتك.', 'planner.minute': 'دقيقة', 'planner.total45': '45 دقيقة', 'planner.total90': '90 دقيقة', 'planner.total180': 'ساعتان إلى 3', 'planner.shareTitle': 'خطتي لزيارة سوق الأحد', 'planner.shareLead': 'مسار صغير في سوق الأحد، أكادير', 'planner.planDate': 'يوم الزيارة', 'planner.planTime': 'وقت التجوّل', 'planner.planGate': 'علامة المدخل', 'planner.noGate': 'اختر مدخلاً عند الوصول', 'planner.mondayWarning': 'تنبيه: يصادف هذا اليوم عادةً إغلاق السوق يوم الاثنين للتنظيف. تحقق محلياً قبل الانطلاق.', 'planner.interestNone': 'تجوّل حسب ما يلفت انتباهك',
      'interest.spices': 'التوابل ومؤونة المطبخ', 'interest.crafts': 'الحرف والهدايا', 'interest.argan': 'الأركان والعناية', 'interest.food': 'وجبة خفيفة لذيذة', 'interest.textiles': 'الأقمشة ومستلزمات الحياة اليومية',
      'route.arriveTitle': 'ابدأ وتعرّف على المكان', 'route.arriveText': 'لاحظ المدخل وأي لافتة عنده، واحتفظ بصورة، واتفق على نقطة للقاء قبل الدخول إلى الأزقة.', 'route.pauseTitle': 'خذ استراحة هادئة', 'route.pauseText': 'تمهّل واشرب الماء، وتذوّق شيئاً صغيراً إذا جذبك أحد الأطباق.', 'route.returnTitle': 'اعرف طريق العودة', 'route.returnText': 'خصص بضع دقائق للعودة إلى المدخل الذي دخلت منه.', 'route.gateReturn': 'إذا وافق الرقم اللافتة، فاستخدم تذكير البوابة {n} للعودة.', 'route.wanderTitle': 'اتبع فضولك', 'route.wanderText': 'تجوّل بهدوء، لاحظ إيقاع الحياة اليومية وتوقف حيثما جذبك شيء.',
      'finds.kicker': 'أفكار لاكتشاف السوق', 'finds.title': 'اتبع لوناً.<br>اتبع عطراً.', 'finds.intro': 'السوق مكان للتجارة اليومية والاكتشافات الجميلة. اختر ما يثير فضولك، وقارن بين الباعة، واحفظ أفكارك لوقت لاحق.',
      'filter.all': 'كل الأفكار', 'filter.taste': 'النكهات والروائح', 'filter.craft': 'الحرف والمنزل', 'filter.wear': 'للّبس والحمل', 'filter.aria': 'تصفية أفكار السوق',
      'saved.eyebrow': 'قائمتك المختارة', 'saved.title': 'أفكار لرحلتك', 'saved.clear': 'امسح الكل', 'saved.countOne': 'فكرة واحدة محفوظة', 'saved.countMany': 'أفكار محفوظة: {n}', 'saved.empty': 'اضغط على رمز القلب لحفظ فكرة هنا.', 'saved.remove': 'أزل {name} من قائمتك', 'saved.removeButton': 'إزالة',
      'card.save': 'احفظ {name} في قائمتك', 'card.unsave': 'أزل {name} من قائمتك', 'card.lookFor': 'سؤال مفيد',
      'more.kicker': 'اكتشف أكادير', 'more.title': 'تعرّف على السوق.<br>واكتشف أكادير.', 'more.intro': 'نصائح واضحة للزوار، وخريطة للسوق، وموضوعات قصيرة عن أكادير والمناطق المحيطة.', 'more.mapTitle': 'شاهد مخطط السوق', 'more.mapText': 'استخدم خريطة السوق أو شاهد رسماً متحركاً لتوزيعه.', 'more.openMap': 'افتح خريطة السوق', 'more.soukTitle': 'الدليل الكامل للسوق', 'more.soukText': 'أيام الفتح، والتسوّق باحترام، والتعرّف على الممرات، ونصائح عملية أخرى.', 'more.historyTitle': 'أكادير في سياقها التاريخي', 'more.historyText': 'تعرّف على تاريخ أكادير بتفصيل أكبر، مع صور أرشيفية أصلية من عام 1930 وجولات مصوّرة في السوق.', 'more.cultureTitle': 'الطعام واللغة والثقافة', 'more.cultureText': 'اكتشف بعض تقاليد الأمازيغ وسوس من خلال الأطباق والكلمات اليومية.', 'more.landTitle': 'طبيعة سوس', 'more.landText': 'نظرة أقرب إلى الأركان والزراعة وضغوط المياه في المنطقة.', 'more.nearbyTitle': 'ما وراء السوق', 'more.nearbyText': 'أفكار لزيارة الشاطئ والقصبة والوديان الجبلية والبلدات القريبة.', 'more.read': 'اقرأ الدليل ↗', 'more.languageNote': 'الدليل والمقالات المطوّلة وأدوات الزيارة متاحة بست لغات: الإنجليزية والفرنسية والعربية والإسبانية والألمانية والإيطالية.',
      'navigate.kicker': 'اعرف طريق العودة', 'navigate.title': 'ثلاث عشرة بوابة.<br>وعلامة سهلة.', 'navigate.intro': 'السوق واسع بما يكفي لتستمتع بالتجوّل. صوّر المدخل وأي لافتة، واتفق على نقطة لقاء، ثم عد من الطريق نفسه.', 'navigate.map': 'افتح الخريطة الخارجية', 'navigate.mapNote': 'يفتح الرابط خريطة خارجية. داخل السوق، اتبع اللافتات الموجودة واستخدم صورة أو علامة مميزة للعثور على مدخلك.',
      'gate.eyebrow': 'اختر نقطة لقاء', 'gate.title': 'احفظ تذكيراً بمدخلك', 'gate.help': 'إذا كان على مدخلك رقم ظاهر، فاختره هنا. هذا تذكير شخصي وليس دليلاً رسمياً للبوابات أو خريطة لأقسام السوق.', 'gate.empty': 'احفظ هنا الرقم الظاهر على اللافتة، أو استخدم صورة أو علامة مميزة للتذكّر.', 'gate.selected': 'حُفظ الرقم {n} كتذكير. تأكد من مطابقته للرقم الظاهر عند مدخلك.', 'gate.clear': 'امسح تذكير المدخل', 'gate.selectAria': 'اختر رقم بوابة كتذكير شخصي', 'gate.buttonAria': 'احفظ رقم البوابة {n} كتذكير شخصي',
      'field.kicker': 'زائر لطيف، ويوم أجمل', 'field.title': 'الفضول يليق<br>بالجميع.', 'field.intro': 'الصبر والتحية الودية أهم من الوصول إلى أفضل صفقة. هذا سوق الحي أولاً؛ خذ وقتك وتواصل ببساطة واحترام.',
      'guest.helloTitle': 'ابدأ بالسلام', 'guest.hello': 'التحية تفتح باب الحديث. اسأل عن السعر وهل هو ثابت قبل أن تبدأ بالمساومة.', 'guest.bargainTitle': 'ساوم بلطف', 'guest.bargain': 'قد تكون المساومة الودية جزءاً من شراء بعض الحرف والهدايا. أما الطعام أو الأسعار المكتوبة، فاسأل ببساطة. اعتذر بلطف إن لم يناسبك السعر.', 'guest.photoTitle': 'استأذن قبل التصوير القريب', 'guest.photo': 'الناس ليسوا جزءاً من المشهد. استأذن قبل تصوير الباعة أو المتسوقين أو بضائعهم عن قرب.', 'guest.careTitle': 'انتبه لأغراضك الصغيرة', 'guest.care': 'في الأزقة المزدحمة، استخدم حقيبة مغلقة، واحمل النقود بعيداً عن الأنظار، وحدد نقطة لقاء لمجموعتك.', 'guest.dayTitle': 'تحقق من يوم السوق', 'guest.day': 'عادةً يفتح السوق من الثلاثاء إلى الأحد، ويُخصّص يوم الاثنين غالباً للتنظيف. قد تتغير الساعات في رمضان والأعياد والفعاليات المحلية؛ لذلك تحقق قبل الانطلاق.', 'guest.comfortTitle': 'اجعل جولتك مريحة', 'guest.comfort': 'ارتدِ حذاءً مريحاً واحمل الماء وخذ استراحة عند الحاجة. إذا كنت تحتاج إلى مسار بلا درجات، فتحقق محلياً من المدخل والطريق قبل الزيارة.', 'guest.browseTitle': 'تجوّل قبل أن تختار', 'guest.browse': 'ألقِ نظرة أولاً وقارن بين بضعة متاجر قبل الشراء. تختلف البضائع والجودة، ولا داعي لاتخاذ القرار عند أول محطة.', 'guest.quantityTitle': 'اتفق على الكمية', 'guest.quantity': 'إذا كان المنتج يباع بالوزن أو ضمن مجموعة، فاسأل عن الكمية والسعر الإجمالي. أكد الكمية قبل أن يجهز البائع مشترياتك.', 'guest.labelsTitle': 'اقرأ الملصق واسأل', 'guest.labels': 'تحقق من المكونات والكمية وطريقة الاستعمال على المنتجات المعبأة والزيوت. اسأل عن مسببات الحساسية وما إذا كان الزيت للطعام أم للعناية الشخصية.', 'guest.budgetTitle': 'حدد ميزانية تناسبك', 'guest.budget': 'حدد المبلغ الذي يناسبك قبل التجول. اجعل المبلغ الذي تحتاجه في متناول يدك، واسأل عن الإجمالي قبل الدفع.', 'guest.packTitle': 'خطط لحمل مشترياتك', 'guest.pack': 'افحص الفخار والأغراض القابلة للكسر، واسأل عن طريقة تغليفها للرحلة. أحضر حقيبة قابلة لإعادة الاستخدام إن توفرت.', 'guest.returnTitle': 'خطط لطريق العودة', 'guest.return': 'تذكر رقم المدخل واتفق مع مجموعتك على مكان للقاء. حدد وسيلة العودة وتأكد من مكان الالتقاء أو النقل قبل المغادرة.',
      'phrases.kicker': 'بعض الكلمات بالدارجة', 'phrases.title': 'عبارات بسيطة.<br>وتحية أدفأ.', 'phrases.intro': 'اضغط على أي عبارة لنسخها بالعربية مع طريقة نطق مبسطة. لا تقلق من النطق المثالي؛ المحاولة بحد ذاتها جميلة.', 'phrases.copyAria': 'انسخ العبارة {phrase}', 'phrases.copied': 'تم نسخ العبارة — شكراً!',
      'faq.kicker': 'قبل الانطلاق', 'faq.title': 'أسئلة أخيرة<br>مفيدة.', 'faq.intro': 'قد تتغير مواعيد السوق. عند الشك، اسأل مكان إقامتك أو شخصاً محلياً يوم الزيارة.', 'faq.q1': 'هل يفتح سوق الأحد يوم الاثنين؟', 'faq.a1': 'يُغلق عادةً يوم الاثنين للتنظيف الأسبوعي. خطط لزيارتك من الثلاثاء إلى الأحد، وتحقق من تغييرات الأعياد أو المواسم قبل السفر.', 'faq.q2': 'كم من الوقت أحتاج؟', 'faq.a2': 'نحو 90 دقيقة تكفي لزيارة أولى ومركّزة. خصص ساعتين إلى ثلاث ساعات للتجوّل والمقارنة وتناول الطعام والاستراحة.', 'faq.q3': 'هل أحضر نقوداً؟', 'faq.a3': 'نعم. تفيد الأوراق النقدية الصغيرة بالدرهم المغربي؛ قد لا تقبل الأكشاك الصغيرة البطاقات. افصل ميزانية التسوق واسأل عن المبلغ كاملاً قبل الدفع.', 'faq.q4': 'هل السوق مناسب للكراسي المتحركة أو بلا درجات؟', 'faq.a4': 'تختلف إمكانية الوصول حسب البوابة والممرات والمتاجر والازدحام. السوق واسع وقد يكون مزدحماً؛ استفسر محلياً عن احتياجاتك الخاصة قبل الزيارة.', 'faq.q5': 'كيف أتجنب الضياع؟', 'faq.a5': 'التقط صورة لمدخلك أو لأي لافتة، واتفق على نقطة لقاء واضحة، ثم عد إلى المدخل نفسه. اسأل العاملين في السوق إن احتجت للمساعدة.', 'faq.q6': 'هل يمكنني التقاط الصور؟', 'faq.a6': 'العمارة والبضائع جميلة، لكن استأذن قبل تصوير الأشخاص أو الأكشاك عن قرب.',
      'closing.kicker': 'خذ وقتك', 'closing.title': 'اذهب مع خطة.<br>عُد بقصة.', 'closing.text': 'سرّ سوق الأحد بسيط: بعض علامات الاستدلال، ومساحة واسعة للمفاجآت.', 'closing.button': 'أنشئ مسارك الصغير',
      'footer.note': 'دليل مستقل للزوار. المعلومات العملية نقطة بداية؛ قد تتغير ساعات العمل وإمكانية الوصول.', 'footer.source': 'معلومات السوق من Visit Agadir', 'footer.top': 'العودة إلى الأعلى ↑', 'footer.hoursNote': 'الساعات تقريبية؛ تحقق محلياً.', 'toast.copied': 'نُسخ النص.', 'toast.saved': 'حُفظ على هذا الجهاز.', 'toast.saveError': 'تعذر حفظ خطتك في هذا المتصفح.', 'toast.cleared': 'تم مسح قائمتك.', 'toast.gateCleared': 'تم مسح تذكير المدخل.', 'toast.copyError': 'تعذر النسخ تلقائياً. حاول مرة أخرى.'
    }
  };

  const MARKET = {
    en: [
      { id: 'spices', group: 'taste', icon: '', iconClass: 'find-icon--spices', title: 'Spices & pantry', desc: 'A fragrant stop for local herbs and pantry favourites such as amlou and honey. Slow down and smell before you buy.', tip: 'Ask what is in a blend, how it is used, and whether you can buy a small amount first.' },
      { id: 'argan', group: 'taste', icon: '', iconClass: 'find-icon--argan', title: 'Argan & care', desc: 'Argan products are closely tied to the region. You may also find soaps, oils and everyday care products.', tip: 'Check the label, ingredients and whether the oil is for food or cosmetic use. Don’t assume every bottle is the same.' },
      { id: 'crafts', group: 'craft', icon: '', iconClass: 'find-icon--craft', title: 'Ceramics & craft', desc: 'Colourful serving pieces, pottery and household objects make browsing as enjoyable as buying.', tip: 'Check for chips and ask how a fragile piece can be wrapped for your journey.' },
      { id: 'leather', group: 'wear', icon: '', iconClass: 'find-icon--leather', title: 'Leather & babouches', desc: 'Slippers, small leather goods and practical bags are easy to compare across several stalls.', tip: 'Look at seams, finish and comfort. Compare a few pieces before settling on a price.' },
      { id: 'textiles', group: 'wear', icon: '', iconClass: 'find-icon--textile', title: 'Textiles & woven things', desc: 'Scarves, cloth, baskets and home textiles bring colour without needing a big suitcase.', tip: 'Ask what a textile is made from and how it should be cared for.' },
      { id: 'food', group: 'taste', icon: '', iconClass: 'find-icon--food', title: 'A small market bite', desc: 'Let your senses lead you to a pause: a drink, a sweet bite or something fresh from the day’s trade.', tip: 'Ask the price and ingredients before ordering, especially if you have an allergy.' }
    ],
    fr: [
      { id: 'spices', group: 'taste', icon: '', iconClass: 'find-icon--spices', title: 'Épices & épicerie', desc: 'Herbes locales et produits régionaux comme l’amlou ou le miel : prenez le temps de sentir avant d’acheter.', tip: 'Demandez la composition, l’usage et s’il est possible d’en prendre une petite quantité.' },
      { id: 'argan', group: 'taste', icon: '', iconClass: 'find-icon--argan', title: 'Argan & soins', desc: 'Les produits à base d’argan sont liés à la région. Vous trouverez aussi savons, huiles et soins du quotidien.', tip: 'Vérifiez l’étiquette, les ingrédients et l’usage alimentaire ou cosmétique de l’huile.' },
      { id: 'crafts', group: 'craft', icon: '', iconClass: 'find-icon--craft', title: 'Poterie & artisanat', desc: 'Vaisselle colorée, poterie et objets de maison rendent la visite aussi agréable que l’achat.', tip: 'Vérifiez qu’il n’y a pas d’éclat et demandez un emballage adapté au voyage.' },
      { id: 'leather', group: 'wear', icon: '', iconClass: 'find-icon--leather', title: 'Cuir & babouches', desc: 'Babouches, petits accessoires en cuir et sacs pratiques se comparent facilement d’un étal à l’autre.', tip: 'Regardez les coutures, les finitions et le confort. Comparez avant de fixer un prix.' },
      { id: 'textiles', group: 'wear', icon: '', iconClass: 'find-icon--textile', title: 'Textiles & tissages', desc: 'Foulards, tissus, paniers et textiles de maison apportent de la couleur sans remplir une valise.', tip: 'Demandez la matière et les conseils d’entretien.' },
      { id: 'food', group: 'taste', icon: '', iconClass: 'find-icon--food', title: 'Une petite pause gourmande', desc: 'Laissez vos sens vous guider vers une pause : une boisson, une douceur ou un produit frais du jour.', tip: 'Demandez le prix et les ingrédients avant de commander, surtout en cas d’allergie.' }
    ],
    ar: [
      { id: 'spices', group: 'taste', icon: '', iconClass: 'find-icon--spices', title: 'التوابل ومؤونة المطبخ', desc: 'اكتشف الأعشاب المحلية ومنتجات المنطقة مثل أملو والعسل، وتمهّل لتشمّ الروائح قبل الشراء.', tip: 'اسأل عن مكونات الخلطة وطريقة استخدامها، وهل يمكنك شراء كمية صغيرة أولاً.' },
      { id: 'argan', group: 'taste', icon: '', iconClass: 'find-icon--argan', title: 'الأركان والعناية', desc: 'ترتبط منتجات الأركان بالمنطقة، وقد تجد أيضاً الصابون والزيوت ومنتجات العناية اليومية.', tip: 'تحقق من الملصق والمكونات وما إذا كان الزيت للطعام أو للاستعمال التجميلي.' },
      { id: 'crafts', group: 'craft', icon: '', iconClass: 'find-icon--craft', title: 'الفخار والحرف', desc: 'تجعل الأواني الملونة والفخار والأغراض المنزلية التجوّل ممتعاً حتى من دون شراء.', tip: 'تحقق من سلامة القطعة واسأل عن طريقة تغليفها للسفر.' },
      { id: 'leather', group: 'wear', icon: '', iconClass: 'find-icon--leather', title: 'الجلد والبلغة', desc: 'يمكنك مقارنة البلغة والمنتجات الجلدية الصغيرة والحقائب العملية بين البسطات.', tip: 'تفقد الخياطة والتشطيب والراحة، وقارن بين عدة قطع قبل الاتفاق على السعر.' },
      { id: 'textiles', group: 'wear', icon: '', iconClass: 'find-icon--textile', title: 'الأقمشة والمنسوجات', desc: 'الأوشحة والأقمشة والسلال والمنسوجات المنزلية تضيف لوناً من دون أن تثقل حقيبتك.', tip: 'اسأل عن نوع القماش وطريقة العناية به.' },
      { id: 'food', group: 'taste', icon: '', iconClass: 'find-icon--food', title: 'لقمة خفيفة من السوق', desc: 'اتبع حواسك وخذ استراحة مع مشروب أو حلوى أو شيء طازج من منتجات اليوم.', tip: 'اسأل عن السعر والمكونات قبل الطلب، خاصةً إذا كنت تعاني من حساسية.' }
    ]
  };

  const ROUTE_INTERESTS = {
    en: {
      spices: { title: 'Spices & pantry', tip: 'Smell, ask what is in a blend, and compare a couple of stalls before choosing.' },
      crafts: { title: 'Craft & keepsakes', tip: 'Handle pieces gently, look closely at the finish, and ask about packing for the trip home.' },
      argan: { title: 'Argan & care', tip: 'Check the label and intended use. Ask what is inside rather than relying on a product claim.' },
      food: { title: 'A little something to eat', tip: 'Pause for a drink or snack; ask the price before ordering.' },
      textiles: { title: 'Textiles & everyday finds', tip: 'Feel the material, ask how it is made, and compare before deciding.' },
      wander: { title: 'Wander by instinct', tip: 'Take a relaxed loop and let the market’s everyday rhythm set the pace.' }
    },
    fr: {
      spices: { title: 'Épices & épicerie', tip: 'Sentez, demandez la composition et comparez deux ou trois étals avant de choisir.' },
      crafts: { title: 'Artisanat & souvenirs', tip: 'Manipulez les objets avec soin, regardez les finitions et demandez un emballage de voyage.' },
      argan: { title: 'Argan & soins', tip: 'Vérifiez l’étiquette et l’usage. Demandez les ingrédients plutôt que de vous fier à une promesse.' },
      food: { title: 'Une petite pause gourmande', tip: 'Arrêtez-vous pour boire ou grignoter ; demandez le prix avant de commander.' },
      textiles: { title: 'Textiles & trouvailles du quotidien', tip: 'Touchez la matière, demandez comment elle est faite et comparez avant de choisir.' },
      wander: { title: 'Flâner au gré des envies', tip: 'Faites une boucle tranquille et laissez le rythme du marché guider vos pas.' }
    },
    ar: {
      spices: { title: 'التوابل ومؤونة المطبخ', tip: 'اشتمّ الروائح، واسأل عن مكونات الخلطة، وقارن بين بضع بسطات قبل الاختيار.' },
      crafts: { title: 'الحرف والهدايا', tip: 'تعامل مع القطع برفق، وتفقد التشطيب، واسأل عن تغليف مناسب للرحلة.' },
      argan: { title: 'الأركان والعناية', tip: 'تحقق من الملصق والاستخدام، واسأل عن المكونات قبل الاعتماد على وصف المنتج.' },
      food: { title: 'وجبة خفيفة لذيذة', tip: 'توقف لتشرب أو تأكل شيئاً، واسأل عن السعر قبل الطلب.' },
      textiles: { title: 'الأقمشة ومستلزمات الحياة اليومية', tip: 'تحسس القماش واسأل عن طريقة صنعه وقارن قبل أن تقرر.' },
      wander: { title: 'تجوّل حسب ما يلفت انتباهك', tip: 'قم بجولة هادئة ودع إيقاع السوق اليومي يحدد سرعتك.' }
    }
  };

  const PHRASES = {
    en: [
      { arabic: 'السلام عليكم', latin: 'Salam ʿalaykum', meaning: 'Hello · a friendly greeting' },
      { arabic: 'بشحال هادا؟', latin: 'Bshḥal hada?', meaning: 'How much is this?' },
      { arabic: 'واش الثمن ثابت؟', latin: 'Wash th-thaman thabit?', meaning: 'Is the price fixed?' },
      { arabic: 'شكراً بزاف', latin: 'Shukran bzzaf', meaning: 'Thank you very much' },
      { arabic: 'لا، شكراً', latin: 'La, shukran', meaning: 'No, thank you' },
      { arabic: 'واش نقدر نصوّر؟', latin: 'Wash nqder nsawwer?', meaning: 'May I take a photo?' }
    ],
    fr: [
      { arabic: 'السلام عليكم', latin: 'Salam ʿalaykum', meaning: 'Bonjour · salut amical' },
      { arabic: 'بشحال هادا؟', latin: 'Bshḥal hada?', meaning: 'Combien coûte ceci ?' },
      { arabic: 'واش الثمن ثابت؟', latin: 'Wash th-thaman thabit?', meaning: 'Le prix est-il fixe ?' },
      { arabic: 'شكراً بزاف', latin: 'Shukran bzzaf', meaning: 'Merci beaucoup' },
      { arabic: 'لا، شكراً', latin: 'La, shukran', meaning: 'Non, merci' },
      { arabic: 'واش نقدر نصوّر؟', latin: 'Wash nqder nsawwer?', meaning: 'Puis-je prendre une photo ?' }
    ],
    ar: [
      { arabic: 'السلام عليكم', latin: 'Salam ʿalaykum', meaning: 'مرحباً · تحية ودية' },
      { arabic: 'بشحال هادا؟', latin: 'Bshḥal hada?', meaning: 'بكم هذا؟' },
      { arabic: 'واش الثمن ثابت؟', latin: 'Wash th-thaman thabit?', meaning: 'هل السعر ثابت؟' },
      { arabic: 'شكراً بزاف', latin: 'Shukran bzzaf', meaning: 'شكراً جزيلاً' },
      { arabic: 'لا، شكراً', latin: 'La, shukran', meaning: 'لا، شكراً' },
      { arabic: 'واش نقدر نصوّر؟', latin: 'Wash nqder nsawwer?', meaning: 'هل يمكنني التقاط صورة؟' }
    ]
  };

  const extraLocales = window.SOUK_EXTRA_COPY || {};
  Object.assign(COPY, extraLocales.copy || {});
  for (const [locale, translations] of Object.entries(extraLocales.ui || {})) {
    COPY[locale] = { ...(COPY[locale] || {}), ...translations };
  }
  for (const [locale, translations] of Object.entries(extraLocales.pages || {})) {
    COPY[locale] = { ...(COPY[locale] || {}), ...translations };
  }
  Object.assign(MARKET, extraLocales.market || {});
  Object.assign(ROUTE_INTERESTS, extraLocales.route || {});
  Object.assign(PHRASES, extraLocales.phrases || {});

  const LOCALE_TAGS = { en: 'en-GB', fr: 'fr-MA', ar: 'ar-MA', es: 'es-ES', de: 'de-DE', it: 'it-IT' };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const storage = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      } catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (_) { return false; }
    },
    remove(key) {
      try { localStorage.removeItem(key); return true; }
      catch (_) { return false; }
    }
  };

  let language = storage.get(STORAGE_KEYS.language, 'en');
  if (!COPY[language]) language = 'en';
  let favorites = storage.get(STORAGE_KEYS.savedFinds, []);
  if (!Array.isArray(favorites)) favorites = [];
  let selectedGate = storage.get(STORAGE_KEYS.gate, null);
  let savedTrip = storage.get(STORAGE_KEYS.trip, null);
  let activeFilter = 'all';
  let currentPlan = null;
  let toastTimer;

  const tr = (key) => (COPY[language] && COPY[language][key]) || COPY.en[key] || key;
  const interpolate = (text, values) => Object.keys(values).reduce((result, key) => result.replaceAll(`{${key}}`, String(values[key])), text);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

  function setTranslatedText(element, value) {
    const icon = [...element.children].find((child) => child.hasAttribute('aria-hidden'));
    if (!icon) {
      if (value.includes('<br>')) {
        element.replaceChildren();
        value.split('<br>').forEach((part, index) => {
          if (index) element.append(document.createElement('br'));
          element.append(document.createTextNode(part));
        });
      } else {
        element.textContent = value;
      }
      return;
    }
    const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.textContent = `${value} `;
    else element.insertBefore(document.createTextNode(`${value} `), icon);
  }

  /**
   * Article pages are rendered server-side in the visitor's language. When the
   * saved language differs from the language the page arrived in, remember the
   * choice and reload so the article is rendered in that language too.
   */
  function syncServerLocale() {
    const stage = document.querySelector('[data-server-locale]');
    if (!stage) return false;

    const serverLocale = stage.dataset.serverLocale;
    if (serverLocale === language) return false;

    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `souk_lang=${language}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    location.reload();
    return true;
  }

  function applyStaticTranslations() {
    if (syncServerLocale()) return;
    $$('[data-i18n]').forEach((element) => {
      const value = COPY[language][element.dataset.i18n];
      if (value !== undefined) setTranslatedText(element, value);
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
      const value = COPY[language][element.dataset.i18nPlaceholder];
      if (value !== undefined) element.setAttribute('placeholder', value);
    });
    $$('[data-i18n-aria]').forEach((element) => {
      const value = COPY[language][element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute('aria-label', value);
    });
    $$('[data-i18n-alt]').forEach((element) => {
      const value = COPY[language][element.dataset.i18nAlt];
      if (value !== undefined) element.setAttribute('alt', value);
    });
    document.documentElement.lang = LOCALE_TAGS[language] || language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    const titleKey = document.body.dataset.titleKey;
    if (titleKey) {
      const pageTitle = tr(titleKey).replace(/<br\s*\/?\s*>/gi, ' ');
      document.title = titleKey === 'meta.title' ? pageTitle : `${pageTitle} | Souk El Had`;
    }
    const descriptionKey = document.body.dataset.descriptionKey;
    const description = $('meta[name="description"]');
    if (description && descriptionKey) description.content = tr(descriptionKey);
    const translatedDescription = description?.content || '';
    const metadata = {
      'meta[property="og:title"]': document.title,
      'meta[name="twitter:title"]': document.title,
      'meta[property="og:description"]': translatedDescription,
      'meta[name="twitter:description"]': translatedDescription,
      'meta[property="og:locale"]': ({ en: 'en_GB', fr: 'fr_MA', ar: 'ar_MA', es: 'es_ES', de: 'de_DE', it: 'it_IT' })[language]
    };
    Object.entries(metadata).forEach(([selector, content]) => {
      const element = $(selector);
      if (element) element.content = content;
    });
    const languageSelect = $('#language-select');
    if (languageSelect) languageSelect.value = language;
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    updateMenuLabel();
  }

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2500);
  }

  function agadirToday() {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }

  function formatWeekday(dateValue) {
    const date = new Date(`${dateValue}T12:00:00`);
    const locale = LOCALE_TAGS[language] || 'en-GB';
    return new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
  }

  function updateDayStatus() {
    const input = $('#visit-date');
    if (!input) return;
    if (!input.value) input.value = agadirToday();
    const date = new Date(`${input.value}T12:00:00`);
    const isMonday = date.getDay() === 1;
    const status = $('#day-status');
    status.classList.toggle('is-closed', isMonday);
    $('#day-status-text').textContent = `${formatWeekday(input.value)} · ${tr(isMonday ? 'hours.closedStatus' : 'hours.openStatus')}`;
  }

  function renderMarketCards() {
    const grid = $('#finds-grid');
    const cards = MARKET[language].filter((card) => activeFilter === 'all' || card.group === activeFilter);
    grid.innerHTML = '';
    if (!cards.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-filter';
      empty.textContent = tr('saved.empty');
      grid.append(empty);
      return;
    }
    cards.forEach((card) => {
      const saved = favorites.includes(card.id);
      const article = document.createElement('article');
      article.className = 'find-card';
      article.innerHTML = `
        <div class="find-card__top">
          <span class="find-icon ${card.iconClass}" aria-hidden="true"></span>
          <button class="favorite-button" type="button" data-favorite="${card.id}" aria-pressed="${saved}" aria-label="${escapeHtml(interpolate(tr(saved ? 'card.unsave' : 'card.save'), { name: card.title }))}"><span class="favorite-mark" aria-hidden="true"></span></button>
        </div>
        <h3>${escapeHtml(card.title)}</h3>
        <p class="find-card__desc">${escapeHtml(card.desc)}</p>
        <p class="find-tip"><strong>${escapeHtml(tr('card.lookFor'))}:</strong> ${escapeHtml(card.tip)}</p>`;
      grid.append(article);
    });
    renderSavedList();
  }

  function renderSavedList() {
    const shelf = $('#saved-shelf');
    const list = $('#saved-list');
    const count = $('#saved-count');
    shelf.hidden = favorites.length === 0;
    list.innerHTML = '';
    if (favorites.length === 1) count.textContent = tr('saved.countOne');
    else if (favorites.length > 1) count.textContent = interpolate(tr('saved.countMany'), { n: favorites.length });
    else count.textContent = '';

    const allCards = MARKET[language];
    favorites.forEach((id) => {
      const card = allCards.find((item) => item.id === id) || MARKET.en.find((item) => item.id === id);
      if (!card) return;
      const pill = document.createElement('span');
      pill.className = 'saved-pill';
      pill.innerHTML = `<span>${escapeHtml(card.title)}</span><button type="button" data-remove-favorite="${id}" aria-label="${escapeHtml(interpolate(tr('saved.remove'), { name: card.title }))}" title="${escapeHtml(tr('saved.removeButton'))}">×</button>`;
      list.append(pill);
    });
  }

  function renderGateTool() {
    const grid = $('#gate-grid');
    grid.innerHTML = '';
    for (let gate = 1; gate <= 13; gate += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gate-button';
      button.dataset.gate = String(gate);
      button.textContent = String(gate);
      button.setAttribute('aria-pressed', String(Number(selectedGate) === gate));
      button.setAttribute('aria-label', interpolate(tr('gate.buttonAria'), { n: gate }));
      grid.append(button);
    }
    const reminder = $('.gate-reminder');
    reminder.classList.toggle('is-set', Boolean(selectedGate));
    $('#gate-reminder-text').textContent = selectedGate
      ? interpolate(tr('gate.selected'), { n: selectedGate })
      : tr('gate.empty');
    $('#clear-gate').disabled = !selectedGate;
  }

  function renderPhrases() {
    const list = $('#phrase-list');
    list.innerHTML = '';
    PHRASES[language].forEach((phrase, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'phrase-button';
      button.dataset.phraseIndex = String(index);
      button.setAttribute('aria-label', interpolate(tr('phrases.copyAria'), { phrase: phrase.latin }));
      button.innerHTML = `
        <span class="phrase-arabic" lang="ar" dir="rtl">${escapeHtml(phrase.arabic)}</span>
        <span><span class="phrase-latin">${escapeHtml(phrase.latin)}</span><span class="phrase-meaning">${escapeHtml(phrase.meaning)}</span></span>
        <span class="phrase-copy-icon" aria-hidden="true"></span>`;
      list.append(button);
    });
  }

  function selectedInterests() {
    return $$('input[name="interest"]:checked').map((input) => input.value);
  }

  function durationLabel(minutes) {
    if (minutes === 45) return tr('planner.total45');
    if (minutes === 180) return tr('planner.total180');
    return tr('planner.total90');
  }

  function readPlanFromForm() {
    const selected = selectedInterests();
    return {
      date: $('#visit-date').value || agadirToday(),
      duration: Number($('input[name="duration"]:checked')?.value || 90),
      interests: selected.length ? selected : ['wander'],
      gate: selectedGate ? Number(selectedGate) : null
    };
  }

  function routeSteps(plan) {
    const isShort = plan.duration <= 45;
    const isLong = plan.duration >= 180;
    const arrival = isShort ? 5 : isLong ? 10 : 8;
    const pause = isShort ? 5 : isLong ? 15 : 10;
    const returnTime = isShort ? 5 : isLong ? 10 : 7;
    const browseTime = Math.max(1, plan.duration - arrival - pause - returnTime);
    const perInterest = Math.floor(browseTime / plan.interests.length);
    let remainder = browseTime % plan.interests.length;
    const steps = [{
      title: tr('route.arriveTitle'),
      text: tr('route.arriveText'),
      duration: arrival
    }];
    plan.interests.forEach((key) => {
      const interest = ROUTE_INTERESTS[language][key] || ROUTE_INTERESTS[language].wander;
      const allocated = perInterest + (remainder > 0 ? 1 : 0);
      remainder = Math.max(0, remainder - 1);
      steps.push({ title: interest.title, text: interest.tip, duration: allocated });
    });
    steps.push({ title: tr('route.pauseTitle'), text: tr('route.pauseText'), duration: pause });
    steps.push({
      title: tr('route.returnTitle'),
      text: plan.gate ? interpolate(tr('route.gateReturn'), { n: plan.gate }) : tr('route.returnText'),
      duration: returnTime
    });
    return steps;
  }

  function planText(plan) {
    const date = new Date(`${plan.date}T12:00:00`);
    const locale = LOCALE_TAGS[language] || 'en-GB';
    const formattedDate = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
    const interests = plan.interests.map((key) => (ROUTE_INTERESTS[language][key] || ROUTE_INTERESTS[language].wander).title).join(' · ');
    const gate = plan.gate ? String(plan.gate) : tr('planner.noGate');
    const steps = routeSteps(plan).map((step, index) => `${index + 1}. ${step.title} — ${step.duration} ${tr('planner.minute')}`).join('\n');
    return `${tr('planner.shareLead')}\n${tr('planner.planDate')}: ${formattedDate}\n${tr('planner.planTime')}: ${durationLabel(plan.duration)}\n${tr('planner.planGate')}: ${gate}\n${interests}\n\n${steps}`;
  }

  function renderItinerary(plan = currentPlan || readPlanFromForm()) {
    currentPlan = plan;
    const list = $('#itinerary-steps');
    list.innerHTML = '';
    const steps = routeSteps(plan);
    steps.forEach((step, index) => {
      const item = document.createElement('li');
      item.className = 'itinerary-step';
      item.innerHTML = `<span class="step-number">${index + 1}</span><span class="step-copy"><strong>${escapeHtml(step.title)}</strong><span>${escapeHtml(step.text)}</span></span><span class="step-duration">${step.duration} ${escapeHtml(tr('planner.minute'))}</span>`;
      list.append(item);
    });
    $('#itinerary-total').textContent = durationLabel(plan.duration);
    const monday = new Date(`${plan.date}T12:00:00`).getDay() === 1;
    $('#itinerary-intro').textContent = monday
      ? `${tr('planner.outputIntro')} ${tr('planner.mondayWarning')}`
      : tr('planner.outputIntro');
    const matches = savedTrip && savedTrip.date === plan.date && savedTrip.duration === plan.duration && JSON.stringify(savedTrip.interests) === JSON.stringify(plan.interests) && savedTrip.gate === plan.gate;
    $('#save-plan').querySelector('[data-i18n="planner.save"]').textContent = tr(matches ? 'planner.saved' : 'planner.save');
    $('#saved-note').textContent = matches ? tr('planner.savedSuccess') : tr('planner.savedNote');
  }

  function renderPage() {
    applyStaticTranslations();
    if ($('#visit-date')) updateDayStatus();
    if ($('#finds-grid')) renderMarketCards();
    if ($('#gate-grid')) renderGateTool();
    if ($('#phrase-list')) renderPhrases();
    if ($('#planner-form') && $('#itinerary-steps')) renderItinerary(currentPlan || readPlanFromForm());
  }

  function updateMenuLabel() {
    const button = $('.menu-toggle');
    if (button) button.setAttribute('aria-label', tr(button.getAttribute('aria-expanded') === 'true' ? 'nav.close' : 'nav.open'));
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.insetInlineStart = '-9999px';
    document.body.append(textarea);
    textarea.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
    textarea.remove();
    if (!copied) throw new Error('Clipboard unavailable');
    return true;
  }

  function attachEvents() {
    $('#language-select')?.addEventListener('change', (event) => {
      language = event.target.value;
      storage.set(STORAGE_KEYS.language, language);
      if (syncServerLocale()) return;
      renderPage();
    });

    const menuToggle = $('.menu-toggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const open = menuToggle.getAttribute('aria-expanded') !== 'true';
        menuToggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
        updateMenuLabel();
      });
      $$('.primary-nav a').forEach((link) => link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
        updateMenuLabel();
      }));
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
          document.body.classList.remove('nav-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          updateMenuLabel();
          menuToggle.focus();
        }
      });
    }

    $('#visit-date')?.addEventListener('change', () => {
      updateDayStatus();
      if (currentPlan) renderItinerary({ ...currentPlan, date: $('#visit-date').value });
    });

    $('#planner-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      renderItinerary(readPlanFromForm());
      $('#itinerary-title').focus?.({ preventScroll: true });
    });

    $('#save-plan')?.addEventListener('click', () => {
      currentPlan = readPlanFromForm();
      savedTrip = { ...currentPlan, savedAt: new Date().toISOString() };
      const didSave = storage.set(STORAGE_KEYS.trip, savedTrip);
      renderItinerary(currentPlan);
      showToast(didSave ? tr('toast.saved') : tr('toast.saveError'));
    });

    $('#share-plan')?.addEventListener('click', async () => {
      currentPlan = readPlanFromForm();
      renderItinerary(currentPlan);
      const text = planText(currentPlan);
      if (navigator.share) {
        try {
          await navigator.share({ title: tr('planner.shareTitle'), text });
          return;
        } catch (error) {
          if (error && error.name === 'AbortError') return;
        }
      }
      try { await copyText(text); showToast(tr('toast.copied')); }
      catch (_) { showToast(tr('toast.copyError')); }
    });

    $$('.filter-chip').forEach((button) => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      $$('.filter-chip').forEach((chip) => {
        const active = chip === button;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      renderMarketCards();
    }));

    $('#finds-grid')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-favorite]');
      if (!button) return;
      const id = button.dataset.favorite;
      favorites = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
      storage.set(STORAGE_KEYS.savedFinds, favorites);
      renderMarketCards();
    });

    $('#saved-list')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-remove-favorite]');
      if (!button) return;
      favorites = favorites.filter((id) => id !== button.dataset.removeFavorite);
      storage.set(STORAGE_KEYS.savedFinds, favorites);
      renderMarketCards();
    });

    $('#clear-saved')?.addEventListener('click', () => {
      favorites = [];
      storage.set(STORAGE_KEYS.savedFinds, favorites);
      renderMarketCards();
      showToast(tr('toast.cleared'));
    });

    $('#gate-grid')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-gate]');
      if (!button) return;
      selectedGate = Number(button.dataset.gate);
      storage.set(STORAGE_KEYS.gate, selectedGate);
      renderGateTool();
      if (currentPlan) renderItinerary({ ...currentPlan, gate: selectedGate });
    });

    $('#clear-gate')?.addEventListener('click', () => {
      selectedGate = null;
      storage.remove(STORAGE_KEYS.gate);
      renderGateTool();
      if (currentPlan) renderItinerary({ ...currentPlan, gate: null });
      showToast(tr('toast.gateCleared'));
    });

    $('#phrase-list')?.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-phrase-index]');
      if (!button) return;
      const phrase = PHRASES[language][Number(button.dataset.phraseIndex)];
      try {
        await copyText(`${phrase.arabic} — ${phrase.latin}`);
        showToast(tr('phrases.copied'));
      } catch (_) { showToast(tr('toast.copyError')); }
    });
  }

  function restoreFormFromSavedTrip() {
    if (!savedTrip || typeof savedTrip !== 'object') return;
    const date = $('#visit-date');
    if (!date) return;
    date.value = savedTrip.date || agadirToday();
    const durationInput = $(`input[name="duration"][value="${Number(savedTrip.duration)}"]`);
    if (durationInput) durationInput.checked = true;
    if (Array.isArray(savedTrip.interests)) {
      $$('input[name="interest"]').forEach((input) => { input.checked = savedTrip.interests.includes(input.value); });
    }
    if (savedTrip.gate) selectedGate = Number(savedTrip.gate);
  }

  function init() {
    const dateInput = $('#visit-date');
    if (dateInput) {
      dateInput.value = agadirToday();
      restoreFormFromSavedTrip();
    }
    attachEvents();
    renderPage();
  }

  document.addEventListener('DOMContentLoaded', init, { once: true });
})();
