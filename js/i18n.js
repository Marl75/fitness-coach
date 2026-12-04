// ===== LANGUE (FR / EN) =====
// Même principe que Ma Collection : langue du téléphone par défaut, bouton pour changer, choix mémorisé.
const I18N = {
  fr: {
    locale: 'fr-FR', close: 'Fermer', save: 'Enregistrer', minus: 'Moins', plus: 'Plus',
    // Connexion
    authSub: 'Note tes séances, suis ta régularité', tabLogin: 'Connexion', tabRegister: 'Inscription',
    email: 'E-mail', emailPh: 'ton@email.com', password: 'Mot de passe', passwordPh: '8 caractères minimum', passwordPhLogin: 'Ton mot de passe',
    login: 'Se connecter', createAccount: 'Créer mon compte', forgot: 'Mot de passe oublié ?',
    logoutPending: 'Des changements n’ont pas encore été envoyés (pas de réseau). Te déconnecter maintenant les effacera de ce téléphone. Continuer ?',
    tryDemo: 'Essayer sans compte (démo)', demoBar: 'Démo · données d’exemple', demoSignup: 'Créer mon compte',
    demoAccount: 'Compte de démo', leaveDemo: 'Quitter la démo',
    forgotNeedEmail: 'Écris ton e-mail ci-dessus, puis touche à nouveau « Mot de passe oublié ».',
    resetSent: 'E-mail envoyé. Regarde ta boîte de réception (et les spams).',
    'auth/invalid-email': 'Adresse e-mail invalide.', 'auth/missing-password': 'Mot de passe manquant.',
    'auth/weak-password': 'Mot de passe trop court (8 caractères minimum).',
    'auth/password-does-not-meet-requirements': 'Mot de passe trop court (8 caractères minimum).',
    'auth/email-already-in-use': 'Un compte existe déjà avec cet e-mail. Connecte-toi.',
    'auth/invalid-credential': 'E-mail ou mot de passe incorrect.', 'auth/wrong-password': 'E-mail ou mot de passe incorrect.',
    'auth/user-not-found': 'Aucun compte avec cet e-mail.', 'auth/too-many-requests': 'Trop d’essais. Réessaie dans quelques minutes.',
    'auth/network-request-failed': 'Pas de connexion internet.',
    'auth/operation-not-allowed': 'La connexion par e-mail n’est pas activée dans Firebase (Authentication > E-mail/Mot de passe).',
    authDefault: 'Une erreur est survenue. Réessaie.', serverRefused: 'Le serveur a refusé l’enregistrement',
    // Structure
    offline: 'Hors ligne · gardé sur le téléphone', navToday: 'Séance', navTrack: 'Suivi', account: 'Mon compte',
    // Séance
    todayTitle: 'Séance du jour', dayTitle: 'Séance du {date}', otherDay: 'Autre jour', otherDayAria: 'Choisir un autre jour',
    noSessionDay: 'Pas de séance ce jour-là.',
    weekProgress_one: 'Cette semaine : {n} séance sur {goal}', weekProgress_other: 'Cette semaine : {n} séances sur {goal}',
    addExercise: 'Ajouter un exercice', addAnother: 'Ajouter un autre exercice',
    nextExercise: 'Exercice suivant', addForgotten: 'Ajouter un exercice oublié', backToday: 'Revenir à aujourd’hui', favorites: 'Favoris',
    exercises_one: '{n} exercice', exercises_other: '{n} exercices', sets_one: '{n} série', sets_other: '{n} séries',
    cardioMin: '{n} min de cardio / cours', plannedSets_one: '{n} série prévue', plannedSets_other: '{n} séries prévues',
    currentAria: 'Exercice en cours', setOf: 'Série {i} sur {n}', changeNumbers: 'Changer les chiffres de la série',
    noWeight: 'sans poids',
    setDone: 'Série faite',
    exerciseDone: 'Exercice terminé', setNDone: 'Série {n} faite', addedFav: 'Ajouté aux favoris', removedFav: 'Retiré des favoris',
    // Choix de l'exercice
    whichExercise: 'Quel exercice ?', search: 'Rechercher…', searchAria: 'Rechercher un exercice', categories: 'Catégories',
    f_recent: 'Récents', f_all: 'Tous', favOn: 'Retirer des favoris', favOff: 'Ajouter aux favoris',
    noMatch: 'Aucun exercice ne correspond à « {q} ».', createQ: 'Créer « {q} »', createExercise: 'Créer un exercice',
    noFavs: 'Pas encore de favori. Touche l’étoile {star} à côté d’un exercice pour le retrouver ici, et en raccourci sur l’écran Séance.',
    newExercise: 'Nouvel exercice', name: 'Nom', namePh: 'ex. Presse à épaules', whatToLog: 'Ce que tu veux noter',
    categoryHint: 'Catégorie (pour le retrouver dans les filtres)', createStart: 'Créer et commencer', createAnyway: 'Créer quand même',
    existsAlready: 'Cet exercice existe déjà :', maybeExists: 'Il existe peut-être déjà :', use: 'Utiliser',
    confirmCreate: 'Si c’est bien un autre exercice, touche « Créer quand même ».', existsToast: 'Cet exercice existe déjà',
    created: '« {name} » créé',
    hide: 'Masquer', unhide: 'Réafficher', hiddenSection: 'Masqués ({n})', hiddenToast: 'Masqué · en bas de la liste',
    unhiddenToast: 'Réaffiché', hiddenHint: 'Exercices que tu as masqués. Touche « Réafficher » pour les remettre dans la liste.',
    // Réglage d'une série
    reps: 'Répétitions', repPlus: 'Une répétition de plus', repMinus: 'Une répétition de moins',
    lastTime: 'La dernière fois ({when}) : {what}', firstTimeEx: 'Première fois sur cet exercice.', firstTime: 'Première fois',
    validateSet: 'Valider la série', deleteSet: 'Supprimer cette série', modified: 'Modifié', saved: 'Enregistré',
    setDeleted: 'Série supprimée', planned: 'prévue', addSet: 'Ajouter une série', note: 'Commentaire',
    notePh: 'Ressenti, réglage, à montrer au coach…', deleteExercise: 'Supprimer cet exercice',
    confirmDelete: 'Supprimer « {name} » de cette séance ?', deleted: 'Supprimé',
    durationMin: 'Durée (minutes)',
    done: 'C’est fait',
    // Suivi
    byExercise: 'Par exercice', thisWeek: 'Cette semaine', weekOf: 'Semaine du {date}',
    workouts_one: '{n} séance', workouts_other: '{n} séances', noWorkout: 'aucune séance', workoutMark: ' : séance',
    prevMonth: 'Mois précédent', nextMonth: 'Mois suivant', dow: 'LMMJVSD',
    daysSport_one: '{n} jour de sport', daysSport_other: '{n} jours de sport', daysRest: '{n} sans sport',
    maxLoad: 'Charge max (kg)', totalReps: 'Répétitions au total', repsUnit: '{v} rép.',
    times_one: '{n} fois · {when}', times_other: '{n} fois · {when}',
    emptyExercises: 'Tes exercices apparaîtront ici après ta première séance.',
    storyUp: 'De {a} à <b class="accent">{b}</b> depuis le {date}.', storyDown: 'De {a} à {b} depuis le {date}.',
    storyFlat: 'Stable à {b} depuis le {date}.', curveLater: 'La courbe apparaîtra à partir de 2 séances.',
    // Mon compte
    demoMenu: 'Compte de démo : des séances d’exemple, gardées sur cet appareil et remises à neuf chaque jour. Rien n’est envoyé.', weeklyGoal: 'Objectif par semaine',
    resetDemo: 'Réinitialiser la démo', logout: 'Se déconnecter', deleteAccount: 'Supprimer mon compte', deleteForGood: 'Supprimer définitivement',
    deleteAccountBody: 'Ton compte, tes {n} séance(s), tes exercices créés et tes réglages seront effacés pour de bon. Pour confirmer, entre ton mot de passe.', language: 'Langue',
    // Dates et résumés
    today: 'aujourd’hui', yesterday: 'hier', daysAgo: 'il y a {n} jours', onDate: 'le {date}',
    didIt: 'Fait', notStarted: 'Pas encore commencé',
    // Types et catégories
    kind_sets: 'Muscu', kindHint_sets: 'séries, répétitions, poids', kind_cardio: 'Cardio', kindHint_cardio: 'durée, vitesse, inclinaison, allers-retours…',
    kind_time: 'Cours / étirement', kindHint_time: 'durée',
    g_upper: 'Haut du corps', g_lower: 'Jambes & fessiers', g_core: 'Abdos & gainage', g_cardio: 'Cardio',
    g_class: 'Cours & étirements', g_custom: 'Mes exercices',
  },
  en: {
    locale: 'en-GB', close: 'Close', save: 'Save', minus: 'Less', plus: 'More',
    authSub: 'Log your workouts, track your consistency', tabLogin: 'Log in', tabRegister: 'Sign up',
    email: 'Email', emailPh: 'you@email.com', password: 'Password', passwordPh: 'At least 8 characters', passwordPhLogin: 'Your password',
    login: 'Log in', createAccount: 'Create my account', forgot: 'Forgot password?',
    logoutPending: 'Some changes have not been sent yet (no network). Logging out now will erase them from this phone. Continue?',
    tryDemo: 'Try it without an account (demo)', demoBar: 'Demo · sample data', demoSignup: 'Create my account',
    demoAccount: 'Demo account', leaveDemo: 'Leave the demo',
    forgotNeedEmail: 'Type your email above, then tap “Forgot password?” again.',
    resetSent: 'Email sent. Check your inbox (and spam).',
    'auth/invalid-email': 'Invalid email address.', 'auth/missing-password': 'Missing password.',
    'auth/weak-password': 'Password too short (at least 8 characters).',
    'auth/password-does-not-meet-requirements': 'Password too short (at least 8 characters).',
    'auth/email-already-in-use': 'An account already exists with this email. Log in instead.',
    'auth/invalid-credential': 'Wrong email or password.', 'auth/wrong-password': 'Wrong email or password.',
    'auth/user-not-found': 'No account with this email.', 'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
    'auth/network-request-failed': 'No internet connection.',
    'auth/operation-not-allowed': 'Email sign-in is not enabled in Firebase (Authentication > Email/Password).',
    authDefault: 'Something went wrong. Please try again.', serverRefused: 'The server refused to save',
    offline: 'Offline · saved on this phone', navToday: 'Workout', navTrack: 'Progress', account: 'My account',
    todayTitle: 'Today’s workout', dayTitle: 'Workout of {date}', otherDay: 'Other day', otherDayAria: 'Pick another day',
    noSessionDay: 'No workout that day.',
    weekProgress_one: 'This week: {n} workout of {goal}', weekProgress_other: 'This week: {n} workouts of {goal}',
    addExercise: 'Add an exercise', addAnother: 'Add another exercise',
    nextExercise: 'Next exercise', addForgotten: 'Add a forgotten exercise', backToday: 'Back to today', favorites: 'Favorites',
    exercises_one: '{n} exercise', exercises_other: '{n} exercises', sets_one: '{n} set', sets_other: '{n} sets',
    cardioMin: '{n} min of cardio / classes', plannedSets_one: '{n} set planned', plannedSets_other: '{n} sets planned',
    currentAria: 'Current exercise', setOf: 'Set {i} of {n}', changeNumbers: 'Change this set',
    noWeight: 'bodyweight',
    setDone: 'Set done',
    exerciseDone: 'Exercise done', setNDone: 'Set {n} done', addedFav: 'Added to favorites', removedFav: 'Removed from favorites',
    whichExercise: 'Which exercise?', search: 'Search…', searchAria: 'Search exercises', categories: 'Categories',
    f_recent: 'Recent', f_all: 'All', favOn: 'Remove from favorites', favOff: 'Add to favorites',
    noMatch: 'No exercise matches “{q}”.', createQ: 'Create “{q}”', createExercise: 'Create an exercise',
    noFavs: 'No favorites yet. Tap the star {star} next to an exercise to find it here, and as a shortcut on the Workout screen.',
    newExercise: 'New exercise', name: 'Name', namePh: 'e.g. Shoulder press', whatToLog: 'What you want to log',
    categoryHint: 'Category (to find it in the filters)', createStart: 'Create and start', createAnyway: 'Create anyway',
    existsAlready: 'This exercise already exists:', maybeExists: 'It may already exist:', use: 'Use',
    confirmCreate: 'If it really is a different exercise, tap “Create anyway”.', existsToast: 'This exercise already exists',
    created: '“{name}” created',
    hide: 'Hide', unhide: 'Show again', hiddenSection: 'Hidden ({n})', hiddenToast: 'Hidden · moved to the bottom of the list',
    unhiddenToast: 'Shown again', hiddenHint: 'Exercises you have hidden. Tap “Show again” to put them back in the list.',
    reps: 'Reps', repPlus: 'One more rep', repMinus: 'One less rep',
    lastTime: 'Last time ({when}): {what}', firstTimeEx: 'First time on this exercise.', firstTime: 'First time',
    validateSet: 'Log this set', deleteSet: 'Delete this set', modified: 'Updated', saved: 'Saved',
    setDeleted: 'Set deleted', planned: 'planned', addSet: 'Add a set', note: 'Comment',
    notePh: 'How it felt, settings, to show your coach…', deleteExercise: 'Delete this exercise',
    confirmDelete: 'Remove “{name}” from this workout?', deleted: 'Deleted',
    durationMin: 'Duration (minutes)',
    done: 'Done',
    byExercise: 'By exercise', thisWeek: 'This week', weekOf: 'Week of {date}',
    workouts_one: '{n} workout', workouts_other: '{n} workouts', noWorkout: 'no workout', workoutMark: ': workout',
    prevMonth: 'Previous month', nextMonth: 'Next month', dow: 'MTWTFSS',
    daysSport_one: '{n} active day', daysSport_other: '{n} active days', daysRest: '{n} rest',
    maxLoad: 'Max load (kg)', totalReps: 'Total reps', repsUnit: '{v} reps',
    times_one: '{n} time · {when}', times_other: '{n} times · {when}',
    emptyExercises: 'Your exercises will show up here after your first workout.',
    storyUp: 'From {a} to <b class="accent">{b}</b> since {date}.', storyDown: 'From {a} to {b} since {date}.',
    storyFlat: 'Steady at {b} since {date}.', curveLater: 'The chart will appear after 2 workouts.',
    demoMenu: 'Demo account: sample workouts, kept on this device and refreshed every day. Nothing is sent.', weeklyGoal: 'Weekly goal',
    resetDemo: 'Reset demo', logout: 'Log out', deleteAccount: 'Delete my account', deleteForGood: 'Delete for good',
    deleteAccountBody: 'Your account, your {n} session(s), the exercises you created and your settings will be erased for good. To confirm, enter your password.', language: 'Language',
    today: 'today', yesterday: 'yesterday', daysAgo: '{n} days ago', onDate: 'on {date}',
    didIt: 'Done', notStarted: 'Not started yet',
    kind_sets: 'Strength', kindHint_sets: 'sets, reps, weight', kind_cardio: 'Cardio', kindHint_cardio: 'duration, speed, incline, laps…',
    kind_time: 'Class / stretching', kindHint_time: 'duration',
    g_upper: 'Upper body', g_lower: 'Legs & glutes', g_core: 'Core', g_cardio: 'Cardio',
    g_class: 'Classes & stretching', g_custom: 'My exercises',
  },
};

// ===== Textes des champs détaillés, des réglages de muscu et des muscles =====
Object.assign(I18N.fr, {
  fld_duration: 'Durée (minutes)', fld_distance: 'Distance (km)', fld_speed: 'Vitesse (km/h)', fld_incline: 'Inclinaison (%)',
  fld_level: 'Résistance (niveau de la machine)', fld_rpe: 'Intensité ressentie (1 à 10)', fld_laps: 'Allers-retours',
  fld_carry: 'Poids porté (kg dans chaque main)', fld_floors: 'Étages / marches', fld_track: 'Piste',
  fs_duration: 'Durée', fs_distance: 'Distance', fs_speed: 'Vitesse', fs_incline: 'Inclinaison', fs_level: 'Résistance',
  fs_rpe: 'Intensité', fs_laps: 'Allers-retours', fs_carry: 'Poids porté', fs_floors: 'Étages', fs_track: 'Piste',
  sum_duration: '{v} min', sum_distance: '{v} km', sum_speed: '{v} km/h', sum_incline: 'pente {v} %', sum_level: 'niveau {v}',
  sum_rpe: 'intensité {v}/10', sum_carry: '{v} kg × 2', sum_laps_one: '{v} aller-retour', sum_laps_other: '{v} allers-retours',
  sum_floors_one: '{v} étage', sum_floors_other: '{v} étages',
  carryTotal: 'soit {v} kg au total', rpeHint: '1 = très facile · 10 = à fond',
  addInfo: 'Ajouter une info', addInfoHint: 'Elle te sera proposée les prochaines fois pour cet exercice.',
  noTrack: 'Enregistre ta piste une fois, ensuite il suffit de la choisir.', newTrack: 'Nouvelle piste',
  trackName: 'Nom de la piste', trackNamePh: 'ex. Piste du parc', trackLength: 'Longueur d’un aller (mètres, facultatif)',
  trackLengthHint: 'Avec la longueur, l’appli calcule la distance parcourue.', trackAdd: 'Ajouter la piste', trackLen: '{v} m',
  lapsTitle: 'Allers-retours',
  // Réglages de muscu
  setup: 'Réglages', machine: 'Machine', dumbbells: 'Avec haltères',
  position: 'Position', pos_standing: 'Debout', pos_seated: 'Position assise', pos_supine: 'Sur le dos', pos_prone: 'Sur le ventre',
  bench: 'Banc', bench_flat: 'Plat', bench_incline: 'Incliné', bench_decline: 'Décliné', benchAngle: 'Angle du banc (degrés)',
  benchHint: 'Incliné : la tête plus haute que les hanches. Décliné : l’inverse, le banc penche vers l’arrière et la tête est plus basse que les hanches.',
  benchSum: 'banc {b}', move: 'Mouvement', addMove: 'Autre mouvement', movePh: 'Décris le mouvement', moveAdd: 'Ajouter',
  moveAddHint: 'Il te sera proposé les prochaines fois pour cet exercice.',
  mv_unilateral: 'Un bras à la fois', mv_wide: 'Prise large', mv_narrow: 'Prise serrée', mv_straight: 'Bras tendus',
  mv_overhead: 'Bras à la verticale, redescendus derrière la tête',
  target: 'Muscle que je veux travailler', targetSum: 'cible : {m}',
  worksMost: 'Cet exercice travaille surtout : {p}.', worksAlso: 'Un peu aussi : {s}.', worksUnknown: 'Choisis les muscles travaillés en créant l’exercice pour les voir ici.',
  lastShort: 'Dernière fois : {what}', comment: 'Commentaire', alsoLittle: 'un peu',
  goalsTitle: 'Mes objectifs par muscle', goalUp: 'À développer', goalDown: 'À ménager', f_goals: 'Mes objectifs',
  goalsHint: 'À développer : le filtre « Mes objectifs » te propose d’abord les exercices qui les travaillent. À ménager : ils s’affichent en orange sur les pictos, avec un avertissement sur les exercices qui les sollicitent.',
  goalsFilterHint: 'Exercices qui travaillent tes muscles à développer, en ménageant les autres. Les mieux adaptés en premier.',
  goalWarnMain: 'Sollicite surtout : {m} (à ménager)', goalBadge: 'Objectif : {m}', privacy: 'Confidentialité',
  startTitle: 'On fait quoi aujourd’hui ?', freeSession: 'Séance libre', saveAsRoutine: 'Enregistrer comme routine',
  routineHint: 'Une fois ta séance faite, touche « Enregistrer comme routine » en bas pour la relancer d’un geste la prochaine fois. Ou crée-la directement : Réglages › Mes routines.',
  plannedShort: 'Prévu', repTargetShort: 'Objectif {a} à {b} rép.', lastShortLower: 'dernière fois {what}', tipsChip: 'Bien faire',
  unit_duration: 'min', unit_distance: 'km', unit_speed: 'km/h', unit_incline: '%', unit_level: 'niveau', unit_rpe: 'sur 10',
  unit_laps: 'allers-retours', unit_carry: 'kg × 2', unit_floors: 'étages', vsLast: 'Par rapport à la dernière fois : {what}',
  weekOfLong: 'Semaine du {date}',
  lastWeeks: 'Les 8 dernières semaines',
  daysN_one: '{n} jour', daysN_other: '{n} jours',
  alertSpareDays: '{m} (à ménager) : {n} cette semaine', alertOnceDays: '{m} : un seul jour cette semaine (repère : 2)',
  musclesDaysHint: 'Jours où chaque muscle a été travaillé depuis lundi, en muscle principal : muscu, cardio et gainage compris. Touche un muscle pour le détail.',
  musclesDaysSrc: 'Repères : {d} jours par semaine pour développer un muscle ; {c} min d’endurance par semaine.',
  startMissing: 'Il te manque surtout : {m}.', muscleDaysUp: 'Cette semaine : {n} sur {target} (repère pour le développer).', muscleDaysN: 'Cette semaine : {n}.',
  repTargetAdd: 'Fixer un objectif de répétitions', repTarget: 'Objectif de répétitions', to: 'à', remove: 'Retirer',
  repTargetHint: 'Quand tu fais {b} à chaque série, l’appli propose d’augmenter la charge ; tu repars alors vers {a}.',
  progressChip: 'Essaie {w} kg', progressChipTarget: 'Objectif atteint : essaie {w} kg', apply: 'Appliquer',
  progressTipTarget: 'La dernière fois, à {w} kg, tu as fait {r} répétitions à chaque série : objectif atteint. Tu peux augmenter de 2 à 10 % : entre {lo} et {hi} kg.',
  myRoutines: 'Mes routines', lastUsed: 'lancée {when}', launch: 'Lancer', routineLaunched: '« {name} » lancée : {n} exercices',
  newRoutine: 'Nouvelle routine', routineName: 'Nom de la routine', routineNamePh: 'Séance du {date}', routineExercises: 'Exercices à garder',
  saveRoutine: 'Enregistrer la routine', routineEmpty: 'Garde au moins un exercice', routineSaved: 'Routine « {name} » enregistrée',
  routinesEmpty: 'Pas encore de routine.', edit: 'Modifier', editRoutine: 'Modifier la routine', routineNameEx: 'ex. Haut du corps',
  routinesHint2: 'Tu peux aussi en créer une depuis une séance terminée : « Enregistrer comme routine » en bas de l’écran Séance.',
  routineExercisesN: 'Exercices ({n})', rdEmpty: 'Ajoute les exercices de ta routine, dans l’ordre où tu les fais.',
  rdAddExercises: 'Ajouter des exercices', rdPickTitle: 'Exercices de la routine', rdPickDone_one: 'Terminé · {n} exercice', rdPickDone_other: 'Terminé · {n} exercices', routineNeedName: 'Donne un nom à ta routine', moveUp: 'Monter', moveDown: 'Descendre', delete: 'Supprimer',
  routineDeleteConfirm: 'Supprimer la routine « {name} » ? Tes séances passées ne changent pas.', pseudo: 'Pseudo', pseudoPh: 'Ajoute ton prénom', pseudoSaved: 'Pseudo : {p}', pseudoRemoved: 'Pseudo retiré', details: 'Précisions', doNow: 'Maintenant', doNowAria: 'Faire « {name} » maintenant', doLater: 'Plus tard', movedLater: '« {name} » remis à la fin', addedEx: '« {name} » ajouté', undo: 'Annuler', removeEx: 'Retirer cet exercice', removedEx: 'Exercice retiré',
  muscleOpenAria: 'Voir les exercices pour : {m}',
  muscleMain: 'Le ciblent', muscleHelp: 'L’aident aussi',
  muscleNone: 'Aucun exercice de la liste ne travaille ce muscle.', neverDone: 'Jamais fait', addToSession: 'Ajouter à ma séance', goalWarnSec: 'Sollicite un peu : {m} (à ménager)',
  goalsSumUp: 'À développer : {m}', goalsSumDown: 'à ménager : {m}',
  colWeight: 'Poids (kg)', colReps: 'Rép.', addSetBtn: 'Série', finishEx: 'Terminer',
  setCheckAria: 'Valider la série {n}', setUndoAria: 'Série {n} faite : toucher pour annuler',
  tipsLink: 'Conseils', tipsAria: 'Voir les conseils pour bien faire le mouvement', tipsEyebrow: 'Bien faire',
  tipsDo: 'À faire', tipsDont: 'À éviter', tipsGoal: 'Pour tes objectifs', back: 'Retour',
  tipsNone: 'Pas de conseils pour cet exercice : l’appli n’affiche que des conseils issus de sources sûres, et aucune n’a été trouvée pour celui-ci.',
  source: 'Source', sources: 'Sources', exNotes: 'Mes notes', exNotesPh: 'Réglage de la machine, charge, sensations…',
  exNotesHint: 'Gardées pour toutes tes séances de cet exercice.',
  musclesWeek: 'Muscles cette semaine',
  musclesSetGoals: 'Choisir mes objectifs par muscle',
  alertNever: '{m} : pas encore travaillé.', alertNotSince: '{m} : rien cette semaine, dernière fois {when}.',
  progressTip: 'La dernière fois, à {w} kg, tu as dépassé tes {r} répétitions prévues à chaque série. Tu peux augmenter de 2 à 10 % : entre {lo} et {hi} kg.',
  progressApplied: 'Séries prévues à {w} kg',
  myExercises: 'Mes exercices créés', myExercisesHint: 'Rattache-les à un exercice de la liste pour avoir le picto, les muscles, les conseils et les avertissements. Ton historique est gardé.',
  myExercisesEmpty: 'Tu n’as pas encore créé d’exercice.', noMuscles: 'Muscles non renseignés', looksLike: 'Ressemble à :',
  attachTo: 'Rattacher à « {name} »', attachOther: 'Choisir un autre', attachPick: 'Rattacher à un exercice de la liste',
  editMuscles: 'Muscles', attachConfirm: 'Rattacher « {a} » à « {b} » ? Ses {n} séances passeront sous « {b} » et « {a} » sera supprimé.',
  attached: 'Rattaché à « {name} »',
  // Créer
  fieldsToLog: 'Infos à noter', musclesWorked: 'Muscles travaillés (facultatif)',
  variant: 'Créer une variante', variantName: '{name} (variante)', variantOf: 'Variante de « {name} » : même type et mêmes infos à noter, historique à part.',
  // Muscles
  m_pecs: 'Pectoraux', m_lats: 'Grand dorsal (dos)', m_upperback: 'Haut du dos (entre les omoplates)', m_traps: 'Trapèzes (haut, vers le cou)', m_shoulders: 'Épaules',
  m_biceps: 'Biceps', m_triceps: 'Triceps', m_forearms: 'Avant-bras', m_hipflexors: 'Fléchisseurs de hanche (psoas)', m_abs: 'Abdos', m_obliques: 'Obliques', m_lowerback: 'Lombaires',
  m_glutes: 'Fessiers', m_quads: 'Quadriceps', m_hams: 'Ischio-jambiers', m_adductors: 'Adducteurs (intérieur cuisses)',
  m_abductors: 'Abducteurs (extérieur cuisses)', m_calves: 'Mollets',
});
Object.assign(I18N.en, {
  fld_duration: 'Duration (minutes)', fld_distance: 'Distance (km)', fld_speed: 'Speed (km/h)', fld_incline: 'Incline (%)',
  fld_level: 'Resistance (machine level)', fld_rpe: 'Perceived intensity (1 to 10)', fld_laps: 'Laps (there and back)',
  fld_carry: 'Weight carried (kg in each hand)', fld_floors: 'Floors / steps', fld_track: 'Track',
  fs_duration: 'Duration', fs_distance: 'Distance', fs_speed: 'Speed', fs_incline: 'Incline', fs_level: 'Resistance',
  fs_rpe: 'Intensity', fs_laps: 'Laps', fs_carry: 'Weight carried', fs_floors: 'Floors', fs_track: 'Track',
  sum_duration: '{v} min', sum_distance: '{v} km', sum_speed: '{v} km/h', sum_incline: '{v}% incline', sum_level: 'level {v}',
  sum_rpe: 'intensity {v}/10', sum_carry: '{v} kg × 2', sum_laps_one: '{v} lap', sum_laps_other: '{v} laps',
  sum_floors_one: '{v} floor', sum_floors_other: '{v} floors',
  carryTotal: '{v} kg in total', rpeHint: '1 = very easy · 10 = all out',
  addInfo: 'Add a detail', addInfoHint: 'It will be offered next time for this exercise.',
  noTrack: 'Save your track once, then just pick it.', newTrack: 'New track',
  trackName: 'Track name', trackNamePh: 'e.g. Park track', trackLength: 'One-way length (metres, optional)',
  trackLengthHint: 'With the length, the app works out the distance covered.', trackAdd: 'Add track', trackLen: '{v} m',
  lapsTitle: 'Laps',
  setup: 'Setup', machine: 'Machine', dumbbells: 'With dumbbells',
  position: 'Position', pos_standing: 'Standing', pos_seated: 'Seated', pos_supine: 'Lying on your back', pos_prone: 'Lying face down',
  bench: 'Bench', bench_flat: 'Flat', bench_incline: 'Incline', bench_decline: 'Decline', benchAngle: 'Bench angle (degrees)',
  benchHint: 'Incline: head higher than hips. Decline: the opposite, the bench tilts back and your head is lower than your hips.',
  benchSum: '{b} bench', move: 'Movement', addMove: 'Other movement', movePh: 'Describe the movement', moveAdd: 'Add',
  moveAddHint: 'It will be offered next time for this exercise.',
  mv_unilateral: 'One arm at a time', mv_wide: 'Wide grip', mv_narrow: 'Narrow grip', mv_straight: 'Straight arms',
  mv_overhead: 'Arms vertical, lowered behind the head',
  target: 'Muscle I want to work', targetSum: 'target: {m}',
  worksMost: 'This exercise mainly works: {p}.', worksAlso: 'Also a little: {s}.', worksUnknown: 'Pick the muscles worked when creating the exercise to see them here.',
  lastShort: 'Last time: {what}', comment: 'Comment', alsoLittle: 'a little',
  goalsTitle: 'My goals per muscle', goalUp: 'Develop', goalDown: 'Go easy', f_goals: 'My goals',
  goalsHint: 'Develop: the “My goals” filter shows exercises that work these muscles first. Go easy: they show in orange on the pictures, with a warning on exercises that work them.',
  goalsFilterHint: 'Exercises that work the muscles you want to develop while sparing the others. Best matches first.',
  goalWarnMain: 'Mainly works: {m} (go easy)', goalBadge: 'Goal: {m}', privacy: 'Privacy',
  startTitle: 'What are we doing today?', freeSession: 'Free workout', saveAsRoutine: 'Save as routine',
  routineHint: 'Once your workout is done, tap “Save as routine” at the bottom to start it in one tap next time. Or create it directly: Settings › My routines.',
  plannedShort: 'Planned', repTargetShort: 'Target {a} to {b} reps', lastShortLower: 'last time {what}', tipsChip: 'Good form',
  unit_duration: 'min', unit_distance: 'km', unit_speed: 'km/h', unit_incline: '%', unit_level: 'level', unit_rpe: 'out of 10',
  unit_laps: 'laps', unit_carry: 'kg × 2', unit_floors: 'floors', vsLast: 'Compared to last time: {what}',
  weekOfLong: 'Week of {date}',
  lastWeeks: 'Last 8 weeks',
  daysN_one: '{n} day', daysN_other: '{n} days',
  alertSpareDays: '{m} (go easy): {n} this week', alertOnceDays: '{m}: only one day this week (benchmark: 2)',
  musclesDaysHint: 'Days each muscle was worked since Monday, as the main muscle: strength, cardio and core included. Tap a muscle for details.',
  musclesDaysSrc: 'Benchmarks: {d} days a week to develop a muscle; {c} min of endurance a week.',
  startMissing: 'Mostly missing: {m}.', muscleDaysUp: 'This week: {n} of {target} (benchmark to develop it).', muscleDaysN: 'This week: {n}.',
  repTargetAdd: 'Set a rep target', repTarget: 'Rep target', to: 'to', remove: 'Remove',
  repTargetHint: 'When you do {b} on every set, the app suggests adding weight; you then start again around {a}.',
  progressChip: 'Try {w} kg', progressChipTarget: 'Target reached: try {w} kg', apply: 'Apply',
  progressTipTarget: 'Last time, at {w} kg, you did {r} reps on every set: target reached. You can add 2 to 10%: between {lo} and {hi} kg.',
  myRoutines: 'My routines', lastUsed: 'started {when}', launch: 'Start', routineLaunched: '“{name}” started: {n} exercises',
  newRoutine: 'New routine', routineName: 'Routine name', routineNamePh: 'Workout of {date}', routineExercises: 'Exercises to keep',
  saveRoutine: 'Save routine', routineEmpty: 'Keep at least one exercise', routineSaved: 'Routine “{name}” saved',
  routinesEmpty: 'No routine yet.', edit: 'Edit', editRoutine: 'Edit routine', routineNameEx: 'e.g. Upper body',
  routinesHint2: 'You can also create one from a finished workout: “Save as routine” at the bottom of the Workout screen.',
  routineExercisesN: 'Exercises ({n})', rdEmpty: 'Add your routine’s exercises, in the order you do them.',
  rdAddExercises: 'Add exercises', rdPickTitle: 'Routine exercises', rdPickDone_one: 'Done · {n} exercise', rdPickDone_other: 'Done · {n} exercises', routineNeedName: 'Give your routine a name', moveUp: 'Move up', moveDown: 'Move down', delete: 'Delete',
  routineDeleteConfirm: 'Delete the routine “{name}”? Your past workouts don’t change.', pseudo: 'Nickname', pseudoPh: 'Add your name', pseudoSaved: 'Nickname: {p}', pseudoRemoved: 'Nickname removed', details: 'Details', doNow: 'Now', doNowAria: 'Do “{name}” now', doLater: 'Later', movedLater: '“{name}” moved to the end', addedEx: '“{name}” added', undo: 'Undo', removeEx: 'Remove this exercise', removedEx: 'Exercise removed',
  muscleOpenAria: 'See exercises for: {m}',
  muscleMain: 'Target it', muscleHelp: 'Also help',
  muscleNone: 'No exercise in the list works this muscle.', neverDone: 'Never done', addToSession: 'Add to my workout', goalWarnSec: 'Also works a little: {m} (go easy)',
  goalsSumUp: 'Develop: {m}', goalsSumDown: 'go easy: {m}',
  colWeight: 'Weight (kg)', colReps: 'Reps', addSetBtn: 'Set', finishEx: 'Finish',
  setCheckAria: 'Log set {n}', setUndoAria: 'Set {n} done: tap to undo',
  tipsLink: 'Tips', tipsAria: 'See tips to do the movement well', tipsEyebrow: 'Good form',
  tipsDo: 'Do', tipsDont: 'Avoid', tipsGoal: 'For your goals', back: 'Back',
  tipsNone: 'No tips for this exercise: the app only shows tips from reliable sources, and none was found for this one.',
  source: 'Source', sources: 'Sources', exNotes: 'My notes', exNotesPh: 'Machine settings, load, how it feels…',
  exNotesHint: 'Kept for all your sessions of this exercise.',
  musclesWeek: 'Muscles this week',
  musclesSetGoals: 'Choose my goals per muscle',
  alertNever: '{m}: not trained yet.', alertNotSince: '{m}: nothing this week, last trained {when}.',
  progressTip: 'Last time, at {w} kg, you beat your {r} planned reps on every set. You can add 2 to 10%: between {lo} and {hi} kg.',
  progressApplied: 'Planned sets at {w} kg',
  myExercises: 'My custom exercises', myExercisesHint: 'Link them to an exercise from the list to get the picture, muscles, tips and warnings. Your history is kept.',
  myExercisesEmpty: 'You haven’t created any exercise yet.', noMuscles: 'Muscles not set', looksLike: 'Looks like:',
  attachTo: 'Link to “{name}”', attachOther: 'Pick another', attachPick: 'Link to an exercise from the list',
  editMuscles: 'Muscles', attachConfirm: 'Link “{a}” to “{b}”? Its {n} sessions will move under “{b}” and “{a}” will be deleted.',
  attached: 'Linked to “{name}”',
  fieldsToLog: 'Details to log', musclesWorked: 'Muscles worked (optional)',
  variant: 'Create a variant', variantName: '{name} (variant)', variantOf: 'Variant of “{name}”: same type and details, separate history.',
  m_pecs: 'Chest', m_lats: 'Lats (back)', m_upperback: 'Upper back (between shoulder blades)', m_traps: 'Upper traps (neck)', m_shoulders: 'Shoulders',
  m_biceps: 'Biceps', m_triceps: 'Triceps', m_forearms: 'Forearms', m_hipflexors: 'Hip flexors', m_abs: 'Abs', m_obliques: 'Obliques', m_lowerback: 'Lower back',
  m_glutes: 'Glutes', m_quads: 'Quads', m_hams: 'Hamstrings', m_adductors: 'Adductors (inner thighs)',
  m_abductors: 'Abductors (outer thighs)', m_calves: 'Calves',
});

const LANG_KEY = 'fitcoach-lang';
let currentLang = 'fr';
try {
  // ?lang=en ou ?lang=fr dans l'adresse force la langue (et la mémorise)
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'fr') localStorage.setItem(LANG_KEY, urlLang);
  const saved = localStorage.getItem(LANG_KEY);
  currentLang = saved === 'en' || saved === 'fr' ? saved
    : ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');
} catch (e) {}

function t(key, params) {
  let str = I18N[currentLang][key] ?? I18N.fr[key] ?? key;
  if (params) Object.entries(params).forEach(([k, v]) => { str = str.split(`{${k}}`).join(v); });
  return str;
}
// ===== Réglages, présentation, Bien démarrer, fin d'exercice, Suivi (octobre 2026) =====
Object.assign(I18N.fr, {
  navSettings: 'Réglages', settingsSub: 'Objectifs, routines, exercices, langue',
  settingsHint: 'Tout est facultatif : l’appli marche très bien sans.',
  weeklyGoalSub: 'Pour suivre ta régularité semaine après semaine.', goalsNone: 'Pas encore choisis',
  routinesNone: 'Aucune pour l’instant : tes séances types, lancées d’un geste', myExercisesNone: 'Ceux que tu crées apparaîtront ici',
  createdN_one: '{n} exercice créé', createdN_other: '{n} exercices créés',
  setupTitle: 'Bien démarrer', setupHide: 'Masquer « Bien démarrer »',
  setupFoot: 'Facultatif : tu peux le faire quand tu veux, depuis l’onglet Réglages.', setupHidden: 'Masqué. Tu peux tout régler quand tu veux depuis l’onglet Réglages.',
  stepGoal: 'Choisir mon nombre de séances par semaine', stepGoalDone_one: '{n} séance par semaine', stepGoalDone_other: '{n} séances par semaine',
  stepMuscles: 'Choisir mes muscles cibles', stepRoutine: 'Définir ma première routine', noted: 'C’est noté',
  obSkip: 'Passer', obStep: '{n} sur 3 · facultatif', obNext: 'Suivant',
  obGoalTitle: 'Combien de séances par semaine ?',
  obGoalText: '2 par semaine, c’est un bon repère pour progresser (ACSM). Ajuste avec − et + si tu veux ; l’onglet Suivi te montre chaque semaine où tu en es.',
  obMusclesTitle: 'Des muscles à travailler en priorité ?',
  obMusclesText: 'Les exercices qui vont dans ton sens sont mis en avant ; ceux qui sollicitent un muscle à ménager sont signalés en orange. Tu peux n’en choisir aucun.',
  obRoutineTitle: 'Tes séances types en un geste',
  obRoutineText: 'Une routine est une liste d’exercices que tu lances d’un geste, avec tes chiffres de la dernière fois. Tu peux aussi l’enregistrer plus tard, à la fin d’une séance.',
  obRoutineCreate: 'Définir ma première routine', obRoutineLater: 'Plus tard : je commence par une séance libre',
  obFoot: 'Tout est facultatif : tu peux le régler quand tu veux, depuis l’onglet Réglages.', obMusclesTap: 'Un appui : à développer. Deux : à ménager. Trois : rien.',
  weightKg: 'Poids (kg)', prevValue: 'Dernière fois : {v}',
  allSetsDone_one: '{n} série faite', allSetsDone_other: '{n} séries faites', oneMoreSet: 'Une de plus', finishExLong: 'Terminer l’exercice',
  kpiSessions: 'Séances', kpiCardio: 'Cardio', kpiStreak: 'Régularité', weeksShort: 'sem.',
  progressTitle: 'Progression', allExercises: 'Tous mes exercices ({n})', musclesInfoAria: 'Comment lire ce tableau',
  heat1: '1 jour', heat2: '{d} jours ou plus : le repère',
});
Object.assign(I18N.en, {
  navSettings: 'Settings', settingsSub: 'Goals, routines, exercises, language',
  settingsHint: 'All optional: the app works fine without.',
  weeklyGoalSub: 'To track your consistency week after week.', goalsNone: 'Not chosen yet',
  routinesNone: 'None yet: your usual workouts, started in one tap', myExercisesNone: 'The ones you create will show here',
  createdN_one: '{n} exercise created', createdN_other: '{n} exercises created',
  setupTitle: 'Getting started', setupHide: 'Hide “Getting started”',
  setupFoot: 'Optional: you can do it whenever you like, from the Settings tab.', setupHidden: 'Hidden. You can set everything up whenever you like from the Settings tab.',
  stepGoal: 'Choose my workouts per week', stepGoalDone_one: '{n} workout a week', stepGoalDone_other: '{n} workouts a week',
  stepMuscles: 'Choose my target muscles', stepRoutine: 'Set up my first routine', noted: 'Got it',
  obSkip: 'Skip', obStep: '{n} of 3 · optional', obNext: 'Next',
  obGoalTitle: 'How many workouts a week?',
  obGoalText: 'Twice a week is a good benchmark to make progress (ACSM). Adjust with − and + if you like; the Progress tab shows each week where you stand.',
  obMusclesTitle: 'Any muscles to focus on?',
  obMusclesText: 'Exercises that match your goals come first; those that work a muscle to go easy on are flagged in orange. You can pick none.',
  obRoutineTitle: 'Your usual workouts in one tap',
  obRoutineText: 'A routine is a list of exercises you start in one tap, with your numbers from last time. You can also save one later, at the end of a workout.',
  obRoutineCreate: 'Set up my first routine', obRoutineLater: 'Later: I’ll start with a free workout',
  obFoot: 'All optional: you can set it up whenever you like, from the Settings tab.', obMusclesTap: 'Tap once: to develop. Twice: to go easy on. Three times: none.',
  weightKg: 'Weight (kg)', prevValue: 'Last time: {v}',
  allSetsDone_one: '{n} set done', allSetsDone_other: '{n} sets done', oneMoreSet: 'One more', finishExLong: 'Finish exercise',
  kpiSessions: 'Workouts', kpiCardio: 'Cardio', kpiStreak: 'Streak', weeksShort: 'wk',
  progressTitle: 'Progress', allExercises: 'All my exercises ({n})', musclesInfoAria: 'How to read this',
  heat1: '1 day', heat2: '{d}+ days: the benchmark',
});

// ===== « Une idée, un souci ? » (js/feedback.js) =====
Object.assign(I18N.fr, {
  fbMenu: 'Une idée, un souci ?', fbMenuSub: 'Dis-le moi, je lis tout', fbSettingsLink: 'Une idée, un souci ? Dis-le moi',
  fbEyebrow: 'Ton avis', fbKind_idea: 'Une idée', fbKind_bug: 'Un souci', fbKind_other: 'Autre chose',
  fbPh_idea: 'Qu’est-ce qui t’aiderait ?', fbPh_bug: 'Qu’est-ce qui s’est passé ? Sur quel écran ?', fbPh_other: 'Je t’écoute…',
  fbEmpty: 'Écris quelques mots d’abord.', fbReply: 'Je veux bien une réponse à {email}',
  fbEmailPh: 'Ton e-mail, si tu veux une réponse', fbSend: 'Envoyer',
  fbContext: 'Envoyé avec la version de l’appli, l’écran ouvert, la langue et le navigateur, pour comprendre plus vite.',
  fbThanks: 'Merci', fbThanksText: 'Je lis tout.', fbThanksReply: 'Je lis tout, et je te réponds par e-mail.',
  fbOffline: 'Pas de réseau pour l’instant : réessaie dans un moment.', fbFailed: 'L’envoi n’a pas abouti. Réessaie dans un moment.',
});
Object.assign(I18N.en, {
  fbMenu: 'Ideas or issues?', fbMenuSub: 'Tell me, I read everything', fbSettingsLink: 'Ideas or issues? Tell me',
  fbEyebrow: 'Your feedback', fbKind_idea: 'An idea', fbKind_bug: 'An issue', fbKind_other: 'Something else',
  fbPh_idea: 'What would help you?', fbPh_bug: 'What happened? On which screen?', fbPh_other: 'I’m listening…',
  fbEmpty: 'Write a few words first.', fbReply: 'I’d like a reply at {email}',
  fbEmailPh: 'Your email, if you’d like a reply', fbSend: 'Send',
  fbContext: 'Sent with the app version, current screen, language and browser, to understand faster.',
  fbThanks: 'Thank you', fbThanksText: 'I read everything.', fbThanksReply: 'I read everything, and I’ll reply by email.',
  fbOffline: 'No connection right now: try again in a moment.', fbFailed: 'Couldn’t send it. Try again in a moment.',
});

// Pluriel : en français 0 et 1 sont au singulier, en anglais seul 1 l'est
function tn(key, n, params) {
  const one = currentLang === 'fr' ? n <= 1 : n === 1;
  return t(key + (one ? '_one' : '_other'), { n, ...params });
}
const locale = () => t('locale');

// Textes fixes de la page (attributs data-i18n)
function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  const demo = document.getElementById('try-demo'); // « Essayer sans compte » garde la langue choisie
  if (demo) demo.href = `?demo&lang=${currentLang}`;
  const sw = document.getElementById('auth-lang');
  if (sw) sw.innerHTML = langSwitchHtml();
}

// Sélecteur « FR | EN » : les deux langues toujours visibles, la langue active surlignée
function langSwitchHtml() {
  return `<div class="seg" role="radiogroup" aria-label="${t('language')}">${['fr', 'en'].map(l =>
    `<button class="${l === currentLang ? 'active' : ''}" role="radio" aria-checked="${l === currentLang}" onclick="setLanguage('${l}')">${l.toUpperCase()}</button>`).join('')}</div>`;
}
function setLanguage(lang) {
  if (lang === currentLang) return;
  toggleLanguage();
}

function toggleLanguage() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
  applyTranslations();
  if (typeof switchAuth === 'function') switchAuth(authMode);
  if (Data.user) {
    render();
    if (sheetRefresh) sheetRefresh();
  }
}
