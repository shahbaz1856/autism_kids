-- ============================================================
--  Kind Minds – Complete SQL Database Schema
--  Version: 3.0  (full audit of all 26 screens)
--
--  Compatible with: PostgreSQL 15+ / MySQL 8+ / SQLite 3.35+
--
--  Notes:
--    • UUIDs stored as CHAR(36).
--      PostgreSQL: use gen_random_uuid()
--      MySQL:      use UUID()
--      SQLite:     generate at app layer (crypto.randomUUID)
--    • Timestamps use ISO-compatible TIMESTAMP / DATETIME.
--    • ENUM types written as VARCHAR + CHECK for portability.
--    • All seed data (questionnaire, tasks, badges, games) is
--      included as INSERT statements at the bottom of each section.
-- ============================================================

-- ════════════════════════════════════════════════════════════
--  1. USERS  (parent / caregiver accounts)
--     Source: authStore.ts, AuthScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE users (
    id              CHAR(36)      PRIMARY KEY,
    name            VARCHAR(120)  NOT NULL,
    email           VARCHAR(255)  NOT NULL UNIQUE,
    password_hash   VARCHAR(255)  NOT NULL,           -- hashed, never plain-text
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ════════════════════════════════════════════════════════════
--  2. PROFILES  (each child managed by a parent account)
--     Source: profileStore.ts, ProfilesScreen.tsx
--     Max 8 profiles per user (enforced at app layer).
-- ════════════════════════════════════════════════════════════
CREATE TABLE profiles (
    id          CHAR(36)      PRIMARY KEY,
    user_id     CHAR(36)      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name        VARCHAR(120)  NOT NULL,
    age         SMALLINT      CHECK (age >= 0 AND age <= 30),
    is_active   BOOLEAN       NOT NULL DEFAULT FALSE,  -- currently selected profile
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_profiles_user ON profiles(user_id);

-- ════════════════════════════════════════════════════════════
--  3. APP SETTINGS  (per-user preferences)
--     Source: appSettings.ts, SettingsScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE app_settings (
    user_id          CHAR(36)     PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    sounds_enabled   BOOLEAN      NOT NULL DEFAULT TRUE,
    haptics_enabled  BOOLEAN      NOT NULL DEFAULT TRUE,
    theme            VARCHAR(10)  NOT NULL DEFAULT 'system'
                                  CHECK (theme IN ('light', 'dark', 'system')),
    language         VARCHAR(10)  NOT NULL DEFAULT 'en'
                                  CHECK (language IN ('en', 'ur')),
    updated_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ════════════════════════════════════════════════════════════
--  4. REMINDERS  (per-profile notification config)
--     Source: RemindersScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE reminders (
    profile_id    CHAR(36)  PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    enabled       BOOLEAN   NOT NULL DEFAULT TRUE,
    bedtime_time  CHAR(5)   NOT NULL DEFAULT '21:00',  -- HH:MM
    play_time     CHAR(5)   NOT NULL DEFAULT '17:00',  -- HH:MM
    updated_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ════════════════════════════════════════════════════════════
--  5. ASD SCREENING QUESTIONNAIRE CATALOGUE
--     Source: data/questions.ts  (20 static questions, seeded)
-- ════════════════════════════════════════════════════════════
CREATE TABLE questions (
    id         INTEGER       PRIMARY KEY,   -- 1-20 (matches QuestionDef.id)
    text       TEXT          NOT NULL,
    category   VARCHAR(80)   NOT NULL,
    direction  VARCHAR(10)   NOT NULL CHECK (direction IN ('positive', 'negative'))
);

INSERT INTO questions (id, text, category, direction) VALUES
(1,  'Does the child respond when their name is called?',                                              'Social Communication',  'positive'),
(2,  'Does the child make eye contact during interactions?',                                           'Social Communication',  'positive'),
(3,  'Does the child point to objects to show interest (proto-declarative pointing)?',                 'Joint Attention',       'positive'),
(4,  'Does the child follow your gaze or pointing finger to look at something?',                       'Joint Attention',       'positive'),
(5,  'Does the child show interest in other children and try to play with them?',                      'Social Interaction',    'positive'),
(6,  'Does the child use gestures to communicate (waving, nodding, shaking head)?',                   'Social Communication',  'positive'),
(7,  'Does the child share enjoyment or achievements with others (e.g., showing a drawing)?',         'Social Interaction',    'positive'),
(8,  'Does the child respond appropriately to others'' emotions (e.g., comfort someone who is sad)?', 'Emotional Reciprocity', 'positive'),
(9,  'Does the child engage in back-and-forth conversational exchanges or babbling?',                  'Social Communication',  'positive'),
(10, 'Does the child use words or phrases appropriate for their age?',                                 'Language Development',  'positive'),
(11, 'Does the child have repetitive body movements (hand-flapping, rocking, spinning)?',             'Repetitive Behaviors',  'negative'),
(12, 'Does the child insist on following the same routines or rituals?',                              'Restricted Behaviors',  'negative'),
(13, 'Does the child have difficulty adapting to changes in routine or environment?',                  'Restricted Behaviors',  'negative'),
(14, 'Does the child show unusually intense or narrow interests (fixation on specific objects)?',      'Restricted Interests',  'negative'),
(15, 'Does the child line up toys or objects in a specific order repeatedly?',                         'Repetitive Behaviors',  'negative'),
(16, 'Is the child unusually sensitive to sounds (covers ears, distressed by loud noises)?',          'Sensory Processing',    'negative'),
(17, 'Does the child show unusual reactions to textures, tastes, or smells?',                         'Sensory Processing',    'negative'),
(18, 'Does the child engage in pretend or imaginative play (e.g., feeding a doll)?',                  'Imagination',           'positive'),
(19, 'Does the child imitate actions of others (e.g., clapping, household tasks)?',                   'Social Learning',       'positive'),
(20, 'Does the child use varied facial expressions to convey emotions?',                               'Facial Expression',     'positive');

-- ════════════════════════════════════════════════════════════
--  6. SCREENING SESSIONS  (one per screening run)
--     Source: ScreeningContext.tsx, history.ts,
--             QuestionnaireScreen.tsx, ResultsScreen.tsx, HistoryScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE screening_sessions (
    id               CHAR(36)     PRIMARY KEY,
    profile_id       CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    facial_score     NUMERIC(5,2),          -- 0-100 (from image analysis)
    behavioral_score NUMERIC(5,2),          -- 0-100 (from questionnaire)
    overall_score    NUMERIC(5,2),          -- 0-100
    severity         VARCHAR(10)  NOT NULL
                                  CHECK (severity IN ('Normal','Mild','Moderate','Severe')),
    image_url        TEXT,                  -- optional captured photo path / URL
    screened_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_screening_profile ON screening_sessions(profile_id);

-- Per-question answers for a screening session
CREATE TABLE screening_answers (
    id           CHAR(36)  PRIMARY KEY,
    session_id   CHAR(36)  NOT NULL REFERENCES screening_sessions(id) ON DELETE CASCADE,
    question_id  INTEGER   NOT NULL REFERENCES questions(id),
    answer       SMALLINT  NOT NULL CHECK (answer BETWEEN 0 AND 4),  -- 0=Never…4=Always
    UNIQUE (session_id, question_id)
);

CREATE INDEX idx_answers_session ON screening_answers(session_id);

-- ════════════════════════════════════════════════════════════
--  7. SLEEP LOG
--     Source: SleepScreen.tsx  (sounds, stories, log, routine tabs)
-- ════════════════════════════════════════════════════════════
CREATE TABLE sleep_logs (
    id          CHAR(36)   PRIMARY KEY,
    profile_id  CHAR(36)   NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    log_date    DATE       NOT NULL,
    bedtime     CHAR(5)    NOT NULL,   -- HH:MM
    wake_time   CHAR(5)    NOT NULL,   -- HH:MM
    quality     SMALLINT   NOT NULL CHECK (quality BETWEEN 1 AND 5),
    notes       TEXT,
    logged_at   TIMESTAMP  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (profile_id, log_date)
);

CREATE INDEX idx_sleep_profile ON sleep_logs(profile_id);

-- ════════════════════════════════════════════════════════════
--  8. DAILY TASK CATALOGUE  (18 static tasks, seeded)
--     Source: DailyTasksScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE task_catalogue (
    id        VARCHAR(20)  PRIMARY KEY,
    text      TEXT         NOT NULL,
    category  VARCHAR(40)  NOT NULL,
    emoji     VARCHAR(10)
);

INSERT INTO task_catalogue (id, text, category, emoji) VALUES
('eye1',     'Practice eye contact for 5 minutes during play',          'Social',       '👀'),
('eye2',     'Make eye contact when calling your child''s name',        'Social',       '📢'),
('visual1',  'Use visual cards to communicate today''s schedule',       'Communication','🃏'),
('visual2',  'Point to objects and name them together',                 'Communication','👆'),
('reward1',  'Reward one positive behavior with praise',                'Behavior',     '⭐'),
('reward2',  'Use a calm voice during a difficult moment',              'Behavior',     '🧘'),
('routine1', 'Follow the same bedtime routine step by step',            'Routine',      '🌙'),
('routine2', 'Create a visual timer for transitions',                   'Routine',      '⏰'),
('sensory1', 'Try a sensory activity (playdough, water, sand)',         'Sensory',      '🎨'),
('sensory2', 'Give your child a quiet break when overwhelmed',          'Sensory',      '🤫'),
('play1',    'Spend 10 minutes in child-led play',                      'Play',         '🧸'),
('play2',    'Practice turn-taking in a simple game',                   'Play',         '🎲'),
('speech1',  'Read a short picture book together',                      'Speech',       '📖'),
('speech2',  'Sing a familiar song and pause for child to fill in',    'Speech',       '🎵'),
('motor1',   'Do a simple exercise together (jumping, clapping)',        'Motor',        '🤸'),
('social1',  'Practice greeting someone (wave, say hi)',                'Social',       '👋'),
('self1',    'Take 5 minutes for yourself — you matter too',            'Self-Care',    '☕'),
('self2',    'Write down one thing your child did well today',          'Self-Care',    '📝');

-- ════════════════════════════════════════════════════════════
--  9. DAILY TASK SESSIONS + COMPLETION + STREAK
--     Source: DailyTasksScreen.tsx
--     One session per profile per day.  Tasks reset each new day.
-- ════════════════════════════════════════════════════════════
CREATE TABLE daily_task_sessions (
    id            CHAR(36)   PRIMARY KEY,
    profile_id    CHAR(36)   NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    session_date  DATE       NOT NULL,
    streak_count  INTEGER    NOT NULL DEFAULT 0,   -- consecutive fully-completed days
    created_at    TIMESTAMP  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (profile_id, session_date)
);

CREATE INDEX idx_dtask_profile ON daily_task_sessions(profile_id);

-- Tasks assigned to a session and their completion state
CREATE TABLE daily_task_items (
    id          CHAR(36)     PRIMARY KEY,
    session_id  CHAR(36)     NOT NULL REFERENCES daily_task_sessions(id) ON DELETE CASCADE,
    task_id     VARCHAR(20)  NOT NULL REFERENCES task_catalogue(id),
    completed   BOOLEAN      NOT NULL DEFAULT FALSE,
    UNIQUE (session_id, task_id)
);

-- ════════════════════════════════════════════════════════════
-- 10. ROUTINE BUILDER  (custom daily schedule per profile)
--     Source: RoutineBuilderScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE routine_items (
    id           CHAR(36)     PRIMARY KEY,
    profile_id   CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    time_of_day  CHAR(5)      NOT NULL,   -- HH:MM
    activity     VARCHAR(255) NOT NULL,
    icon_key     VARCHAR(20)  NOT NULL DEFAULT 'other'
                              CHECK (icon_key IN ('wake','sleep','school','eat','bath','play','bed','other')),
    completed    BOOLEAN      NOT NULL DEFAULT FALSE,
    sort_order   INTEGER      NOT NULL DEFAULT 0,
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_routine_profile ON routine_items(profile_id);

-- ════════════════════════════════════════════════════════════
-- 11. REWARDS  (stars + badges per profile)
--     Source: rewardsStore.ts, RewardsScreen.tsx
-- ════════════════════════════════════════════════════════════

-- Star balance (one row per profile, updated in-place)
CREATE TABLE rewards (
    profile_id  CHAR(36)   PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    stars       INTEGER    NOT NULL DEFAULT 0 CHECK (stars >= 0),
    updated_at  TIMESTAMP  NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Badge catalogue (seeded)
CREATE TABLE badge_catalogue (
    id          VARCHAR(40)  PRIMARY KEY,
    title       VARCHAR(80)  NOT NULL,
    description TEXT,
    emoji       VARCHAR(10)
);

INSERT INTO badge_catalogue (id, title, description, emoji) VALUES
('first_game',           'First Play',       'Completed a game level',       '🎮'),
('five_stars',           '5 Stars',          'Earned 5 total stars',         '⭐'),
('ten_stars',            '10 Stars',         'Earned 10 total stars',        '🌟'),
('schedule_first',       'Schedule Starter', 'Completed a schedule step',    '🗓️'),
('sleep_story_listener', 'Story Listener',   'Listened to a sleep story',    '📖');

-- Earned badges (many-to-many between profiles and badges)
CREATE TABLE profile_badges (
    profile_id  CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    badge_id    VARCHAR(40)  NOT NULL REFERENCES badge_catalogue(id),
    earned_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (profile_id, badge_id)
);

-- ════════════════════════════════════════════════════════════
-- 12. THERAPY GAMES  – catalogue + progress + sessions
--     Source: TherapyGamesScreen.tsx
--     Progress is scoped per profile per game (level unlocked + best scores).
-- ════════════════════════════════════════════════════════════

-- Static game catalogue (12 games, seeded)
CREATE TABLE game_catalogue (
    id           VARCHAR(40)  PRIMARY KEY,
    title        VARCHAR(80)  NOT NULL,
    description  TEXT,
    category     VARCHAR(30),
    score_mode   VARCHAR(15)  NOT NULL DEFAULT 'higherBetter'
                              CHECK (score_mode IN ('higherBetter', 'lowerBetter'))
);

INSERT INTO game_catalogue (id, title, description, category, score_mode) VALUES
('eye-contact',   'Eye Contact Practice',  'Follow the eyes and tap when they look at you',      'Social',    'higherBetter'),
('emotion-match', 'Emotion Match',         'Match the emotion to the correct face',               'Emotional', 'higherBetter'),
('sound-imitation','Pattern Memory',       'Remember and repeat the pattern',                     'Memory',    'higherBetter'),
('focus-game',    'Focus Builder',         'Find the matching object before time runs out',       'Focus',     'higherBetter'),
('color-sort',    'Color Sorting',         'Sort items by color into the right groups',           'Cognitive', 'higherBetter'),
('memory-cards',  'Memory Cards',          'Flip cards to find matching pairs',                   'Memory',    'lowerBetter'),
('counting',      'Counting Fun',          'Count the objects and pick the right number',         'Math',      'higherBetter'),
('simon-says',    'Simon Says',            'Follow the color sequence correctly',                 'Memory',    'higherBetter'),
('odd-one-out',   'Odd One Out',           'Tap the one emoji that doesn''t match',              'Focus',     'higherBetter'),
('quick-tap',     'Quick Tap',             'React fast when the screen says TAP!',               'Reaction',  'higherBetter'),
('star-hop',      'Star Hop Adventure',    'Jump over obstacles and collect stars (Mario-style)', 'Platform',  'higherBetter'),
('coin-run',      'Coin Run',              'Run and collect coins with one-tap jumps',            'Platform',  'higherBetter');

-- Per-profile game progress (unlocked level + best score per level)
CREATE TABLE game_progress (
    id              CHAR(36)     PRIMARY KEY,
    profile_id      CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id         VARCHAR(40)  NOT NULL REFERENCES game_catalogue(id),
    unlocked_level  SMALLINT     NOT NULL DEFAULT 1,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (profile_id, game_id)
);

CREATE INDEX idx_game_progress_profile ON game_progress(profile_id);

-- Best score achieved per profile per game per level
CREATE TABLE game_level_bests (
    id          CHAR(36)     PRIMARY KEY,
    profile_id  CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id     VARCHAR(40)  NOT NULL REFERENCES game_catalogue(id),
    level       SMALLINT     NOT NULL,
    best_score  INTEGER      NOT NULL DEFAULT 0,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (profile_id, game_id, level)
);

-- Individual completed game plays (for history / analytics)
CREATE TABLE game_sessions (
    id           CHAR(36)     PRIMARY KEY,
    profile_id   CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    game_id      VARCHAR(40)  NOT NULL REFERENCES game_catalogue(id),
    level        SMALLINT     NOT NULL DEFAULT 1,
    score        INTEGER      NOT NULL DEFAULT 0,
    stars_earned SMALLINT     NOT NULL DEFAULT 0 CHECK (stars_earned >= 0),
    completed    BOOLEAN      NOT NULL DEFAULT FALSE,
    played_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_game_sessions_profile ON game_sessions(profile_id);

-- ════════════════════════════════════════════════════════════
-- 13. SENSORY SCANNER
--     Source: SensoryScannerScreen.tsx
--     Records per-session domain scores + individual question answers.
-- ════════════════════════════════════════════════════════════
CREATE TABLE sensory_sessions (
    id                CHAR(36)  PRIMARY KEY,
    profile_id        CHAR(36)  NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    visual_score      SMALLINT  NOT NULL DEFAULT 0,   -- raw sum, max 6
    auditory_score    SMALLINT  NOT NULL DEFAULT 0,   -- max 6
    tactile_score     SMALLINT  NOT NULL DEFAULT 0,   -- max 6
    taste_smell_score SMALLINT  NOT NULL DEFAULT 0,   -- max 6
    environment_score SMALLINT  NOT NULL DEFAULT 0,   -- max 3
    vestibular_score  SMALLINT  NOT NULL DEFAULT 0,   -- max 3
    overall_score     SMALLINT  NOT NULL DEFAULT 0,   -- max 30
    assessed_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sensory_profile ON sensory_sessions(profile_id);

-- Individual answers for each sensory session (10 questions, score 0-3)
CREATE TABLE sensory_answers (
    id           CHAR(36)     PRIMARY KEY,
    session_id   CHAR(36)     NOT NULL REFERENCES sensory_sessions(id) ON DELETE CASCADE,
    question_id  VARCHAR(20)  NOT NULL,   -- e.g. 'light', 'loud', 'touch'
    score        SMALLINT     NOT NULL CHECK (score BETWEEN 0 AND 3),
    UNIQUE (session_id, question_id)
);

-- ════════════════════════════════════════════════════════════
-- 14. CALM MODE SESSIONS
--     Source: CalmModeScreen.tsx
--     Tracks usage of breathing exercises, calming steps, sounds.
-- ════════════════════════════════════════════════════════════
CREATE TABLE calm_sessions (
    id               CHAR(36)     PRIMARY KEY,
    profile_id       CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    mode             VARCHAR(20)  NOT NULL
                                  CHECK (mode IN ('breathing','calming-steps','sounds')),
    duration_seconds INTEGER,                -- session length (optional)
    cycles_completed SMALLINT,               -- breathing: full inhale/hold/exhale cycles
    started_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_calm_profile ON calm_sessions(profile_id);

-- ════════════════════════════════════════════════════════════
-- 15. PARENT WELLNESS
--     Source: ParentWellnessScreen.tsx
--     Stores per-user daily visit streak + burnout quiz results.
-- ════════════════════════════════════════════════════════════

-- Daily visit streak for the parent wellness screen
CREATE TABLE parent_wellness_streaks (
    user_id      CHAR(36)  PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    streak_days  INTEGER   NOT NULL DEFAULT 0,
    last_visit   DATE      NOT NULL,
    updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Burnout self-assessment quiz results (one row per completed quiz)
CREATE TABLE burnout_assessments (
    id           CHAR(36)     PRIMARY KEY,
    user_id      CHAR(36)     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_score  NUMERIC(5,2) NOT NULL,   -- 0-100 percentage
    level_label  VARCHAR(20)  NOT NULL
                              CHECK (level_label IN ('Low Burnout','Mild Burnout','Moderate Burnout','High Burnout')),
    answers_json TEXT,        -- JSON array of 8 integer scores (0-4 each)
    assessed_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_burnout_user ON burnout_assessments(user_id);

-- ════════════════════════════════════════════════════════════
-- 16. VISUAL SCHEDULE  (simple picture schedule per profile)
--     Source: VisualScheduleScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE visual_schedule_cards (
    id          CHAR(36)     PRIMARY KEY,
    profile_id  CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    label       VARCHAR(120) NOT NULL,
    emoji       VARCHAR(10),
    image_url   TEXT,
    sort_order  INTEGER      NOT NULL DEFAULT 0,
    completed   BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vschedule_profile ON visual_schedule_cards(profile_id);

-- ════════════════════════════════════════════════════════════
-- 17. PROGRESS SNAPSHOTS  (weekly rollup for dashboard)
--     Source: ProgressDashboard.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE progress_snapshots (
    id                 CHAR(36)     PRIMARY KEY,
    profile_id         CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    snapshot_date      DATE         NOT NULL,   -- Monday that starts the week
    tasks_completed    SMALLINT     NOT NULL DEFAULT 0,
    tasks_total        SMALLINT     NOT NULL DEFAULT 0,
    avg_sleep_quality  NUMERIC(3,1),
    stars_earned       INTEGER      NOT NULL DEFAULT 0,
    badges_earned      SMALLINT     NOT NULL DEFAULT 0,
    screenings_done    SMALLINT     NOT NULL DEFAULT 0,
    created_at         TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (profile_id, snapshot_date)
);

CREATE INDEX idx_progress_profile ON progress_snapshots(profile_id);

-- ════════════════════════════════════════════════════════════
-- 18. BACKUP / EXPORT LOG  (tracks when data was exported)
--     Source: BackupScreen.tsx
-- ════════════════════════════════════════════════════════════
CREATE TABLE backup_logs (
    id           CHAR(36)     PRIMARY KEY,
    user_id      CHAR(36)     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    profile_id   CHAR(36)     REFERENCES profiles(id) ON DELETE SET NULL,
    export_type  VARCHAR(20)  NOT NULL DEFAULT 'full'
                              CHECK (export_type IN ('full','profile','screenings')),
    file_name    VARCHAR(255),
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_backup_user ON backup_logs(user_id);

-- ════════════════════════════════════════════════════════════
-- 19. CALM TOOLKIT  (First-Then card + Choice Board per profile)
--     Source: CalmToolkitScreen.tsx
--     Stores the user-customisable "First–Then" prompt and the
--     list of choice-board cards for each profile.
-- ════════════════════════════════════════════════════════════

-- First-Then card (one row per profile, upserted on every change)
CREATE TABLE calm_first_then (
    profile_id   CHAR(36)     PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    first_text   VARCHAR(255) NOT NULL DEFAULT '🧸 Put toys away',
    then_text    VARCHAR(255) NOT NULL DEFAULT '⭐ Play a game',
    updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Choice board cards (up to 8 per profile)
CREATE TABLE calm_choice_cards (
    id           CHAR(36)     PRIMARY KEY,
    profile_id   CHAR(36)     NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    emoji        VARCHAR(10)  NOT NULL DEFAULT '✅',
    label        VARCHAR(120) NOT NULL,
    sort_order   INTEGER      NOT NULL DEFAULT 0,
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_choice_cards_profile ON calm_choice_cards(profile_id);

-- ════════════════════════════════════════════════════════════
-- END OF SCHEMA
-- 19 logical groups / 32 tables
-- ════════════════════════════════════════════════════════════
