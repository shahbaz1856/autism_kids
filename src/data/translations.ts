export const translations = {
  en: {
    settings: {
      title: "Settings",
      subtitle: "Control the app experience",
      language: {
        title: "Language",
        en: "English",
        ur: "اردو"
      },
      theme: {
        title: "Theme",
        system: "System",
        light: "Light",
        dark: "Dark"
      },
      sounds: {
        title: "Sounds",
        on: "Sounds on",
        off: "Sounds off"
      },
      haptics: {
        title: "Haptics",
        on: "On",
        off: "Off"
      },
      save: "Save",
      saved: "Settings saved"
    },
    nav: {
      home: "Home",
      games: "Games",
      calm: "Calm",
      tasks: "Tasks",
      guide: "Guide"
    },
    home: {
      title: "ASD Early Screening",
      description: "AI-powered screening tool for early detection of Autism Spectrum Disorder in children. Combines facial analysis with behavioral assessment.",
      start_screening: "Start Screening",
      tools_title: "Tools & Support",
      steps: {
        capture: {
          title: "Capture Photo",
          desc: "Take or upload a clear photo of the child's face"
        },
        questionnaire: {
          title: "Answer Questions",
          desc: "Complete a short behavioral questionnaire"
        },
        results: {
          title: "Get Results",
          desc: "Receive an instant AI-powered screening report"
        }
      },
      features: {
        profiles: "Profiles",
        profiles_desc: "Separate progress for each child",
        games: "Therapy Games",
        games_desc: "Fun skill-building activities",
        calm: "Calm Mode",
        calm_desc: "Emergency meltdown support",
        toolkit: "Calm Toolkit",
        toolkit_desc: "First‑Then, choice board, emotions",
        tasks: "Daily Tasks",
        tasks_desc: "Small daily micro-tasks",
        progress: "Progress",
        progress_desc: "Track improvement over time",
        sensory: "Sensory Scanner",
        sensory_desc: "Discover sensory sensitivities",
        routine: "Routine Builder",
        routine_desc: "Visual daily schedules",
        visual: "Visual Schedule",
        visual_desc: "Now / Next / Done cards",
        wellness: "Parent Wellness",
        wellness_desc: "Self-care & burnout check",
        sleep: "Sleep Helper",
        sleep_desc: "Better sleep for your child",
        reminders: "Reminders",
        reminders_desc: "Bedtime & play reminders",
        rewards: "Rewards",
        rewards_desc: "Stars & badges",
        backup: "Backup",
        backup_desc: "Export / import data",
        sibling: "Sibling Guide",
        sibling_desc: "Tips for brothers & sisters",
        doctor_connect: "Doctor Connect",
        doctor_connect_desc: "Book & consult experts"
      },

      disclaimer: "Disclaimer: This app is a research tool and not a certified diagnostic instrument. Results should not replace professional medical evaluation."
    },
    questionnaire: {
      progress: "Question {current} of {total}",
      error_no_photo: "Please capture a photo first.",
      go_to_capture: "Go to Capture",
      next_question: "Next Question",
      analyze_results: "Analyze Results"
    },
    capture: {
      title: "Capture Photo",
      subtitle: "Upload a clear, well-lit photo of the child's face facing the camera.",
      action_title: "Take Photo or Upload",
      action_desc: "Tap to open camera or select from gallery",
      choose_files: "Choose from Files",
      success: "Image uploaded successfully",
      error_invalid: "Please select a valid image file.",
      guidelines: {
        title: "Photo Guidelines",
        tip1: "Ensure the child's face is clearly visible",
        tip2: "Use good, even lighting (avoid harsh shadows)",
        tip3: "Child should be facing the camera directly",
        tip4: "Remove glasses or face coverings if possible"
      },
      continue: "Continue to Questionnaire"
    },
    analyzing: {
      title: "On-Device AI Analysis",
      stage1: "Loading AI model...",
      stage2: "Extracting facial features...",
      stage3: "Scoring behavioral questionnaire...",
      stage4: "Computing analysis results...",
      privacy_msg: "All processing happens locally on your device"
    },
    results: {
      title: "Screening Results",
      no_results: "No results available.",
      start_screening: "Start Screening",
      facial_analysis: "Facial Analysis",
      behavioral: "Behavioral",
      next_steps: "Recommended Next Steps",
      share: "Share",
      new_screening: "New Screening",
      disclaimer: "This is a research screening tool, not a clinical diagnosis. Always consult qualified healthcare professionals for official evaluation.",
      severity: {
        Normal: {
          label: "Normal",
          desc: "No significant indicators of ASD were detected.",
          guidance: "Continue monitoring developmental milestones. Regular pediatric check-ups are recommended."
        },
        Mild: {
          label: "Mild",
          desc: "Some mild indicators were detected that may warrant further observation.",
          guidance: "Consider scheduling a follow-up with a developmental pediatrician for a comprehensive evaluation."
        },
        Moderate: {
          label: "Moderate",
          desc: "Moderate indicators suggest further professional evaluation is recommended.",
          guidance: "We recommend consulting with a qualified specialist for a thorough diagnostic assessment."
        },
        Severe: {
          label: "Severe",
          desc: "Significant indicators were detected. Professional consultation is strongly advised.",
          guidance: "Please seek a comprehensive diagnostic evaluation from a certified professional as soon as possible."
        }
      }
    },
    games: {
      title: "Therapy Games",
      subtitle: "Improve skills through play",
      round: "Round {current} of {total}",
      score: "Score: {val}",
      level: "Level {val}",
      best: "Best: {val}",
      game_over: "Game Over",
      try_again: "Try Again",
      back: "Back",
      correct: "✅ Correct!",
      wrong: "❌ Wrong!",
      try_again_feedback: "❌ Try again!",
      found_it: "✅ Found it!",
      times_up: "⏳ Time's up!",
      too_slow: "⏳ Too slow!",
      well_done: "🎉 Well Done!",
      complete: "Game Complete",
      eye_contact: {
        title: "Eye Contact Practice",
        desc: "Follow the eyes and tap when they look at you",
        question: "Is the face looking at you?",
        yes: "Yes 👀",
        no: "No 👉"
      },
      emotion_match: {
        title: "Emotion Match",
        desc: "Match the emotion to the correct face",
        question: "What emotion is this?",
        emotions: {
          happy: "Happy",
          sad: "Sad",
          angry: "Angry",
          scared: "Scared",
          surprised: "Surprised",
          loving: "Loving"
        }
      },
      focus_builder: {
        title: "Focus Builder",
        desc: "Find the matching object before time runs out",
        question: "Find this:"
      },
      color_sorting: {
        title: "Color Sorting",
        desc: "Sort items by color into the right groups",
        question: "What color is this?",
        colors: {
          red: "Red",
          yellow: "Yellow",
          green: "Green",
          blue: "Blue"
        }
      },
      memory_cards: {
        title: "Memory Cards",
        desc: "Flip cards to find matching pairs",
        question: "Find all matching pairs!",
        moves: "Moves: {val}",
        matches: "Matches: {current}/{total}",
        complete_label: "Completed in {val} moves!"
      },
      counting: {
        title: "Counting Fun",
        desc: "Count the objects and pick the right number",
        question: "How many do you see?"
      },
      simon_says: {
        title: "Simon Says",
        desc: "Follow the color sequence correctly",
        watch: "Watch...",
        your_turn: "Your turn!",
        stage: "Stage {val}",
        complete_label: "You reached stage {val}!"
      },
      odd_one_out: {
        title: "Odd One Out",
        desc: "Tap the one emoji that doesn’t match",
        question: "Tap the one that’s different.",
        too_slow: "⏳ Too slow!"
      },
      quick_tap: {
        title: "Quick Tap",
        desc: "React fast when the screen says TAP!",
        wait: "Wait for TAP…",
        tap_now: "TAP now! (≤ {val}ms)",
        too_soon: "❌ Too soon!",
        early_warning: "Try not to tap early. Faster reaction unlocks higher levels."
      },
      platformer: {
        star_hop: {
          title: "Star Hop Adventure",
          desc: "Jump over obstacles and collect stars"
        },
        coin_run: {
          title: "Coin Run",
          desc: "Run and collect coins with one-tap jumps"
        }
      },
      jump: "Jump",
      next_round: "Next Round",
      nice: "Nice!",
      speed: "Speed {val}x",
      calm_tip_star_hop: "Designed to be calm: no loud effects, simple visuals, and you can always try again.",
      one_action_tip_coin_run: "One action game: just tap to jump. Early levels are slower and easier."
    },

    calm: {
      title: "Calm Mode",
      subtitle: "Gently regulate together",
      quote: "Take a deep breath. You've got this. ❤️",
      tip_footer: "Remember: meltdowns are not bad behavior. Your child is overwhelmed and needs your support. 💙",
      breathing: {
        title: "Breathing Exercise",
        desc: "Guided breathing for you and your child",
        inhale: "Breathe In",
        hold: "Hold",
        exhale: "Breathe Out",
        cycle: "Cycle {val}",
        instruction: "Breathe slowly with your child. This helps both of you calm down together."
      },
      steps: {
        title: "Calming Steps",
        desc: "Step-by-step meltdown guide",
        guide_title: "Step-by-Step Calming Guide",
        guide_subtitle: "Follow these steps during a meltdown",
        step_label: "Step {current} of {total}",
        items: [
          { title: "Stay Calm Yourself", desc: "Take a deep breath. Your child feels your energy. Speak softly and slowly." },
          { title: "Ensure Safety", desc: "Move your child away from anything dangerous. Clear the space around them." },
          { title: "Reduce Stimulation", desc: "Turn off loud sounds, dim lights if possible. Less input helps them regulate." },
          { title: "Use Simple Words", desc: "Say 'I'm here' or 'You're safe.' Don't ask questions or give instructions." },
          { title: "Offer Comfort Object", desc: "Give their favorite toy, blanket, or sensory item if they accept it." },
          { title: "Wait Patiently", desc: "Don't rush. Meltdowns need time. Stay close but don't force contact." },
          { title: "Gentle Physical Comfort", desc: "If they allow it, offer a hug or gentle pressure. Some children find deep pressure calming." },
          { title: "After the Meltdown", desc: "When calm, offer water and a quiet activity. Don't discuss what happened yet." }
        ]
      },
      sounds: {
        title: "Calming Sounds",
        desc: "Soothing sounds to help relax",
        subtitle: "Tap to play soothing sounds",
        disabled_msg: "Sounds are disabled. Turn sounds on from Settings.",
        tip: "Use headphones for best experience. Sounds are generated in real-time.",
        items: {
          rain: "Gentle Rain",
          ocean: "Ocean Waves",
          birds: "Bird Songs",
          lullaby: "Soft Lullaby",
          white: "White Noise",
          heartbeat: "Heartbeat"
        }
      }
    },
    tasks: {
      title: "Daily Tasks",
      subtitle: "Small steps, big improvement",
      progress: "Today's Progress",
      all_done: "All Done! 🎉",
      all_done_subtitle: "Amazing work today! Consistency is key to progress.",
      streak: "{val}d",
      items: {
        eye1: "Practice eye contact for 5 minutes during play",
        eye2: "Make eye contact when calling child's name",
        visual1: "Use visual cards for today's schedule",
        visual2: "Point to objects and name them together",
        reward1: "Reward one positive behavior with praise",
        reward2: "Use a calm voice during difficult moment",
        routine1: "Follow same bedtime routine step by step",
        routine2: "Create a visual timer for transitions",
        sensory1: "Try a sensory activity (playdough, sand)",
        sensory2: "Give child a quiet break when overwhelmed",
        play1: "Spend 10 minutes in child-led play",
        play2: "Practice turn-taking in a simple game",
        speech1: "Read a short picture book together",
        speech2: "Sing a familiar song and pause for child",
        motor1: "Do a simple exercise (jumping, clapping)",
        social1: "Practice greeting someone (wave, hi)",
        self1: "Take 5 minutes for yourself — you matter too ❤️",
        self2: "Write down one thing child did well today"
      },
      categories: {
        social: "Social",
        communication: "Communication",
        behavior: "Behavior",
        routine: "Routine",
        sensory: "Sensory",
        play: "Play",
        speech: "Speech",
        motor: "Motor",
        self_care: "Self-Care"
      }
    },
    routine: {
      title: "Routine Builder",
      subtitle: "Visual schedules for child",
      templates: {
        title: "Quick Templates",
        morning: "Morning Routine",
        after_school: "After School",
        bedtime: "Bedtime Routine",
        items_count: "{val} activities"
      },
      add_form: {
        placeholder: "Activity name...",
        btn_add: "Add",
        btn_update: "Update",
        btn_cancel: "Cancel",
        btn_add_activity: "Add Activity"
      },
      icons: {
        wake: "Morning",
        eat: "Meal",
        school: "School",
        bath: "Bath",
        play: "Play",
        bed: "Bedtime",
        other: "Other"
      },
      progress: "{current} of {total} done today",
      print_title: "Daily Visual Routine"
    },
    wellness: {
      title: "Parent Wellness",
      subtitle: "Take care of yourself too ❤️",
      tabs: {
        home: "Home",
        checkin: "Check-in",
        breathe: "Breathe",
        inspire: "Inspire"
      },
      streak: "{val} Day Streak",
      streak_sub: "You're showing up for yourself!",
      burnout_check: "Burnout Check",
      burnout_sub: "Quick self-assessment",
      breathing: "Breathing",
      breathing_sub: "Guided relaxation",
      tips_title: "Daily Self-Care Reminders",
      tips: [
        "Drink enough water today",
        "Take a 10-minute walk outside",
        "Call a friend or family member",
        "Do something that makes you smile",
        "Go to bed 30 minutes earlier"
      ],
      burnout: {
        questions: [
          "I feel emotionally exhausted from caring for my child.",
          "I often feel overwhelmed by daily responsibilities.",
          "I find it hard to enjoy activities I used to love.",
          "I feel isolated or alone in my struggles.",
          "I have trouble sleeping due to stress or worry.",
          "I feel guilty about not doing enough for my child.",
          "I struggle to ask for help from others.",
          "I feel physically tired most of the time."
        ],
        results: {
          low: { label: "Low Burnout", advice: "You're managing well! Keep taking care of yourself." },
          mild: { label: "Mild Burnout", advice: "Consider scheduling regular breaks and self-care time." },
          moderate: { label: "Moderate Burnout", advice: "Please reach out for support. You deserve help and rest." },
          severe: { label: "High Burnout", advice: "Your wellbeing matters. Please consider talking to a professional." }
        },
        btn_retake: "Retake",
        never: "Never",
        rarely: "Rarely",
        sometimes: "Sometimes",
        often: "Often",
        always: "Always"
      },
      quotes: [
        { text: "You are exactly the parent your child needs.", author: "Unknown" },
        { text: "Progress, not perfection, is what matters.", author: "Unknown" },
        { text: "It's okay to rest. You can't pour from an empty cup.", author: "Unknown" },
        { text: "Every small step you take is a victory.", author: "Unknown" },
        { text: "Your love is your child's greatest therapy.", author: "Unknown" },
        { text: "Be gentle with yourself. You're doing your best.", author: "Unknown" },
        { text: "The fact that you worry about being a good parent means you already are.", author: "Unknown" },
        { text: "You are stronger than you think.", author: "Unknown" }
      ]
    },
    sensory: {
      title: "Sensory Scanner",
      subtitle: "Understand your child's sensory needs",
      progress: "Question {current} of {total}",
      profile_complete: "Sensory Profile Complete",
      overall_score: "Overall Score: {val} / 30 — {label}",
      breakdown_title: "Sensitivity Breakdown",
      btn_retake: "Retake Assessment",
      levels: {
        low: "Low Sensitivity",
        mild: "Mild Sensitivity",
        moderate: "Moderate Sensitivity",
        severe: "High Sensitivity"
      },
      categories: {
        visual: "Visual",
        auditory: "Auditory",
        tactile: "Tactile",
        taste_smell: "Taste & Smell",
        environment: "Environment",
        vestibular: "Vestibular"
      },
      advice_titles: {
        triggers: "Common Triggers",
        tips: "Home Tips",
        tools: "Recommended Tools"
      },
      questions: [
        { id: "light", question: "How does your child react to bright lights or sunlight?", options: ["No reaction", "Slightly bothered", "Often avoids", "Very distressed"] },
        { id: "patterns", question: "Does your child get upset by busy visual patterns or cluttered rooms?", options: ["Never", "Sometimes", "Often", "Always"] },
        { id: "loud", question: "How does your child react to loud or sudden sounds?", options: ["No reaction", "Slightly startled", "Covers ears", "Cries or panics"] },
        { id: "background", question: "Is your child bothered by background noise (TV, crowds)?", options: ["Never", "Sometimes", "Often", "Always"] },
        { id: "touch", question: "Does your child avoid certain textures (clothing tags, fabrics)?", options: ["Never", "Occasionally", "Frequently", "Constantly"] },
        { id: "hugs", question: "How does your child respond to hugs or being touched?", options: ["Enjoys it", "Tolerates it", "Often pulls away", "Strongly resists"] },
        { id: "food_texture", question: "Does your child refuse foods based on texture?", options: ["Eats everything", "Slightly picky", "Very selective", "Extremely limited diet"] },
        { id: "smells", question: "Is your child sensitive to certain smells?", options: ["Not at all", "Mildly", "Noticeably", "Extremely"] },
        { id: "temperature", question: "Does your child react strongly to temperature changes?", options: ["No reaction", "Slight discomfort", "Very uncomfortable", "Extreme reaction"] },
        { id: "movement", question: "How does your child react to swinging, spinning, or car rides?", options: ["Enjoys it", "Neutral", "Gets dizzy quickly", "Refuses or panics"] }
      ],
      advice: {
        visual: {
          triggers: ["Bright fluorescent lights", "Busy patterns & clutter", "Screen glare", "Flashing lights"],
          tips: ["Use warm, dimmable lighting at home", "Keep rooms tidy and visually calm", "Provide sunglasses for outdoor use", "Avoid flickering screens"],
          tools: ["Dimmable LED bulbs", "Sunglasses for sensory needs", "Visual clutter organizers"]
        },
        auditory: {
          triggers: ["Sudden loud noises", "Crowded noisy places", "Background TV/music", "School bells or alarms"],
          tips: ["Give advance warning before loud events", "Create a quiet safe space at home", "Use noise-cancelling headphones in public", "Play white noise during sleep"],
          tools: ["Noise-cancelling headphones", "White noise machine", "Ear defenders for children"]
        },
        tactile: {
          triggers: ["Clothing tags & seams", "Certain fabric textures", "Unexpected touch", "Messy play materials"],
          tips: ["Remove tags from all clothing", "Let child choose comfortable fabrics", "Ask before touching/hugging", "Introduce textures gradually"],
          tools: ["Tagless clothing", "Weighted blanket", "Fidget toys", "Seamless socks"]
        },
        taste_smell: {
          triggers: ["Strong food smells", "New food textures", "Mixed-texture foods", "Perfumes & cleaning products"],
          tips: ["Introduce new foods slowly, one at a time", "Respect food preferences — don't force", "Use unscented household products", "Let child smell food before tasting"],
          tools: ["Food therapy tools", "Scent-free products", "Visual food cards"]
        },
        environment: {
          triggers: ["Sudden temperature changes", "Hot or cold extremes", "Humid environments", "Crowded spaces"],
          tips: ["Layer clothing for easy adjustment", "Maintain consistent room temperature", "Prepare child before environment changes", "Carry comfort items in new places"],
          tools: ["Layered clothing sets", "Portable fan", "Comfort blanket"]
        },
        vestibular: {
          triggers: ["Swings and slides", "Car rides", "Elevators & escalators", "Spinning activities"],
          tips: ["Start with gentle movement activities", "Let child control the pace", "Use car sickness remedies if needed", "Practice balance in safe settings"],
          tools: ["Therapy swing", "Balance board", "Motion sickness bands"]
        }
      }
    },
    sleep: {
      title: "Sleep Helper",
      subtitle: "Better sleep for child 🌙",
      tabs: {
        sounds: "🎵 Sounds",
        stories: "📖 Stories",
        log: "📊 Log",
        routine: "🌙 Routine"
      },
      sounds: {
        subtitle: "Tap a calming sound to play. Tap again to stop.",
        btn_stop: "Stop Sound",
        items: {
          rain: "Rain",
          ocean: "Ocean Waves",
          birds: "Forest Birds",
          white: "White Noise",
          lullaby: "Soft Lullaby",
          heartbeat: "Heartbeat"
        }
      },
      stories: {
        btn_listen: "Listen",
        btn_resume: "Resume",
        btn_pause: "Pause",
        btn_stop: "Stop Audio",
        btn_back: "← Back to Stories",
        time_label: "{val} min",
        items: [
          {
            title: "The Sleepy Star (5 minutes)",
            content: "Once upon a time, a little star named Twinkle felt very sleepy.\n\nTwinkle blinked slowly and looked down at the quiet world below. The moon was bright and kind, like a soft night-lamp in the sky. The moon whispered, “Good night, little one. You worked hard shining today.”\n\nTwinkle took a deep breath in… and a slow breath out…\n\nShe noticed how calm the sky felt. No rushing. No loud noises. Just gentle darkness and peaceful space.\n\nOne by one, other stars began to yawn too. They stretched their tiny sparkles like sleepy kittens. Twinkle smiled. “We can rest together,” she said.\n\nA soft cloud drifted by. It moved like a blanket, smooth and quiet. The cloud wrapped around Twinkle like a warm hug. Twinkle felt safe.\n\nThe moon said, “When you rest, your light grows strong again.”\n\nTwinkle thought about her day.\n- She had blinked hello to a bird.\n- She had guided a traveler.\n- She had watched the waves sparkle.\n\nTwinkle felt proud.\n\nShe closed her eyes and listened to the stillness. In the distance, the wind hummed a tiny lullaby. The cloud rocked slowly, like a cradle.\n\nTwinkle counted quietly.\nOne… two… three…\n\nHer light became softer and softer, not gone—just gentle.\n\n“Good night,” said the moon.\n“Good night,” said the cloud.\n“Good night,” whispered the stars.\n\nAnd Twinkle drifted into a peaceful sleep, dreaming of soft clouds, friendly moonlight, and a brand‑new morning."
          },
          {
            title: "The Cloud Pillow (5 minutes)",
            content: "A fluffy cloud floated down from the sky and stopped outside your window.\n\nThe cloud spoke in a very quiet voice. “Hello. I’m Cloud Pillow. Would you like to rest?”\n\nYou nodded.\n\nCloud Pillow opened like a soft seat, then became even softer—like the comfiest pillow ever. You climbed on carefully. The cloud felt cool and gentle.\n\nCloud Pillow said, “You don’t have to do anything right now. Just breathe.”\n\nSo you breathed in… and out…\n\nThe cloud began to drift slowly, very slowly, like a leaf on a calm pond. There was no hurry.\n\nCloud Pillow showed you small, peaceful things.\n- A tiny star blinking slowly.\n- A quiet street with no cars.\n- A sleepy cat curled into a circle.\n\n“Look,” whispered Cloud Pillow, “the world is getting ready for sleep.”\n\nYou noticed how your shoulders felt. You let them drop a little.\n\nThe cloud hummed a tune. Not too loud. Not too fast. Just soft.\n\nCloud Pillow said, “If thoughts come, it’s okay. Let them float by, like more little clouds.”\n\nA thought floated by: school.\nThen it drifted away.\n\nAnother thought floated by: toys.\nThen it drifted away.\n\nThe cloud stayed steady.\n\n“Now,” said Cloud Pillow, “let’s count a few calm breaths.”\n\nOne calm breath…\nTwo calm breaths…\nThree calm breaths…\n\nYour eyes felt heavy.\n\nCloud Pillow whispered, “Sleep well. I will keep you safe until morning.”\n\nAnd with one last gentle hum, you drifted into a warm, peaceful sleep."
          },
          {
            title: "The Quiet Forest (5 minutes)",
            content: "In a quiet forest, all the animals were getting ready for bed.\n\nThe owl blinked slowly. “Hoo… hoo…” he said, very softly.\n\nA deer found a cozy spot under a tree. She folded her legs and rested her head.\n\nA bunny hopped into its burrow and snuggled into the soft dirt. The burrow was dark and safe.\n\nThe trees swayed gently. Their leaves made a tiny sound—like a whisper.\n\nShhh… shhh…\n\nA little fox walked carefully to his den. He turned around twice, just the way he liked, then curled up.\n\nEverything felt calm.\n\nIn the middle of the forest, a warm lantern glowed. Not bright. Just gentle. It was the forest’s night light.\n\nA friendly raccoon said, “Let’s do our sleepy routine.”\n\nSo the animals did.\n- They took a slow breath in.\n- They took a slow breath out.\n- They relaxed their paws.\n- They closed their eyes.\n\nThe owl whispered, “The forest is safe.”\n\nA river nearby made a soft sound: hushhh… hushhh…\n\nThe trees kept swaying. The lantern kept glowing.\n\nThe raccoon said, “If you hear a sound, it’s okay. It’s just the forest saying good night.”\n\nThe animals felt sleepy.\n\nThe forest wrapped them in quiet.\n\nAnd soon, the whole forest was dreaming—peaceful dreams, gentle dreams, resting dreams—until morning light returned."
          },
          {
            title: "The Cozy Train Ride (5 minutes)",
            content: "Tonight, you are taking a ride on the Cozy Train.\n\nThe Cozy Train is special. It is slow. It is smooth. It is quiet.\n\nYou step inside. The seat is soft. A warm blanket is waiting.\n\nThe conductor smiles. “Welcome,” she whispers. “This train only goes to Sleepy Town.”\n\nThe train begins to move.\nClick‑clack… click‑clack…\nNot loud. Just gentle.\n\nOutside the window, you see peaceful things.\n- A quiet field.\n- A small house with a dim light.\n- A moon that looks like a friendly smile.\n\nThe conductor says, “On this train, we relax our body.”\n\nYou relax your forehead.\nYou relax your cheeks.\nYou relax your shoulders.\nYou relax your hands.\n\nThe train goes slowly.\n\nAt the first stop, the sign says: “Breathing Station.”\n\nYou breathe in…\nYou breathe out…\n\nAt the next stop, the sign says: “Quiet Station.”\n\nYou listen.\nNo rushing.\nNo alarms.\nJust calm.\n\nThe conductor whispers, “If your mind is busy, you can let the thoughts sit on the train seat and ride along. You don’t have to hold them.”\n\nThe train continues.\n\nSoon you see the lights of Sleepy Town—tiny warm lights, like little stars.\n\nThe train slows down.\n\n“Almost there,” says the conductor.\n\nYour eyes feel heavy.\n\nThe train arrives.\n\nThe conductor places the blanket gently around you and whispers, “Good night. You did a great job today.”\n\nAnd you drift into a peaceful sleep as the Cozy Train rests quietly in Sleepy Town."
          },
          {
            title: "The Gentle Sea (5 minutes)",
            content: "Close your eyes and imagine the gentle sea.\n\nThe water is calm.\nThe sky is dark and friendly.\nThe moon makes a soft path of light on the waves.\n\nA small boat rocks slowly.\nNot fast.\nNot bouncy.\nJust slow.\n\nYou are safe in the boat.\n\nThe sea makes a quiet sound:\nwhoosh… whoosh…\n\nA warm breeze touches your face.\nIt feels like a soft feather.\n\nYou take a deep breath in…\nAnd a slow breath out…\n\nThe boat rocks.\nThe waves whisper.\n\nYou notice how your body feels.\nYour arms feel heavy.\nYour legs feel heavy.\nYour eyelids feel heavy.\n\nA friendly dolphin swims by and jumps once—very gently—then disappears.\n\nThe sea stays calm.\n\nThe boat rocks again.\nwhoosh… whoosh…\n\nIf you have any worries, you can place them on a leaf and let the leaf float away.\nThere it goes… drifting… drifting…\n\nNow there is only the gentle sea.\n\nThe moon smiles.\nThe waves whisper.\nThe boat rocks.\n\nAnd slowly, softly, you fall asleep with peaceful dreams."
          }
        ]
      },
      log: {
        summary: {
          nights: "Nights Logged",
          avg: "Avg Quality /5"
        },
        form: {
          bedtime: "Bedtime",
          wake: "Wake Time",
          quality: "Sleep Quality",
          notes: "Notes (optional)...",
          btn_save: "Save",
          btn_cancel: "Cancel",
          btn_add: "Log Tonight's Sleep"
        }
      },
      routine: {
        title: "Ideal Bedtime Routine",
        subtitle: "A calming sequence to help your child wind down.",
        steps: [
          { time: "30 min before", activity: "Turn off screens & dim lights" },
          { time: "20 min before", activity: "Warm bath or wash face" },
          { time: "15 min before", activity: "Put on pajamas" },
          { time: "10 min before", activity: "Read a bedtime story" },
          { time: "5 min before", activity: "Play calming sounds" },
          { time: "Bedtime", activity: "Lights out, goodnight!" }
        ]
      }
    },
    sibling: {
      title: "Sibling Guide",
      subtitle: "Helping brothers & sisters understand, connect, and grow together.",
      footer: "💙 You're an amazing sibling. Your love and patience make a bigger difference than you'll ever know.",
      sections: [
        {
          id: "understanding",
          title: "Understanding Your Sibling",
          subtitle: "Learn why your brother or sister is different — and special",
          content: [
            {
              heading: "What Is Autism?",
              points: [
                "Your brother or sister's brain works a little differently — and that's okay!",
                "They might not like loud sounds, bright lights, or being touched suddenly.",
                "They're not being 'naughty' — sometimes things just feel too much for them.",
                "Autism means they see and feel the world in their own unique way."
              ]
            },
            {
              heading: "Why Do They Act Differently?",
              points: [
                "They might repeat words or movements because it helps them feel calm.",
                "They may not look at you when talking — it doesn't mean they don't care.",
                "Changes in routine can feel really scary for them.",
                "Sometimes they need time alone, and that's perfectly fine."
              ]
            }
          ]
        },
        {
          id: "feelings",
          title: "Managing Your Feelings",
          subtitle: "It's okay to feel all kinds of emotions",
          content: [
            {
              heading: "Feelings You Might Have",
              points: [
                "Feeling jealous when your sibling gets extra attention is completely normal.",
                "It's okay to feel embarrassed, confused, or even angry sometimes.",
                "You might feel protective of your sibling — that shows how much you care.",
                "Feeling left out doesn't mean your parents love you less."
              ]
            },
            {
              heading: "What You Can Do",
              points: [
                "Talk to your parents or a trusted adult about how you're feeling.",
                "Keep a feelings journal — write or draw what's on your mind.",
                "Remember: your feelings matter just as much as everyone else's.",
                "It's okay to take a break and do something just for you."
              ]
            }
          ]
        },
        {
          id: "communication",
          title: "How to Communicate",
          subtitle: "Simple ways to connect and be understood",
          content: [
            {
              heading: "Talking to Your Sibling",
              points: [
                "Use short, clear sentences — it helps them understand you better.",
                "Be patient and give them extra time to respond.",
                "Try using pictures or gestures if words aren't working.",
                "Say their name first to get their attention before speaking."
              ]
            },
            {
              heading: "Understanding Their Communication",
              points: [
                "They might communicate through actions, sounds, or behaviors instead of words.",
                "If they're upset, stay calm — your calmness can help them feel safer.",
                "Celebrate when they try to communicate, even in small ways.",
                "Don't take it personally if they walk away — they might just need space."
              ]
            }
          ]
        },
        {
          id: "bonding",
          title: "Fun Bonding Activities",
          subtitle: "Creative ways to play and connect together",
          content: [
            {
              heading: "Activities to Try",
              points: [
                "Find something they love (trains, dinosaurs, music) and join in!",
                "Try sensory play: playdough, sand, water beads, or finger painting.",
                "Watch their favorite show together — even if it's on repeat!",
                "Go for walks in nature — many autistic children love the outdoors."
              ]
            },
            {
              heading: "Games That Work Well",
              points: [
                "Simple turn-taking games like rolling a ball back and forth.",
                "Building with blocks or LEGO — create something together.",
                "Music time: sing songs, play instruments, or dance together.",
                "Puzzle time: work on a jigsaw puzzle side by side."
              ]
            },
            {
              heading: "Tips for Playtime",
              points: [
                "Follow their lead — let them choose the activity sometimes.",
                "Keep playtime short if they get overwhelmed; you can always try again later.",
                "Celebrate small moments of connection — a smile, a laugh, a shared look.",
                "Don't force interaction; just being nearby can be bonding too."
              ]
            }
          ]
        },
        {
          id: "social",
          title: "At School & With Friends",
          subtitle: "Handling questions and standing up for your sibling",
          content: [
            {
              heading: "When Friends Ask Questions",
              points: [
                "You can say: 'My sibling has autism — their brain works differently.'",
                "You don't have to share anything you're not comfortable with.",
                "Real friends will understand and be supportive.",
                "It's okay to educate others, but it's not your job to explain everything."
              ]
            },
            {
              heading: "Standing Up Against Bullying",
              points: [
                "If someone makes fun of your sibling, tell a trusted adult right away.",
                "You can calmly say: 'That's not funny. My sibling deserves respect.'",
                "Being a kind advocate is one of the bravest things you can do.",
                "You're not alone — other siblings go through this too."
              ]
            }
          ]
        },
        {
          id: "being-you",
          title: "Being Your Own Person",
          subtitle: "You matter too — don't forget that",
          content: [
            {
              heading: "Your Own Identity",
              points: [
                "You are more than just 'the sibling' — you have your own dreams and talents.",
                "Make time for your own hobbies, friends, and interests.",
                "It's okay to want attention and recognition for your own achievements.",
                "Your needs are just as important — speak up about what you need."
              ]
            },
            {
              heading: "Self-Care for Siblings",
              points: [
                "Spend time with friends who make you feel good.",
                "Join a sibling support group — talking to others who understand helps a lot.",
                "Do something fun just for yourself every day, even if it's small.",
                "Ask your parents for one-on-one time — you deserve it!"
              ]
            },
            {
              heading: "Remember This",
              points: [
                "You're doing an amazing job just by trying to understand.",
                "Your love and patience make a bigger difference than you know.",
                "It's okay to not have all the answers — nobody does.",
                "Your sibling is lucky to have you. 💙"
              ]
            }
          ]
        }
      ]
    },
    guidance: {
      title: "Parents Guidance",
      subtitle: "A supportive guide to help you understand and care for your child.",
      footer: "💙 Remember: You're doing an amazing job. Every step you take to understand your child makes a difference.",
      categories: [
        {
          id: "understanding",
          title: "Understanding Autism",
          subtitle: "Learn what autism is and how it affects your child",
          content: [
            {
              heading: "What is Autism?",
              points: [
                "Autism Spectrum Disorder (ASD) is a developmental condition that affects how a person communicates, interacts, and experiences the world.",
                "Every autistic child is unique — autism looks different in every individual.",
                "Autism is not caused by parenting style or lifestyle choices."
              ]
            },
            {
              heading: "Common Early Signs",
              points: [
                "Limited eye contact or response to their name by 12 months.",
                "Delayed speech or language skills compared to peers.",
                "Repetitive movements like hand-flapping or rocking.",
                "Strong preference for routines and difficulty with changes.",
                "Unusual reactions to sounds, textures, or lights."
              ]
            },
            {
              heading: "Important to Remember",
              points: [
                "Early identification leads to better support outcomes.",
                "Autism is a spectrum — your child has their own strengths and challenges.",
                "With the right support, autistic children can thrive and lead fulfilling lives."
              ]
            }
          ]
        },
        {
          id: "daily-care",
          title: "Daily Care Guide",
          subtitle: "Routines, meals, sleep, and hygiene tips",
          content: [
            {
              heading: "Building Routines",
              points: [
                "Create a visual schedule using pictures or icons for daily activities.",
                "Keep meal times, bath time, and bedtime consistent each day.",
                "Give advance warnings before transitions (e.g., '5 minutes until bath time').",
                "Use timers to help your child understand time limits."
              ]
            },
            {
              heading: "Eating Habits",
              points: [
                "Many autistic children have food sensitivities — introduce new foods gradually.",
                "Offer a variety of textures and colors without forcing them to eat.",
                "Create a calm, distraction-free mealtime environment."
              ]
            },
            {
              heading: "Sleep Support",
              points: [
                "Establish a calming bedtime routine (dim lights, soft music, reading).",
                "Keep the bedroom cool, dark, and quiet.",
                "Limit screen time at least one hour before bed.",
                "Weighted blankets may help some children feel secure."
              ]
            },
            {
              heading: "Hygiene Tips",
              points: [
                "Use visual step-by-step guides for brushing teeth and handwashing.",
                "Let your child choose their own toothbrush or soap to increase comfort.",
                "Be patient with sensory sensitivities around water or certain textures."
              ]
            }
          ]
        },
        {
          id: "communication",
          title: "Communication Tips",
          subtitle: "Effective ways to connect with your child",
          content: [
            {
              heading: "General Communication",
              points: [
                "Use clear, short sentences when giving instructions.",
                "Give your child extra time to process what you've said before repeating.",
                "Get down to their eye level when speaking.",
                "Use their name first to get their attention before speaking."
              ]
            },
            {
              heading: "Visual Supports",
              points: [
                "Use picture cards, visual schedules, or social stories.",
                "Point to objects while naming them to reinforce understanding.",
                "Consider using communication apps if your child is non-verbal."
              ]
            },
            {
              heading: "Encouraging Expression",
              points: [
                "Celebrate all forms of communication — gestures, sounds, or words.",
                "Follow your child's lead in play and conversation topics.",
                "Avoid correcting their speech too often; focus on understanding their intent.",
                "Model the words or sentences you'd like them to use."
              ]
            }
          ]
        },
        {
          id: "behavior",
          title: "Behavior Management",
          subtitle: "Handle challenging moments with patience",
          content: [
            {
              heading: "Understanding Behavior",
              points: [
                "All behavior is communication — try to understand what your child is telling you.",
                "Common triggers include sensory overload, changes in routine, and frustration.",
                "Keep a behavior diary to identify patterns and triggers."
              ]
            },
            {
              heading: "During a Meltdown",
              points: [
                "Stay calm — your child needs you to be their anchor.",
                "Reduce sensory input: dim lights, lower noise, remove crowds.",
                "Do not try to reason or talk during the meltdown; wait until they're calm.",
                "Offer a safe space or comfort item (blanket, stuffed toy)."
              ]
            },
            {
              heading: "Positive Strategies",
              points: [
                "Use positive reinforcement: praise specific behaviors you want to see more of.",
                "Offer choices to give your child a sense of control.",
                "Use 'first-then' boards (e.g., 'First homework, then play').",
                "Be consistent with boundaries while remaining gentle."
              ]
            }
          ]
        },
        {
          id: "learning",
          title: "Learning Support",
          subtitle: "Help your child learn, focus, and grow",
          content: [
            {
              heading: "Learning Environment",
              points: [
                "Create a quiet, organized study area with minimal distractions.",
                "Use visual aids, color coding, and hands-on activities.",
                "Break tasks into small, manageable steps.",
                "Allow movement breaks during learning sessions."
              ]
            },
            {
              heading: "Building Social Skills",
              points: [
                "Practice social scenarios through role-play and social stories.",
                "Arrange small playdates with understanding peers.",
                "Teach turn-taking through simple board games.",
                "Celebrate small social wins — a wave, a shared toy, a greeting."
              ]
            },
            {
              heading: "School Collaboration",
              points: [
                "Communicate regularly with your child's teachers about their needs.",
                "Request an Individualized Education Plan (IEP) if available.",
                "Share strategies that work at home so they can be used at school."
              ]
            }
          ]
        },
        {
          id: "therapy",
          title: "Therapy & Professional Help",
          subtitle: "When and how to seek professional support",
          content: [
            {
              heading: "Types of Therapy",
              points: [
                "Speech Therapy — helps with communication, language, and social interaction skills.",
                "Occupational Therapy (OT) — supports sensory processing, fine motor skills, and daily living skills.",
                "Applied Behavior Analysis (ABA) — teaches new skills and reduces challenging behaviors through positive reinforcement.",
                "Play Therapy — uses play to help children express emotions and develop social skills."
              ]
            },
            {
              heading: "When to Seek Help",
              points: [
                "If your child is not meeting developmental milestones.",
                "If behaviors are becoming increasingly difficult to manage.",
                "If your child is struggling significantly at school or socially.",
                "Trust your instincts — you know your child best."
              ]
            },
            {
              heading: "Choosing a Specialist",
              points: [
                "Look for professionals with experience in autism spectrum disorders.",
                "Ask for recommendations from your pediatrician or other parents.",
                "Ensure the therapist uses evidence-based approaches."
              ]
            }
          ]
        },
        {
          id: "parent-support",
          title: "Parent Emotional Support",
          subtitle: "Take care of yourself so you can care for your child",
          content: [
            {
              heading: "Managing Your Emotions",
              points: [
                "It's okay to feel overwhelmed, frustrated, or sad — these are normal feelings.",
                "You are not alone. Connect with other parents who understand your journey.",
                "Celebrate your wins, no matter how small they may seem."
              ]
            },
            {
              heading: "Self-Care Strategies",
              points: [
                "Schedule regular time for yourself, even if it's just 15 minutes a day.",
                "Maintain your own friendships and social connections.",
                "Practice deep breathing or mindfulness when feeling stressed.",
                "Don't hesitate to ask for help from family, friends, or support groups."
              ]
            },
            {
              heading: "Building a Support Network",
              points: [
                "Join local or online autism parent support groups.",
                "Connect with other families through community events.",
                "Consider family counseling if the whole family is affected.",
                "Remember: seeking help is a sign of strength, not weakness."
              ]
            }
          ]
        },
        {
          id: "emergency",
          title: "Emergency Guidance",
          subtitle: "What to do during severe behavioral episodes",
          content: [
            {
              heading: "Recognizing a Crisis",
              points: [
                "Self-injurious behavior (head-banging, biting, scratching).",
                "Extreme aggression toward others or property destruction.",
                "Complete shutdown where the child becomes unresponsive.",
                "Running away or bolting into dangerous situations."
              ]
            },
            {
              heading: "Immediate Steps",
              points: [
                "Ensure safety first — remove dangerous objects from the area.",
                "Stay calm and speak in a low, gentle voice.",
                "Do not physically restrain unless there is immediate danger of harm.",
                "Guide the child to a safe, quiet space if possible.",
                "Call emergency services if you or your child are at risk of serious harm."
              ]
            },
            {
              heading: "After the Episode",
              points: [
                "Give your child time to recover — don't discuss the episode immediately.",
                "Document what happened, potential triggers, and duration.",
                "Discuss the incident with your child's therapist or doctor.",
                "Create a safety plan with your care team for future episodes."
              ]
            }
          ]
        }
      ]
    },
    schedule: {
      title: "Visual Schedule",
      subtitle: "{name} • Now / Next / Done",
      card_title: "Simple & calm",
      card_desc: "Tap an item when it is done. Keep steps short and predictable.",
      add_step: "Add a step",
      placeholder_title: "Title",
      btn_add: "Add Step",
      btn_reset: "Reset to Default",
      status_done: "Done",
      status_pending: "Tap when completed",
      defaults: {
        brush: "Brush teeth",
        pjs: "Wear pajamas",
        story: "Story time",
        sleep: "Lights out"
      }
    },
    calm_toolkit: {
      title: "Calm Toolkit",
      subtitle: "{name} • quick support cards",
      first_then: {
        title: "First–Then",
        desc: "A simple way to reduce anxiety and improve cooperation.",
        show_child: "Show the child",
        label_first: "FIRST",
        label_then: "THEN",
        default_first: "🧸 Put toys away",
        default_then: "⭐ Play a game"
      },
      choice_board: {
        title: "Choice Board",
        desc: "Offer 2–4 simple choices to reduce meltdowns.",
        btn_add: "Add",
        btn_shuffle: "Shuffle",
        placeholder: "Choice label",
        defaults: {
          water: "Water",
          hug: "Hug",
          break: "Quiet break",
          toy: "Toy"
        }
      },
      emotions: {
        title: "Emotion Check",
        desc: "Point to how you feel.",
        labels: {
          happy: "Happy",
          okay: "Okay",
          worried: "Worried",
          angry: "Angry",
          sad: "Sad",
          tired: "Tired"
        }
      }
    },
    common: {
      back: "Back",
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      continue: "Continue",
      done: "Done",
      unlocked: "Unlocked",
      stars: "Stars"
    },

    doctor_connect: {
      title: "Doctor Connect",
      subtitle: "Professional help for your child",
      experts: "Available Specialists",
      specialties: {
        aba: "ABA Therapist",
        speech: "Speech Therapist",
        dev: "Dev. Pediatrician",
        occupational: "Occupational Therapist"
      },
      booking: {
        title: "Book Appointment",
        select_time: "Select a time slot",
        confirm: "Confirm Booking",
        success: "Appointment booked successfully!",
        view_consultation: "Go to Consultation"
      },


      sharing: {
        title: "Data Sharing",
        desc: "Share child's progress with your doctor",
        sync_enabled: "Data sync enabled",
        sync_disabled: "Data sync disabled",
        shared_items: {
          screening: "Screening Results",
          progress: "Developmental Charts",
          tasks: "Task Completion"
        }
      },
      verified: "Verified Expert",
      satisfaction: "{val}% Patients Happy",
      clinic_visit: "Clinic Visit",
      book_online: "Video Consultation",
      experience: "{val}+ Years Experience",
      hospitals: {
        aga_khan: "Aga Khan University Hospital",
        shifa: "Shifa International",
        holy_family: "Holy Family Hospital",
        indus: "Indus Hospital"
      },
      view_profile: "View Profile",
      bio: "Biography",
      reviews: "Reviews",
      education: "Education",
      available_slots: "Available Slots",
      book_now: "Book Now",
      tabs: {
        info: "Info",
        reviews: "Reviews",
        schedule: "Schedule"
      },
      consultation: {
        title: "Online Consultation",
        joining: "Joining session...",
        video_call: "Video Call",
        chat: "Chat",
        end_call: "End Consultation",
        live_stats: "Live Stats",
        sharing_dashboard: "Sharing Dashboard",
        doctor_notes: "Doctor's Notes",
        typing: "Doctor is typing...",
        lobby: {
          title: "Ready to join?",
          subtitle: "Video consultation with {name}",
          mic_active: "Mic Active",
          mic_muted: "Mic Muted",
          cam_preview: "Camera Preview Active",
          cam_off: "Camera is turned off",
          btn_join: "Join Consultation",
          secure_session: "Secure, end-to-end encrypted session"
        },
        meeting: {
          chat: "Meeting Chat",
          diagnostics: "Patient Diagnostics",
          id: "Meeting ID",
          leave: "Leave"
        }
      }

    }

  },


  ur: {
    settings: {
      title: "ترتیبات",
      subtitle: "ایپ کے تجربے کو کنٹرول کریں",
      language: {
        title: "زبان",
        en: "انگریزی",
        ur: "اردو"
      },
      theme: {
        title: "تھیم",
        system: "سسٹم",
        light: "لائٹ",
        dark: "ڈارک"
      },
      sounds: {
        title: "آوازیں",
        on: "آوازیں آن",
        off: "آوازیں آف"
      },
      haptics: {
        title: "ہیپٹکس",
        on: "آن",
        off: "آف"
      },
      save: "محفوظ کریں",
      saved: "ترتیبات محفوظ ہو گئیں"
    },
    nav: {
      home: "ہوم",
      games: "گیمز",
      calm: "سکون",
      tasks: "ٹاسک",
      guide: "گائیڈ"
    },
    home: {
      title: "اے ایس ڈی ابتدائی جانچ",
      description: "بچوں میں آٹزم اسپیکٹرم ڈس آرڈر کی جلد تشخیص کے لیے اے آئی سے لیس اسکریننگ ٹول۔ چہرے کے تجزیے کو رویے کی تشخیص کے ساتھ جوڑتا ہے۔",
      start_screening: "اسکریننگ شروع کریں",
      tools_title: "ٹولز اور سپورٹ",
      steps: {
        capture: {
          title: "تصویر اتاریں",
          desc: "بچے کے چہرے کی واضح تصویر لیں یا اپ لوڈ کریں"
        },
        questionnaire: {
          title: "سوالات کے جواب دیں",
          desc: "مختصر رویے کا سوالنامہ مکمل کریں"
        },
        results: {
          title: "نتائج حاصل کریں",
          desc: "فوری اے آئی رپورٹ حاصل کریں"
        }
      },
      features: {
        profiles: "پروفائلز",
        profiles_desc: "ہر بچے کے لیے الگ پیش رفت",
        games: "تھراپی گیمز",
        games_desc: "مہارت پیدا کرنے والی سرگرمیاں",
        calm: "پرسکون موڈ",
        calm_desc: "ہنگامی صورتحال میں مدد",
        toolkit: "پرسکون ٹول کٹ",
        toolkit_desc: "پہلے-پھر، پسند کا بورڈ، جذبات",
        tasks: "روزانہ کے ٹاسک",
        tasks_desc: "چھوٹے روزانہ کے کام",
        progress: "پیش رفت",
        progress_desc: "وقت کے ساتھ بہتری کو ٹریک کریں",
        sensory: "حسی سکینر",
        sensory_desc: "حسی حساسیت دریافت کریں",
        routine: "روٹین بلڈر",
        routine_desc: "بصری روزانہ کے نظام الاوقات",
        visual: "بصری شیڈول",
        visual_desc: "ابھی / اگلا / مکمل کارڈ",
        wellness: "والدین کی فلاح بہبود",
        wellness_desc: "خود کی دیکھ بھال اور تھکن کی جانچ",
        sleep: "نیند میں مددگار",
        sleep_desc: "آپ کے بچے کی بہتر نیند",
        reminders: "یاد دہانی",
        reminders_desc: "سونے اور کھیلنے کی یاد دہانی",
        rewards: "انعامات",
        rewards_desc: "ستارے اور بیجز",
        backup: "بیک اپ",
        backup_desc: "ڈیٹا ایکسپورٹ / امپورٹ کریں",
        sibling: "بہن بھائیوں کی گائیڈ",
        sibling_desc: "بھائیوں اور بہنوں کے لیے تجاویز",
        doctor_connect: "ڈاکٹر کنیکٹ",
        doctor_connect_desc: "ماہرین سے مشورہ کریں"
      },

      disclaimer: "دستبرداری: یہ ایپ ایک تحقیقی ٹول ہے اور تصدیق شدہ تشخیصی آلہ نہیں ہے۔ نتائج کو پیشہ ورانہ طبی تشخیص کی جگہ نہیں لینا چاہیے۔"
    },
    questionnaire: {
      progress: "سوال {current} از {total}",
      error_no_photo: "براہ کرم پہلے تصویر لیں۔",
      go_to_capture: "تصویر اتاریں",
      next_question: "اگلا سوال",
      analyze_results: "تجزیہ مکمل کریں"
    },
    capture: {
      title: "تصویر اتاریں",
      subtitle: "بچے کے چہرے کی واضح اور روشن تصویر اپ لوڈ کریں جس کا رخ کیمرے کی طرف ہو۔",
      action_title: "تصویر لیں یا اپ لوڈ کریں",
      action_desc: "کیمرہ کھولنے یا گیلری سے منتخب کرنے کے لیے تھپتھپائیں",
      choose_files: "فائلوں سے منتخب کریں",
      success: "تصویر کامیابی کے ساتھ اپ لوڈ ہو گئی",
      error_invalid: "براہ کرم ایک درست تصویری فائل منتخب کریں۔",
      guidelines: {
        title: "فوٹو گائیڈ لائنز",
        tip1: "یقینی بنائیں کہ بچے کا چہرہ واضح طور پر نظر آ رہا ہے",
        tip2: "اچھی اور ہموار روشنی استعمال کریں (سائے سے بچیں)",
        tip3: "بچے کا رخ براہ راست کیمرے کی طرف ہونا چاہیے",
        tip4: "اگر ممکن ہو تو عینک یا چہرے کے ڈھانپنے والی چیزیں ہٹا دیں"
      },
      continue: "سوالنامے پر جائیں"
    },
    analyzing: {
      title: "آن ڈیوائس اے آئی تجزیہ",
      stage1: "اے آئی ماڈل لوڈ ہو رہا ہے...",
      stage2: "چہرے کے خدوخال نکالے جا رہے ہیں...",
      stage3: "رویے کے سوالنامے کا اسکور نکالا جا رہا ہے...",
      stage4: "تجزیے کے نتائج کا حساب لگایا جا رہا ہے...",
      privacy_msg: "تمام پروسیسنگ آپ کے آلے پر مقامی طور پر ہوتی ہے"
    },
    results: {
      title: "اسکریننگ کے نتائج",
      no_results: "کوئی نتائج دستیاب نہیں ہیں۔",
      start_screening: "اسکریننگ شروع کریں",
      facial_analysis: "چہرے کا تجزیہ",
      behavioral: "رویے کا جائزہ",
      next_steps: "تجویز کردہ اقدامات",
      share: "شیئر کریں",
      new_screening: "نئی اسکریننگ",
      disclaimer: "یہ ایک تحقیقی اسکریننگ ٹول ہے، طبی تشخیص نہیں۔ باضابطہ تشخیص کے لیے ہمیشہ مستند طبی ماہرین سے مشورہ کریں۔",
      severity: {
        Normal: {
          label: "نارمل",
          desc: "اے ایس ڈی کے کوئی نمایاں اشارے نہیں ملے۔",
          guidance: "نشوونما کے سنگ میل کی نگرانی جاری رکھیں۔ باقاعدگی سے طبی معائنہ کی سفارش کی جاتی ہے۔"
        },
        Mild: {
          label: "ہلکا",
          desc: "کچھ ہلکے اشارے ملے ہیں جن پر مزید مشاہدے کی ضرورت ہو سکتی ہے۔",
          guidance: "تفصیلی معائنے کے لیے ماہرِ اطفال سے رجوع کرنے پر غور کریں۔"
        },
        Moderate: {
          label: "درمیانہ",
          desc: "درمیانے درجے کے اشارے بتاتے ہیں کہ پیشہ ورانہ تشخیص کی ضرورت ہے۔",
          guidance: "ہم مکمل تشخیصی جائزے کے لیے کسی مستند ماہر سے مشورہ کرنے کی سفارش کرتے ہیں۔"
        },
        Severe: {
          label: "شدید",
          desc: "نمایاں اشارے ملے ہیں۔ پیشہ ورانہ مشورے کی سختی سے سفارش کی جاتی ہے۔",
          guidance: "براہ کرم جلد از جلد کسی مستند ماہر سے مکمل تشخیصی جائزہ حاصل کریں۔"
        }
      }
    },
    games: {
      title: "تھراپی گیمز",
      subtitle: "کھیل کے ذریعے مہارتیں بہتر بنائیں",
      round: "راؤنڈ {current} از {total}",
      score: "اسکور: {val}",
      level: "لیول {val}",
      best: "بہترین: {val}",
      game_over: "گیم ختم",
      try_again: "دوبارہ کوشش کریں",
      back: "پیچھے",
      correct: "✅ درست!",
      wrong: "❌ غلط!",
      try_again_feedback: "❌ دوبارہ کوشش کریں!",
      found_it: "✅ مل گیا!",
      times_up: "⏳ وقت ختم!",
      too_slow: "⏳ سست!",
      well_done: "🎉 بہت خوب!",
      complete: "گیم مکمل",
      eye_contact: {
        title: "آنکھوں کے رابطے کی مشق",
        desc: "آنکھوں کے پیچھے چلیں اور جب وہ آپ کی طرف دیکھیں تو تھپتھپائیں",
        question: "کیا چہرہ آپ کی طرف دیکھ رہا ہے؟",
        yes: "جی ہاں 👀",
        no: "نہیں 👉"
      },
      emotion_match: {
        title: "جذبات کا ملاپ",
        desc: "جذبات کو درست چہرے کے ساتھ ملائیں",
        question: "یہ کون سا جذبہ ہے؟",
        emotions: {
          happy: "خوش",
          sad: "اداس",
          angry: "غصہ",
          scared: "خوفزدہ",
          surprised: "حیران",
          loving: "محبت بھرا"
        }
      },
      focus_builder: {
        title: "توجہ کا مرکز",
        desc: "وقت ختم ہونے سے پہلے ملتی جلتی چیز تلاش کریں",
        question: "اسے تلاش کریں:"
      },
      color_sorting: {
        title: "رنگوں کی ترتیب",
        desc: "چیزوں کو ان کے رنگ کے مطابق ترتیب دیں",
        question: "یہ کون سا رنگ ہے؟",
        colors: {
          red: "لال",
          yellow: "پیلا",
          green: "ہرا",
          blue: "نیلا"
        }
      },
      memory_cards: {
        title: "میموری کارڈز",
        desc: "ملتے جلتے جوڑے تلاش کرنے کے لیے کارڈز پلٹائیں",
        question: "تمام ملتے جلتے جوڑے تلاش کریں!",
        moves: "چالیں: {val}",
        matches: "جوڑے: {current}/{total}",
        complete_label: "{val} چالوں میں مکمل کیا!"
      },
      counting: {
        title: "گننے کا مزہ",
        desc: "چیزوں کو گنیں اور صحیح نمبر منتخب کریں",
        question: "آپ کو کتنی چیزیں نظر آ رہی ہیں؟"
      },
      simon_says: {
        title: "سائمن کہتا ہے",
        desc: "رنگوں کی ترتیب کی درست پیروی کریں",
        watch: "دیکھیں...",
        your_turn: "آپ کی باری!",
        stage: "اسٹیج {val}",
        complete_label: "آپ اسٹیج {val} تک پہنچ گئے!"
      },
      odd_one_out: {
        title: "سب سے الگ",
        desc: "اس ایموجی کو تھپتھپائیں جو مماثلت نہیں رکھتا",
        question: "اس پر تھپتھپائیں جو مختلف ہے۔",
        too_slow: "⏳ سست رفتار!"
      },
      quick_tap: {
        title: "فوری ٹیپ",
        desc: "ٹیپ آنے پر تیزی سے ردعمل دیں!",
        wait: "ٹیپ کا انتظار کریں…",
        tap_now: "اب ٹیپ کریں! (≤ {val}ms)",
        too_soon: "❌ بہت جلدی!",
        early_warning: "جلدی ٹیپ نہ کرنے کی کوشش کریں۔ تیز رفتار ردعمل زیادہ لیول کھولتا ہے۔"
      },
      platformer: {
        star_hop: {
          title: "اسٹار ہاپ ایڈونچر",
          desc: "رکاوٹوں کے اوپر سے چھلانگ لگائیں اور ستارے جمع کریں"
        },
        coin_run: {
          title: "کوائن رن",
          desc: "ایک ٹیپ والی چھلانگوں کے ساتھ سکے جمع کریں"
        }
      },
      jump: "چھلانگ",
      next_round: "اگلا راؤنڈ",
      nice: "بہت خوب!",
      speed: "رفتار {val}x",
      calm_tip_star_hop: "پرسکون تیار کیا گیا ہے: کوئی اونچی آواز نہیں، سادہ بصری، اور آپ ہمیشہ دوبارہ کوشش کر سکتے ہیں۔",
      one_action_tip_coin_run: "ایک ایکشن گیم: بس چھلانگ لگانے کے لیے ٹیپ کریں۔ ابتدائی لیول پہلے سست اور آسان ہوتے ہیں۔"
    },

    calm: {
      title: "پرسکون موڈ",
      subtitle: "مل کر نرمی سے ریگولیٹ کریں",
      quote: "گہرا سانس لیں، آپ یہ کر سکتے ہیں۔ ❤️",
      tip_footer: "یاد رکھیں: میلٹ ڈاؤنز برا برتاؤ نہیں ہیں۔ آپ کا بچہ گھبراہٹ کا شکار ہے اور اسے آپ کے تعاون کی ضرورت ہے۔ 💙",
      breathing: {
        title: "سانس لینے کی مشق",
        desc: "آپ اور آپ کے بچے کے لیے رہنمائی کے ساتھ سانس لینا",
        inhale: "سانس اندر لیں",
        hold: "روکیں",
        exhale: "سانس باہر نکالیں",
        cycle: "سائیکل {val}",
        instruction: "بچے کے ساتھ آہستہ آہستہ سانس لیں۔ اس سے آپ دونوں کو ایک ساتھ پرسکون ہونے میں مدد ملتی ہے۔"
      },
      steps: {
        title: "پرسکون قدم",
        desc: "مرحلہ وار میلٹ ڈاؤن گائیڈ",
        guide_title: "مرحلہ وار پرسکون گائیڈ",
        guide_subtitle: "میلٹ ڈاؤن کے دوران ان مراحل پر عمل کریں",
        step_label: "مرحلہ {current} از {total}",
        items: [
          { title: "خود پرسکون رہیں", desc: "گہرا سانس لیں۔ آپ کا بچہ آپ کی توانائی محسوس کرتا ہے۔ دھیمی اور آہستہ آواز میں بات کریں۔" },
          { title: "حفاظت کو یقینی بنائیں", desc: "اپنے بچے کو کسی بھی خطرناک چیز سے دور رکھیں۔ ان کے ارد گرد کی جگہ صاف کریں۔" },
          { title: "اشتعال کو کم کریں", desc: "شور بند کریں، اگر ممکن ہو تو روشنیاں کم کریں۔ کم ان پٹ انہیں ریگولیٹ کرنے میں مدد دیتا ہے۔" },
          { title: "سادہ الفاظ استعمال کریں", desc: "کہیں 'میں یہاں ہوں' یا 'آپ محفوظ ہیں۔' سوالات نہ کریں یا ہدایات نہ دیں۔" },
          { title: "آرام دہ چیز پیش کریں", desc: "اگر بچہ قبول کرے تو ان کا پسندیدہ کھلونا، کمبل یا حسی چیز دیں۔" },
          { title: "صبر سے انتظار کریں", desc: "جلدی نہ کریں۔ میلٹ ڈاؤن میں وقت لگتا ہے۔ قریب رہیں لیکن زبردستی رابطہ نہ کریں۔" },
          { title: "نرم جسمانی راحت", desc: "اگر وہ اجازت دیں تو گلے لگائیں۔ کچھ بچے گہرا دباؤ پرسکون محسوس کرتے ہیں۔" },
          { title: "میلٹ ڈاؤن کے بعد", desc: "جب پرسکون ہوں تو پانی اور پرسکون سرگرمی پیش کریں۔ ابھی بحث نہ کریں کہ کیا ہوا تھا۔" }
        ]
      },
      sounds: {
        title: "پرسکون آوازیں",
        desc: "آرام کرنے میں مددگار سکون بخش آوازیں",
        subtitle: "آرام دہ آوازوں کے لیے تھپتھپائیں",
        disabled_msg: "آوازیں بند ہیں۔ ترتیبات سے آوازیں آن کریں۔",
        tip: "بہترین تجربے کے لیے ہیڈ فون استعمال کریں۔ آوازیں ریئل ٹائم میں بنتی ہیں۔",
        items: {
          rain: "ہلکی بارش",
          ocean: "سمندر کی لہریں",
          birds: "پرندوں کی آوازیں",
          lullaby: "لوری",
          white: "وائٹ نوائز",
          heartbeat: "دل کی دھڑکن"
        }
      }
    },
    tasks: {
      title: "روزانہ کے ٹاسک",
      subtitle: "چھوٹے قدم، بڑی بہتری",
      progress: "آج کی پیش رفت",
      all_done: "سب مکمل! 🎉",
      all_done_subtitle: "آج بہت اچھا کام کیا! تسلسل ترقی کی کلید ہے۔",
      streak: "{val} دن",
      items: {
        eye1: "کھیل کے دوران 5 منٹ تک آنکھوں کے رابطے کی مشق کریں",
        eye2: "بچے کا نام پکارتے وقت آنکھوں کا رابطہ بنائیں",
        visual1: "آج کے شیڈول کے لیے بصری کارڈز استعمال کریں",
        visual2: "چیزوں کی طرف اشارہ کریں اور مل کر ان کا نام لیں",
        reward1: "تعریف کے ساتھ ایک مثبت رویے کا انعام دیں",
        reward2: "مشکل لمحے کے دوران پرسکون آواز استعمال کریں",
        routine1: "سونے کے وقت کے ایک ہی معمول پر مرحلہ وار عمل کریں",
        routine2: "منتقلی کے لیے بصری ٹائمر بنائیں",
        sensory1: "حسی سرگرمی آزمائیں (کھیل آٹا، ریت)",
        sensory2: "بچے کے گھبرا جانے پر اسے خاموش وقفہ دیں",
        play1: "بچے کی قیادت میں کھیل میں 10 منٹ گزاریں",
        play2: "ایک سادہ کھیل میں باری لینے کی مشق کریں",
        speech1: "مل کر ایک چھوٹی تصویری کتاب پڑھیں",
        speech2: "ایک جانا پہچانا گانا گائیں اور بچے کے مکمل کرنے کے لیے رکیں",
        motor1: "مل کر ایک سادہ ورزش کریں (چھلانگ لگانا، تالیاں بجانا)",
        social1: "کسی کو سلام کرنے کی مشق کریں (ہاتھ ہلانا، ہائے کہنا)",
        self1: "اپنے لیے 5 منٹ نکالیں — آپ بھی اہم ہیں ❤️",
        self2: "بچے نے آج جو ایک کام اچھا کیا اسے لکھیں"
      },
      categories: {
        social: "سماجی",
        communication: "بات چیت",
        behavior: "رویہ",
        routine: "معمول",
        sensory: "حسی",
        play: "کھیل",
        speech: "گفتگو",
        motor: "حرکی",
        self_care: "اپنی دیکھ بھال"
      }
    },
    routine: {
      title: "معمول کا بلڈر",
      subtitle: "بچے کے لیے بصری نظام الاوقات",
      templates: {
        title: "فوری ٹیمپلیٹس",
        morning: "صبح کا معمول",
        after_school: "اسکول کے بعد",
        bedtime: "سونے کا معمول",
        items_count: "{val} سرگرمیاں"
      },
      add_form: {
        placeholder: "سرگرمی کا نام...",
        btn_add: "شامل کریں",
        btn_update: "اپ ڈیٹ کریں",
        btn_cancel: "منسوخ کریں",
        btn_add_activity: "سرگرمی شامل کریں"
      },
      icons: {
        wake: "صبح",
        eat: "کھانا",
        school: "اسکول",
        bath: "غسل",
        play: "کھیل",
        bed: "سونے کا وقت",
        other: "دیگر"
      },
      progress: "آج {total} میں سے {current} مکمل",
      print_title: "روزانہ کا بصری معمول"
    },
    wellness: {
      title: "والدین کی فلاح بہبود",
      subtitle: "اپنا بھی خیال رکھیں ❤️",
      tabs: {
        home: "ہوم",
        checkin: "چیک ان",
        breathe: "سانس لیں",
        inspire: "حوصلہ افزائی"
      },
      streak: "{val} دن کا تسلسل",
      streak_sub: "آپ اپنے لیے وقت نکال رہے ہیں!",
      burnout_check: "تھکن کی جانچ",
      burnout_sub: "فوری خود تشخیص",
      breathing: "سانس لینا",
      breathing_sub: "رہنمائی کے ساتھ آرام",
      tips_title: "روزانہ کی دیکھ بھال کی یاد دہانی",
      tips: [
        "آج کافی پانی پییں",
        "باہر 10 منٹ کی واک کریں",
        "کسی دوست یا گھر والے کو کال کریں",
        "کوئی ایسا کام کریں جو آپ کو مسکرانے پر مجبور کرے",
        "30 منٹ پہلے سوئیں"
      ],
      burnout: {
        questions: [
          "میں اپنے بچے کی دیکھ بھال سے جذباتی طور پر تھکا ہوا محسوس کرتا ہوں۔",
          "میں اکثر روزمرہ کی ذمہ داریوں سے مغلوب محسوس کرتا ہوں۔",
          "مجھے ان سرگرمیوں سے لطف اندوز ہونا مشکل لگتا ہے جن سے میں پیار کرتا تھا۔",
          "میں اپنی جدوجہد میں خود کو الگ تھلگ یا تنہا محسوس کرتا ہوں۔",
          "مجھے تناؤ یا پریشانی کی وجہ سے سونے میں دشواری ہوتی ہے۔",
          "میں اپنے بچے کے لیے کافی نہ کرنے پر مجرم محسوس کرتا ہوں۔",
          "مجھے دوسروں سے مدد مانگنے میں مشکل پیش آتی ہے۔",
          "میں زیادہ تر وقت جسمانی طور پر تھکا ہوا محسوس کرتا ہوں۔"
        ],
        results: {
          low: { label: "کم تھکن", advice: "آپ اچھی طرح سے مینج کر رہے ہیں! اپنا خیال رکھنا جاری رکھیں۔" },
          mild: { label: "ہلکی تھکن", advice: "باقاعدگی سے وقفے اور خود کی دیکھ بھال کے لیے وقت نکالنے پر غور کریں۔" },
          moderate: { label: "درمیانی تھکن", advice: "براہ کرم تعاون کے لیے رابطہ کریں۔ آپ مدد اور آرام کے مستحق ہیں۔" },
          severe: { label: "زیادہ تھکن", advice: "آپ کی فلاح و بہبود اہم ہے۔ براہ کرم کسی پیشہ ور سے بات کرنے پر غور کریں۔" }
        },
        btn_retake: "دوبارہ کریں",
        never: "کبھی نہیں",
        rarely: "شاذ و نادر ہی",
        sometimes: "کبھی کبھی",
        often: "اکثر",
        always: "ہمیشہ"
      },
      quotes: [
        { text: "آپ بالکل وہی والدین ہیں جن کی آپ کے بچے کو ضرورت ہے۔", author: "نامعلوم" },
        { text: "ترقی اہم ہے، کمال نہیں کہ سب کچھ پرفیکٹ ہو۔", author: "نامعلوم" },
        { text: "آرام کرنا ٹھیک ہے۔ آپ ایک خالی برتن سے نہیں پلا سکتے۔", author: "نامعلوم" },
        { text: "ہر چھوٹا قدم جو آپ اٹھاتے ہیں وہ ایک فتح ہے۔", author: "نامعلوم" },
        { text: "آپ کی محبت آپ کے بچے کی سب سے بڑی تھراپی ہے۔", author: "نامعلوم" },
        { text: "اپنے ساتھ نرمی برتیں۔ آپ اپنی پوری کوشش کر رہے ہیں۔", author: "نامعلوم" },
        { text: "حقیقت یہ ہے کہ آپ اچھے والدین بننے کے بارے میں فکر مند ہیں اس کا مطلب ہے کہ آپ پہلے سے اچھے ہیں۔", author: "نامعلوم" },
        { text: "آپ اس سے کہیں زیادہ مضبوط ہیں جتنا آپ سوچتے ہیں۔", author: "نامعلوم" }
      ]
    },
    sensory: {
      title: "حسی سکینر",
      subtitle: "اپنے بچے کی حسی ضروریات کو سمجھیں",
      progress: "سوال {current} از {total}",
      profile_complete: "حسی پروفائل مکمل",
      overall_score: "مجموعی اسکور: {val} / 30 — {label}",
      breakdown_title: "حساسیت کی تفصیل",
      btn_retake: "دوبارہ ٹیسٹ کریں",
      levels: {
        low: "کم حساسیت",
        mild: "ہلکی حساسیت",
        moderate: "درمیانی حساسیت",
        severe: "زیادہ حساسیت"
      },
      categories: {
        visual: "بصری",
        auditory: "سماعی",
        tactile: "لمسی",
        taste_smell: "ذائقہ اور بو",
        environment: "ماحول",
        vestibular: "ورزش / توازن"
      },
      advice_titles: {
        triggers: "عام محرکات",
        tips: "گھریلو تجاویز",
        tools: "تجویز کردہ ٹولز"
      },
      questions: [
        { id: "light", question: "آپ کا بچہ تیز روشنی یا سورج کی روشنی پر کیا ردعمل ظاہر کرتا ہے؟", options: ["کوئی ردعمل نہیں", "تھوڑا سا پریشان", "اکثر گریز کرتا ہے", "بہت زیادہ پریشان"] },
        { id: "patterns", question: "کیا آپ کا بچہ الجھے ہوئے بصری نمونوں یا کھلے بکھرے ہوئے کمروں سے پریشان ہوتا ہے؟", options: ["کبھی نہیں", "کبھی کبھی", "اکثر", "ہمیشہ"] },
        { id: "loud", question: "آپ کا بچہ اونچی یا اچانک آوازوں پر کیا ردعمل ظاہر کرتا ہے؟", options: ["کوئی ردعمل نہیں", "تھوڑا سا چونک جاتا ہے", "کانوں کو ڈھانپ لیتا ہے", "روتا یا گھبرا جاتا ہے"] },
        { id: "background", question: "کیا آپ کا بچہ پس منظر کے شور (ٹی وی، ہجوم) سے پریشان ہوتا ہے؟", options: ["کبھی نہیں", "کبھی کبھی", "اکثر", "ہمیشہ"] },
        { id: "touch", question: "کیا آپ کا بچہ مخصوص بناوٹ (لباس کے ٹیگز، کپڑے) سے گریز کرتا ہے؟", options: ["کبھی نہیں", "کبھی کبھار", "کثرت سے", "مسلسل"] },
        { id: "hugs", question: "آپ کا بچہ گلے ملنے یا چھونے پر کیا ردعمل ظاہر کرتا ہے؟", options: ["لطف اندوز ہوتا ہے", "برداشت کر لیتا ہے", "اکثر پیچھے ہٹ جاتا ہے", "سخت مزاحمت کرتا ہے"] },
        { id: "food_texture", question: "کیا آپ کا بچہ کھانے کی بناوٹ کی بنیاد پر اسے کھانے سے انکار کرتا ہے؟", options: ["سب کچھ کھاتا ہے", "تھوڑا چوزی", "انتہائی منتخب", "انتہائی محدود خوراک"] },
        { id: "smells", question: "کیا آپ کا بچہ مخصوص بو کے بارے میں حساس ہے؟", options: ["بالکل نہیں", "ہلکا سا", "نمایاں طور پر", "انتہائی زیادہ"] },
        { id: "temperature", question: "کیا آپ کا بچہ درجہ حرارت کی تبدیلیوں پر سخت ردعمل ظاہر کرتا ہے؟", options: ["کوئی ردعمل نہیں", "ہلکی سی تکلیف", "بہت زیادہ تکلیف دہ", "انتہائی ردعمل"] },
        { id: "movement", question: "آپ کا بچہ جھولنے، گھومنے، یا کار کی سواریوں پر کیا ردعمل ظاہر کرتا ہے؟", options: ["لطف اندوز ہوتا ہے", "نیوٹرل", "جلدی چکر کھا جاتا ہے", "انکار کرتا ہے یا گھبرا جاتا ہے"] }
      ],
      advice: {
        visual: {
          triggers: ["تیز فلوروسینٹ روشنیاں", "الجھے ہوئے بصری نمونے اور بکھرا ہوا سامان", "اسکرین کی چمک", "چمکتی ہوئی روشنیاں"],
          tips: ["گھر میں گرم اور مدھم روشنی کا استعمال کریں", "کمروں کو صاف ستھرا اور بصری طور پر پرسکون رکھیں", "باہر استعمال کے لیے دھوپ کے چشمے فراہم کریں", "ٹمٹماتی اسکرینوں سے بچیں"],
          tools: ["مدھم ہونے والے ایل ای ڈی بلب", "حسی ضروریات کے لیے دھوپ کے چشمے", "بصری بے ترتیبی کو ترتیب دینے والے سامان"]
        },
        auditory: {
          triggers: ["اچانک اونچی آوازیں", "پرہجوم شور والی جگہیں", "پس منظر میں چلنے والا ٹی وی / موسیقی", "اسکول کی گھنٹیاں یا الارم"],
          tips: ["اونچی آواز والے واقعات سے پہلے پیشگی اطلاع دیں", "گھر میں ایک خاموش اور محفوظ جگہ بنائیں", "عوامی مقامات پر شور کم کرنے والے ہیڈ فون استعمال کریں", "نیند کے دوران ’وائٹ نوائز‘ چلائیں"],
          tools: ["شور ختم کرنے والے ہیڈ فون", "وائٹ نوائز مشین", "بچوں کے لیے کان کے محافظ"]
        },
        tactile: {
          triggers: ["کپڑوں کے ٹیگز اور سلائی", "مخصوص کپڑوں کی بناوٹ", "غیر متوقع چھونا", "گندے / چپچپے کھیلنے والے مواد"],
          tips: ["تمام کپڑوں سے ٹیگز ہٹا دیں", "بچے کو آرام دہ کپڑوں کے انتخاب کی اجازت دیں", "چھونے یا گلے لگانے سے پہلے پوچھیں", "مختلف ساختوں کو آہستہ آہستہ متعارف کرائیں"],
          tools: ["بغیر ٹیگ والے کپڑے", "وزنی کمبل", "فجیٹ کھلونے", "بغیر سلائی والی جرابیں"]
        },
        taste_smell: {
          triggers: ["کھانے کی تیز بو", "کھانے کی نئی ساختیں", "ملی جلی ساختوں والے کھانے", "پرفیوم اور صفائی کی مصنوعات"],
          tips: ["کھانوں کو آہستہ آہستہ متعارف کرائیں", "کھانے کی ترجیحات کا احترام کریں — زبردستی نہ کریں", "بو کے بغیر گھریلو مصنوعات استعمال کریں", "چکھنے سے پہلے بچے کو کھانا سونگھنے دیں"],
          tools: ["فوڈ تھراپی کے اوزار", "بو کے بغیر مصنوعات", "بصری فوڈ کارڈز"]
        },
        environment: {
          triggers: ["درجہ حرارت میں اچانک تبدیلیاں", "انتہائی گرم یا سردی", "حبس والا ماحول", "ہجوم والی جگہیں"],
          tips: ["آسانی سے نکالنے والے کپڑے پہنیں", "کمرے کا درجہ حرارت یکساں رکھیں", "ماحول کی تبدیلی سے پہلے بچے کو تیار کریں", "نئی جگہوں پر سکون بخش چیزیں ساتھ رکھیں"],
          tools: ["تہوں والے کپڑوں کے سیٹ", "پورٹیبل پنکھا", "آرام دہ کمبل"]
        },
        vestibular: {
          triggers: ["جھولے اور سلائیڈیں", "کار کی سواریاں", "لفٹ اور برقی سیڑھیاں", "گھومنے والی سرگرمیاں"],
          tips: ["نرم حرکت والی سرگرمیوں سے شروع کریں", "بچے کو اپنی رفتار کنٹرول کرنے دیں", "ضرورت پڑنے پر سفر کی متلی کے علاج کا استعمال کریں", "محفوظ ترتیبات میں توازن کی مشق کریں"],
          tools: ["تھراپی جھولا", "بیس بورڈ", "سفر کی متلی کے بینڈ"]
        }
      }
    },
    sleep: {
      title: "نیند میں مددگار",
      subtitle: "بچے کی بہتر نیند 🌙",
      tabs: {
        sounds: "🎵 آوازیں",
        stories: "📖 کہانیاں",
        log: "📊 لاگ",
        routine: "🌙 معمول"
      },
      sounds: {
        subtitle: "سکون بخش آواز چلانے کے لیے تھپتھپائیں۔ روکنے کے لیے دوبارہ تھپتھپائیں۔",
        btn_stop: "آواز روکیں",
        items: {
          rain: "بارش",
          ocean: "سمندر کی لہریں",
          birds: "جنگل کے پرندے",
          white: "سفید شور",
          lullaby: "نرم لوری",
          heartbeat: "دل کی دھڑکن"
        }
      },
      stories: {
        btn_listen: "سنیں",
        btn_resume: "جاری رکھیں",
        btn_pause: "روکیں",
        btn_stop: "آڈیو بند کریں",
        btn_back: "← کہانیوں پر واپس جائیں",
        time_label: "{val} منٹ",
        items: [
          {
            title: "نیند بھرا ستارہ (5 منٹ)",
            content: "ایک دفعہ کا ذکر ہے، 'ٹونکل' نامی ایک چھوٹے ستارے کو بہت نیند آ رہی تھی۔\n\nٹونکل نے آہستہ سے آنکھیں جھپکائیں اور نیچے کی پرسکون دنیا کو دیکھا۔ چاند روشن اور مہربان تھا، آسمان میں رات کے ایک نرم لیمپ کی طرح۔ چاند نے سرگوشی کی، ”شب بخیر، چھوٹی ٹونکل۔ تم نے آج چمکنے کے لیے سخت محنت کیا۔“\n\nٹونکل نے گہرا سانس اندر لیا... اور آہستہ سے باہر نکالا...\n\nاس نے محسوس کیا کہ آسمان کتنا پرسکون ہے۔ کوئی جلد بازی نہیں۔ کوئی شور نہیں۔ بس نرم اندھیرا اور پرسکون جگہ۔\n\nایک ایک کر کے دوسرے ستاروں نے بھی جمائیاں لینا شروع کر دیں۔ انہوں نے اپنی چھوٹی سی چمک کو نیند بھرے بلی کے بچوں کی طرح پھیلایا۔ ٹونکل مسکرائی، ”ہم مل کر آرام کر سکتے ہیں،“ اس نے کہا۔\n\nایک نرم بادل پاس سے گزرا۔ یہ ایک کمبل کی طرح ہموار اور خاموش تھا۔ بادل نے ٹونکل کو پیار سے اپنی لپیٹ میں لے لیا۔ ٹونکل نے خود کو محفوظ محسوس کیا۔\n\nچاند نے کہا، ”جب تم آرام کرتی ہو، تو تمہاری روشنی پھر سے مضبوط ہو جاتی ہے۔“\n\nٹونکل نے اپنے دن کے بارے میں سوچا۔\n- اس نے ایک پرندے کو سلام کیا تھا۔\n- اس نے ایک مسافر کی رہنمائی کی تھی۔\n- اس نے لہروں کی چمک دیکھی تھی۔\n\nٹونکل کو فخر محسوس ہوا۔\n\nاس نے اپنی آنکھیں بند کیں اور خاموشی کو سنا۔ دور کہیں ہوا ایک چھوٹی سی لوری گا رہی تھی۔ بادل جھولے کی طرح آہستہ آہستہ ہل رہا تھا۔\n\nٹونکل نے آہستہ سے گنتی شروع کی۔\nایک... دو... تین...\n\nاس کی روشنی نرم سے نرم ہوتی گئی، ختم نہیں ہوئی—بس دھیمی ہو گئی۔\n\n”شب بخیر،“ چاند نے کہا۔\n”شب بخیر،“ بادل نے کہا۔\n”شب بخیر،“ ستاروں نے سرگوشی کی۔\n\nاور ٹونکل ایک پرسکون نیند میں سو گئی، نرم بادلوں، دوستانہ چاندنی اور ایک نئی صبح کے خواب دیکھتے ہوئے۔"
          },
          {
            title: "بادل کا تکیہ (5 منٹ)",
            content: "آسمان سے ایک ملائم بادل نیچے آیا اور آپ کی کھڑکی کے باہر رک گیا۔\n\nبادل نے بہت دھیمی آواز میں بات کی۔ ”ہیلو۔ میں بادل کا تکیہ ہوں۔ کیا آپ آرام کرنا چاہیں گے؟“\n\nآپ نے سر ہلایا۔\n\nبادل کا تکیہ ایک نرم نشست کی طرح کھلا، پھر اور بھی نرم ہو گیا—دنیا کے سب سے آرام دہ تکیے کی طرح۔ آپ احتیاط سے اس پر چڑھ گئے۔ بادل ٹھنڈا اور نرم محسوس ہوا۔\n\nبادل کے تکیے نے کہا، ”آپ کو ابھی کچھ کرنے کی ضرورت نہیں ہے۔ بس سانس لیں۔“\n\nتو آپ نے سانس اندر لی... اور باہر نکالی...\n\nبادل آہستہ آہستہ تیرنے لگا، بہت آہستہ، ایک پرسکون تالاب پر پتے کی طرح۔ کوئی جلدی نہیں تھی۔\n\nبادل کے تکیے نے آپ کو چھوٹی، پرسکون چیزیں دکھائیں۔\n- ایک چھوٹا ستارہ آہستہ سے چمک رہا ہے۔\n- ایک خاموش سڑک جہاں کوئی گاڑی نہیں ہے۔\n- ایک نیند بھری بلی گول ہو کر سو رہی ہے۔\n\n”دیکھو،“ بادل کے تکیے نے سرگوشی کی، ”دنیا سونے کی تیاری کر رہی ہے۔“\n\nآپ نے محسوس کیا کہ آپ کے کندھے کیسے ہیں۔ آپ نے انہیں تھوڑا ڈھیلا چھوڑ دیا۔\n\nبادل نے ایک دھن گائی۔ نہ زیادہ اونچی۔ نہ زیادہ تیز۔ بس نرم۔\n\nبادل کے تکیے نے کہا، ”اگر خیالات آئیں، تو کوئی بات نہیں۔ انہیں چھوٹے بادلوں کی طرح گزرنے دیں۔“\n\nایک خیال گزرا: اسکول۔\nپھر وہ دور چلا گیا۔\n\nایک اور خیال گزرا: کھلونے۔\nپھر وہ دور چلا گیا۔\n\nبادل ساکن رہا۔\n\n”اب،“ بادل کے تکیے نے کہا، ”آئیے کچھ پرسکون سانسیں گنتے ہیں۔“\n\nایک پرسکون سانس...\nدو پرسکون سانسیں...\nتین پرسکون سانسیں...\n\nآپ کی آنکھیں بھاری ہونے لگیں۔\n\nبادل کے تکیے نے سرگوشی کی، ”سکون سے سو جائیں۔ میں صبح تک آپ کی حفاظت کروں گا۔“\n\nاور ایک آخری نرم آواز کے ساتھ، آپ ایک گرم، پرسکون نیند میں ڈوب گئے۔"
          },
          {
            title: "خاموش جنگل (5 منٹ)",
            content: "ایک خاموش جنگل میں، تمام جانور سونے کی تیاری کر رہے تھے۔\n\nالو نے آہستہ سے آنکھیں جھپکائیں۔ ”ہو... ہو...“ اس نے بہت نرمی سے کہا۔\n\nایک ہرنی کو ایک درخت کے نیچے آرام دہ جگہ مل گئی۔ اس نے اپنی ٹانگیں موڑیں اور سر رکھ دیا۔\n\nایک خرگوش اپنے بل میں گھس گیا اور نرم مٹی میں دبک گیا۔ بل اندھیرا اور محفوظ تھا۔\n\nدرخت آہستہ سے لہرا رہے تھے۔ ان کے پتے ایک چھوٹی سی آواز نکال رہے تھے—سرگوشی کی طرح۔\n\nشش... شش...\n\nایک چھوٹی لومڑی احتیاط سے اپنی ماند کی طرف بڑھی۔ وہ دو بار گھومی، بالکل ویسے ہی جیسے اسے پسند تھا، پھر گول ہو کر لیٹ گئی۔\n\nہر چیز پرسکون محسوس ہو رہی تھی۔\n\nجنگل کے بیچ میں، ایک گرم لالٹین چمک رہی تھی۔ روشن نہیں۔ بس نرم۔ یہ جنگل کی نائٹ لائٹ تھی۔\n\nایک دوستانہ ریکون نے کہا، ”آئیے اپنا سونے کا معمول شروع کرتے ہیں۔“\n\nتو جانوروں نے ویسا ہی کیا۔\n- انہوں نے ایک لمبا سانس اندر لیا۔\n- انہوں نے ایک لمبا سانس باہر نکالا۔\n- انہوں نے اپنے پنجوں کو ڈھیلا چھوڑا۔\n- انہوں نے اپنی آنکھیں بند کیں۔\n\nالو نے سرگوشی کی، ”جنگل محفوظ ہے۔“\n\nقریب ہی ایک دریا نے نرم آواز نکالی: ہش... ہش...\n\nدرخت لہراتے رہے۔ لالٹین چمکتی رہی۔\n\nریکون نے کہا، ”اگر آپ کو کوئی آواز سنائی دے، تو کوئی بات نہیں۔ یہ صرف جنگل ہے جو شب بخیر کہہ رہا ہے۔“\n\nجانوروں کو نیند آ رہی تھی۔\n\nجنگل نے انہیں خاموشی میں لپیٹ لیا۔\n\nاور جلد ہی، پورا جنگل خواب دیکھ رہا تھا—پرسکون خواب، نرم خواب، آرام دہ خواب—جب تک کہ صبح کی روشنی واپس نہ آگئی۔"
          },
          {
            title: "پرسکون ٹرین کا سفر (5 منٹ)",
            content: "آج رات، آپ پرسکون ٹرین کی سواری کر رہے ہیں۔\n\nپرسکون ٹرین خاص ہے۔ یہ آہستہ ہے۔ یہ ہموار ہے۔ یہ خاموش ہے۔\n\nآپ اندر قدم رکھتے ہیں۔ نشست نرم ہے۔ ایک گرم کمبل آپ کا انتظار کر رہا ہے۔\n\nکنڈکٹر مسکراتی ہے۔ ”خوش آمدید،“ وہ سرگوشی کرتی ہے۔ ”یہ ٹرین صرف ’نیند نگر‘ جاتی ہے۔“\n\nٹرین چلنا شروع ہوتی ہے۔\nکلک-کلیک... کلک-کلیک...\nاونچی نہیں۔ بس نرم۔\n\nکھڑکی کے باہر، آپ پرسکون چیزیں دیکھتے ہیں۔\n- ایک خاموش کھیت۔\n- ایک چھوٹا سا گھر جس میں مدھم روشنی ہے۔\n- ایک چاند جو دوستانہ مسکراہٹ کی طرح لگتا ہے۔\n\nکنڈکٹر کہتی ہے، ”اس ٹرین پر، ہم اپنے جسم کو ڈھیلا چھوڑتے ہیں۔“\n\nآپ اپنی پیشانی کو ڈھیلا چھوڑتے ہیں۔\nآپ اپنے رخساروں کو ڈھیلا چھوڑتے ہیں۔\nآپ اپنے کندھوں کو ڈھیلا چھوڑتے ہیں۔\nآپ اپنے ہاتھوں کو ڈھیلا چھوڑتے ہیں۔\n\nٹرین آہستہ چلتی ہے۔\n\nپہلے اسٹاپ پر، سائن کہتا ہے: ”سانس لینے کا اسٹیشن“۔\n\nآپ سانس اندر لیتے ہیں...\nآپ سانس باہر نکالتے ہیں...\n\nاگلے اسٹاپ پر، سائن کہتا ہے: ”خاموشی اسٹیشن“۔\n\nآپ سنتے ہیں۔\nکوئی جلد بازی نہیں۔\nکوئی الارم نہیں۔\nبس سکون۔\n\nکنڈکٹر سرگوشی کرتی ہے، ”اگر آپ کا ذہن مصروف ہے، تو آپ خیالات کو ٹرین کی سیٹ پر بیٹھنے دے سکتے ہیں۔ آپ کو انہیں پکڑنے کی ضرورت نہیں ہے۔“\n\nٹرین چلتی رہتی ہے۔\n\nجلد ہی آپ کو نیند نگر کی روشنیاں نظر آتی ہیں—چھوٹی گرم روشنیاں، چھوٹے ستاروں کی طرح۔\n\nٹرین سست ہو جاتی ہے۔\n\n”بس پہنچنے والے ہیں،“ کنڈکٹر کہتی ہے۔\n\nآپ کی آنکھیں بھاری محسوس ہوتی ہیں۔\n\nٹرین پہنچ جاتی ہے۔\n\nکنڈکٹر آپ کے گرد نرمی سے کمبل ڈالتی ہے اور سرگوشی کرتی ہے، ”شب بخیر۔ آپ نے آج بہت اچھا کام کیا۔“\n\nاور آپ ایک پرسکون نیند میں سو جاتے ہیں کیونکہ پرسکون ٹرین نیند نگر میں آرام کر رہی ہے۔"
          },
          {
            title: "نرم سمندر (5 منٹ)",
            content: "اپنی آنکھیں بند کریں اور نرم سمندر کا تصور کریں۔\n\nپانی پرسکون ہے۔\nآسمان اندھیرا اور دوستانہ ہے۔\nچاند لہروں پر روشنی کا ایک نرم راستہ بناتا ہے۔\n\nایک چھوٹی کشتی آہستہ آہستہ ہلتی ہے۔\nتیز نہیں۔\nاچھلتی ہوئی نہیں۔\nبس آہستہ۔\n\nآپ کشتی میں محفوظ ہیں۔\n\nسمندر ایک خاموش آواز نکالتا ہے:\nوش... وش...\n\nایک گرم ہوا آپ کے چہرے کو چھوتی ہے۔\nیہ ایک نرم پر کی طرح محسوس ہوتی ہے۔\n\nآپ ایک گہرا سانس اندر لیتے ہیں...\nاور ایک آہستہ سانس باہر نکالتے ہیں...\n\nکشتی ہلتی ہے۔\nلہریں سرگوشی کرتی ہیں۔\n\nآپ محسوس کرتے ہیں کہ آپ کا جسم کیسا ہے۔\nآپ کے ہاتھ بھاری محسوس ہوتے ہیں۔\nآپ کی ٹانگیں بھاری محسوس ہوتی ہیں۔\nآپ کی پلکیں بھاری محسوس ہوتی ہیں۔\n\nایک دوستانہ ڈولفن پاس سے تیرتی ہے اور ایک بار چھلانگ لگاتی ہے—بہت نرمی سے—پھر غائب ہو جاتی ہے۔\n\nسمندر پرسکون رہتا ہے۔\n\nکشتی پھر ہلتی ہے۔\nوش... وش...\n\nاگر آپ کو کوئی فکر ہے، تو آپ اسے ایک پتے پر رکھ کر سمندر میں بہا سکتے ہیں۔\nوہ دیکھو... وہ جا رہا ہے... دور ہوتا ہوا...\n\nاب یہاں صرف نرم سمندر ہے۔\n\nچاند مسکراتا ہے۔\nلہریں سرگوشی کرتی ہیں۔\nکشتی ہلتی ہے۔\n\nاور آہستہ سے، آپ پرسکون خوابوں کے ساتھ سو جاتے ہیں۔"
          }
        ]
      },
      log: {
        summary: {
          nights: "راتیں لاگ کی گئیں",
          avg: "اوسط معیار /5"
        },
        form: {
          bedtime: "سونے کا وقت",
          wake: "جاگنے کا وقت",
          quality: "نیند کا معیار",
          notes: "نوٹس (اختیاری)...",
          btn_save: "محفوظ کریں",
          btn_cancel: "منسوخ کریں",
          btn_add: "آج کی نیند لاگ کریں"
        }
      },
      routine: {
        title: "سونے کا بہترین معمول",
        subtitle: "ایک پرسکون ترتیب جو آپ کے بچے کو سونے میں مدد دیتی ہے۔",
        steps: [
          { time: "30 منٹ پہلے", activity: "اسکرینیں بند کریں اور لائٹس مدھم کریں" },
          { time: "20 منٹ پہلے", activity: "گرم غسل یا چہرہ دھونا" },
          { time: "15 منٹ پہلے", activity: "پاجامہ پہنیں" },
          { time: "10 منٹ پہلے", activity: "سونے کے وقت کی کہانی پڑھیں" },
          { time: "5 منٹ پہلے", activity: "سکون بخش آوازیں چلائیں" },
          { time: "سونے کا وقت", activity: "لائٹس بند، شب بخیر!" }
        ]
      }
    },
    sibling: {
      title: "بہن بھائیوں کی گائیڈ",
      subtitle: "بھائیوں اور بہنوں کو ایک دوسرے کو سمجھنے، جڑنے اور ساتھ بڑھنے میں مدد دینا۔",
      footer: "💙 آپ ایک بہترین بہن/بھائی ہیں۔ آپ کی محبت اور صبر اس سے کہیں زیادہ فرق لاتا ہے جتنا آپ جانتے ہیں۔",
      sections: [
        {
          id: "understanding",
          title: "اپنے بہن بھائی کو سمجھنا",
          subtitle: "جانیں کہ آپ کا بھائی یا بہن کیوں مختلف ہے — اور خاص ہے",
          content: [
            {
              heading: "آٹزم کیا ہے؟",
              points: [
                "آپ کے بھائی یا بہن کا دماغ تھوڑا مختلف کام کرتا ہے — اور یہ بالکل ٹھیک ہے!",
                "انہیں اونچی آوازیں، تیز روشنیاں، یا اچانک چھونا پسند نہیں ہو سکتا۔",
                "وہ 'شرارتی' نہیں ہو رہے — کبھی کبھی چیزیں ان کے لیے بہت زیادہ ہو جاتی ہیں۔",
                "آٹزم کا مطلب ہے کہ وہ دنیا کو اپنے منفرد انداز میں دیکھتے اور محسوس کرتے ہیں۔"
              ]
            },
            {
              heading: "وہ مختلف برتاؤ کیوں کرتے ہیں؟",
              points: [
                "وہ الفاظ یا حرکات کو دہرا سکتے ہیں کیونکہ اس سے انہیں سکون محسوس ہوتا ہے۔",
                "وہ بات کرتے وقت آپ کی طرف نہیں دیکھ سکتے — اس کا مطلب یہ نہیں کہ وہ پرواہ نہیں کرتے۔",
                "معمول میں تبدیلی ان کے لیے بہت خوفناک ہو سکتی ہے۔",
                "کبھی کبھی انہیں اکیلے وقت کی ضرورت ہوتی ہے، اور یہ بالکل ٹھیک ہے۔"
              ]
            }
          ]
        },
        {
          id: "feelings",
          title: "اپنے جذبات پر قابو پانا",
          subtitle: "ہر طرح کے جذبات محسوس کرنا ٹھیک ہے",
          content: [
            {
              heading: "وہ جذبات جو آپ محسوس کر سکتے ہیں",
              points: [
                "جب آپ کے بہن بھائی کو اضافی توجہ ملتی ہے تو حسد محسوس کرنا بالکل نارمل ہے۔",
                "کبھی کبھی شرمندگی، الجھن، یا غصہ محسوس کرنا بھی ٹھیک ہے۔",
                "آپ اپنے بہن بھائی کے لیے حفاظتی جذبات محسوس کر سکتے ہیں — یہ ظاہر کرتا ہے کہ آپ ان کی کتنی پرواہ کرتے ہیں۔",
                "نظر انداز محسوس کرنے کا مطلب یہ نہیں ہے کہ آپ کے والدین آپ سے کم پیار کرتے ہیں۔"
              ]
            },
            {
              heading: "آپ کیا کر سکتے ہیں",
              points: [
                "اپنے والدین یا کسی قابل اعتماد بڑے سے بات کریں کہ آپ کیسا محسوس کر رہے ہیں۔",
                "جذبات کی ڈائری رکھیں — جو آپ کے ذہن میں ہے اسے لکھیں یا ڈرا کریں۔",
                "یاد رکھیں: آپ کے جذبات بھی اتنے ہی اہم ہیں جتنے کسی اور کے۔",
                "تھوڑی دیر کے لیے وقفہ لینا اور صرف اپنے لیے کچھ کرنا ٹھیک ہے۔"
              ]
            }
          ]
        },
        {
          id: "communication",
          title: "بات چیت کیسے کریں",
          subtitle: "جڑنے اور سمجھے جانے کے سادہ طریقے",
          content: [
            {
              heading: "اپنے بہن بھائی سے بات کرنا",
              points: [
                "مختصر اور واضح جملے استعمال کریں — اس سے انہیں آپ کو سمجھنے میں مدد ملتی ہے۔",
                "صبر سے کام لیں اور انہیں جواب دینے کے لیے اضافی وقت دیں۔",
                "اگر الفاظ کام نہیں کر رہے تو تصویروں یا اشاروں کا استعمال کریں۔",
                "بات کرنے سے پہلے ان کا نام لیں تاکہ ان کی توجہ حاصل کی جا سکے۔"
              ]
            },
            {
              heading: "ان کی بات چیت کو سمجھنا",
              points: [
                "وہ الفاظ کے بجائے اعمال، آوازوں یا رویوں کے ذریعے بات چیت کر سکتے ہیں۔",
                "اگر وہ پریشان ہیں تو پرسکون رہیں — آپ کا سکون انہیں محفوظ محسوس کرنے میں مدد دے سکتا ہے۔",
                "جب وہ بات چیت کرنے کی کوشش کریں، تو اس کی تعریف کریں، چاہے وہ چھوٹی ہی کیوں نہ ہو۔",
                "اگر وہ چلے جائیں تو اسے ذاتی طور پر نہ لیں — ہو سکتا ہے انہیں صرف جگہ کی ضرورت ہو۔"
              ]
            }
          ]
        },
        {
          id: "bonding",
          title: "تفریحی سرگرمیاں",
          subtitle: "ساتھ کھیلنے اور جڑنے کے تخلیقی طریقے",
          content: [
            {
              heading: "آزمانے کے لیے سرگرمیاں",
              points: [
                "کوئی ایسی چیز تلاش کریں جو انہیں پسند ہو (ٹرینیں، ڈائنوسار، موسیقی) اور اس میں شامل ہوں!",
                "حسی کھیل آزمائیں: کھیل آٹا، ریت، یا انگلیوں سے پینٹنگ۔",
                "ان کا پسندیدہ شو ایک ساتھ دیکھیں — چاہے وہ بار بار ہی کیوں نہ ہو!",
                "فطرت میں سیر کے لیے جائیں — بہت سے آٹسٹک بچوں کو باہر گھومنا پسند ہوتا ہے۔"
              ]
            },
            {
              heading: "کھیل جو اچھے کام کرتے ہیں",
              points: [
                "باری لینے والے سادہ کھیل جیسے گیند کو آگے پیچھے رول کرنا۔",
                "بلاک یا لیگو کے ساتھ بلاکس بنانا — مل کر کچھ تخلیق کریں۔",
                "موسیقی کا وقت: گانے گائیں، آلات بجائیں، یا مل کر رقص کریں۔",
                "پہیلیاں: ایک ساتھ بیٹھ کر جِگسا پزل حل کریں۔"
              ]
            },
            {
              heading: "کھیل کے وقت کے لیے تجاویز",
              points: [
                "ان کی پیروی کریں — کبھی کبھی انہیں سرگرمی منتخب کرنے دیں۔",
                "اگر وہ تھک جائیں تو کھیل کا وقت مختصر رکھیں؛ آپ بعد میں دوبارہ کوشش کر سکتے ہیں۔",
                "تعلق کے چھوٹے لمحات کی خوشی منائیں — ایک مسکراہٹ، ایک ہنسی، ایک نظر۔",
                "زبردستی بات چیت نہ کریں؛ صرف قریب ہونا بھی تعلق پیدا کر سکتا ہے۔"
              ]
            }
          ]
        },
        {
          id: "social",
          title: "اسکول میں اور دوستوں کے ساتھ",
          subtitle: "سوالات کو سنبھالنا اور اپنے بہن بھائی کا ساتھ دینا",
          content: [
            {
              heading: "جب دوست سوال پوچھیں",
              points: [
                "آپ کہہ سکتے ہیں: 'میرے بہن بھائی کو آٹزم ہے — ان کا دماغ مختلف طریقے سے کام کرتا ہے۔'",
                "آپ کو ایسی کوئی بات بتانے کی ضرورت نہیں ہے جس میں آپ آرام دہ محسوس نہ کریں۔",
                "سچے دوست آپ کو سمجھیں گے اور آپ کا ساتھ دیں گے۔",
                "دوسروں کو تھوڑا بہت بتانا ٹھیک ہے، لیکن ہر چیز کی وضاحت کرنا آپ کا کام نہیں ہے۔"
              ]
            },
            {
              heading: "دھونس کے خلاف کھڑے ہونا",
              points: [
                "اگر کوئی آپ کے بہن بھائی کا مذاق اڑاتا ہے، تو فوراً کسی قابل اعتماد بڑے کو بتائیں۔",
                "آپ سکون سے کہہ سکتے ہیں: 'یہ مضحکہ خیز نہیں ہے۔ میرا بھائی/بہن عزت کا مستحق ہے۔'",
                "ایک مہربان وکیل بننا سب سے بہادری کے کاموں میں سے ایک ہے۔",
                "آپ اکیلے نہیں ہیں — دوسرے بہن بھائی بھی اس سے گزرتے ہیں۔"
              ]
            }
          ]
        },
        {
          id: "being-you",
          title: "اپنی شخصیت برقرار رکھنا",
          subtitle: "آپ بھی اہم ہیں — یہ نہ بھولیں",
          content: [
            {
              heading: "آپ کی اپنی شناخت",
              points: [
                "آپ صرف 'وہ بہن/بھائی' سے بڑھ کر ہیں — آپ کے اپنے خواب اور ٹیلنٹ ہیں۔",
                "اپنے مشاغل، دوستوں اور دلچسپیوں کے لیے وقت نکالیں۔",
                "اپنی کامیابیوں کے لیے توجہ اور پہچان چاہنا بالکل ٹھیک ہے۔",
                "آپ کی ضروریات بھی اتنی ہی اہم ہیں — جو آپ کو چاہیے اس کے بارے میں بات کریں۔"
              ]
            },
            {
              heading: "بہن بھائیوں کے لیے اپنا خیال رکھنا",
              points: [
                "ان دوستوں کے ساتھ وقت گزاریں جو آپ کو اچھا محسوس کرواتے ہیں۔",
                "سپورٹ گروپ میں شامل ہوں — ان لوگوں سے بات کرنا جو آپ کو سمجھتے ہیں، بہت مدد کرتا ہے۔",
                "ہر روز صرف اپنے لیے کچھ مزہ کریں، چاہے وہ چھوٹا ہی کیوں نہ ہو۔",
                "اپنے والدین سے ون آن ون وقت مانگیں — آپ اس کے مستحق ہیں!"
              ]
            },
            {
              heading: "یہ یاد رکھیں",
              points: [
                "آپ صرف سمجھنے کی کوشش کر کے ہی لاجواب کام کر رہے ہیں۔",
                "آپ کی محبت اور صبر آپ کے علم سے کہیں زیادہ فرق لاتا ہے۔",
                "یہ ٹھیک ہے اگر آپ کے پاس تمام جوابات نہیں ہیں — کسی کے پاس بھی نہیں ہوتے۔",
                "آپ کا بھائی/بہن خوش قسمت ہے کہ اسے آپ ملے ہیں۔ 💙"
              ]
            }
          ]
        }
      ]
    },
    guidance: {
      title: "والدین کی رہنمائی",
      subtitle: "ایک معاون گائیڈ جو آپ کو اپنے بچے کو سمجھنے اور اس کی دیکھ بھال کرنے میں مدد دے گی۔",
      footer: "💙 یاد رکھیں: آپ ایک بہترین کام کر رہے ہیں۔ اپنے بچے کو سمجھنے کے لیے آپ کا اٹھایا گیا ہر قدم فرق لاتا ہے۔",
      categories: [
        {
          id: "understanding",
          title: "آٹزم کو سمجھنا",
          subtitle: "جانیں کہ آٹزم کیا ہے اور یہ آپ کے بچے کو کیسے متاثر کرتا ہے",
          content: [
            {
              heading: "آٹزم کیا ہے؟",
              points: [
                "آٹزم اسپیکٹرم ڈس آرڈر (ASD) نشوونما کی ایک حالت ہے جو اس بات کو متاثر کرتی ہے کہ انسان کس طرح بات چیت کرتا ہے، دوسروں سے ملتا جلتا ہے اور دنیا کا تجربہ کرتا ہے۔",
                "ہر آٹسٹک بچہ منفرد ہے — آٹزم ہر فرد میں مختلف نظر آتا ہے۔",
                "آٹزم والدین کی پرورش کے انداز یا طرز زندگی کے انتخاب کی وجہ سے نہیں ہوتا۔"
              ]
            },
            {
              heading: "ابتدائی علامات",
              points: [
                "12 ماہ تک محدود آنکھوں کا رابطہ یا اپنے نام پر جواب نہ دینا۔",
                "ہم عمر بچوں کے مقابلے میں بولنے یا زبان کی مہارت میں تاخیر۔",
                "بار بار ہونے والی حرکات جیسے ہاتھ ہلانا یا جھومنا۔",
                "روزانہ کے معمولات کو سخت ترجیح دینا اور تبدیلیوں میں دشواری۔",
                "آوازوں، بناوٹ، یا روشنیوں پر غیر معمولی ردعمل۔"
              ]
            },
            {
              heading: "یاد رکھنے والی اہم باتیں",
              points: [
                "جلد تشخیص بہتر تعاون اور نتائج کا باعث بنتی ہے۔",
                "آٹزم ایک اسپیکٹرم ہے — آپ کے بچے کی اپنی طاقتیں اور چیلنجز ہیں۔",
                "صحیح تعاون کے ساتھ، آٹسٹک بچے ترقی کر سکتے ہیں اور بھرپور زندگی گزار سکتے ہیں۔"
              ]
            }
          ]
        },
        {
          id: "daily-care",
          title: "روزانہ کی دیکھ بھال",
          subtitle: "معمولات، کھانا، نیند اور صفائی کی تجاویز",
          content: [
            {
              heading: "معمولات بنانا",
              points: [
                "روزانہ کی سرگرمیوں کے لیے تصویروں یا شبیہیں کا استعمال کرتے ہوئے بصری شیڈول بنائیں۔",
                "کھانے کے اوقات، نہانے کا وقت، اور سونے کا وقت روزانہ یکساں رکھیں۔",
                "تبدیلیوں سے پہلے پیشگی وارننگ دیں (مثلاً، 'نہانے میں 5 منٹ باقی ہیں')۔",
                "بچے کو وقت کی حد سمجھنے میں مدد کے لیے ٹائمر استعمال کریں۔"
              ]
            },
            {
              heading: "کھانے کی عادات",
              points: [
                "بہت سے آٹسٹک بچے کھانے کے بارے میں حساس ہوتے ہیں — نئی غذائیں آہستہ آہستہ متعارف کرائیں۔",
                "بچے کو زبردستی کھلائے بغیر مختلف بناوٹ اور رنگوں کے کھانے پیش کریں۔",
                "کھانے کے لیے پرسکون اور خلفشار سے پاک ماحول بنائیں۔"
              ]
            },
            {
              heading: "نیند میں تعاون",
              points: [
                "سونے کا ایک پرسکون معمول بنائیں (مدھم لائٹس، نرم موسیقی، پڑھنا)۔",
                "بیڈروم کو ٹھنڈا، اندھیرا اور خاموش رکھیں۔",
                "سونے سے کم از کم ایک گھنٹہ پہلے اسکرین کا وقت محدود کریں۔",
                "وزنی کمبل کچھ بچوں کو محفوظ محسوس کرنے میں مدد دے سکتے ہیں۔"
              ]
            },
            {
              heading: "صفائی کی تجاویز",
              points: [
                "دانت برش کرنے اور ہاتھ دھونے کے لیے بصری مرحلہ وار گائیڈز استعمال کریں۔",
                "آرام بڑھانے کے لیے اپنے بچے کو اپنا ٹوتھ برش یا صابن خود منتخب کرنے دیں۔",
                "پانی یا مخصوص بناوٹ کے بارے میں حسی حساسیت کے ساتھ صبر سے کام لیں۔"
              ]
            }
          ]
        },
        {
          id: "communication",
          title: "بات چیت کی تجاویز",
          subtitle: "اپنے بچے سے جڑنے کے مؤثر طریقے",
          content: [
            {
              heading: "عمومی بات چیت",
              points: [
                "ہدایات دیتے وقت واضح اور مختصر جملے استعمال کریں۔",
                "بات دہرانے سے پہلے اپنے بچے کو اسے سمجھنے کے لیے اضافی وقت دیں۔",
                "بات کرتے وقت ان کے آنکھوں کے لیول پر آئیں۔",
                "بات کرنے سے پہلے ان کی توجہ حاصل کرنے کے لیے ان کا نام پکاریں۔"
              ]
            },
            {
              heading: "بصری تعاون",
              points: [
                "پکچر کارڈز، بصری شیڈول، یا سوشل اسٹوریز استعمال کریں۔",
                "سمجھ کو مضبوط کرنے کے لیے نام لینے کے ساتھ ساتھ چیزوں کی طرف اشارہ کریں۔",
                "اگر آپ کا بچہ بول نہیں سکتا تو مواصلاتی ایپس (apps) استعمال کرنے پر غور کریں۔"
              ]
            },
            {
              heading: "اظہار کی حوصلہ افزائی",
              points: [
                "بات چیت کی تمام شکلوں — اشاروں، آوازوں یا الفاظ کی تعریف کریں۔",
                "کھیل اور بات چیت کے موضوعات میں اپنے بچے کی پیروی کریں۔",
                "الفاظ کو بار بار درست کرنے سے گریز کریں؛ ان کی نیت سمجھنے پر توجہ دیں۔",
                "ان الفاظ یا جملوں کا نمونہ پیش کریں جو آپ چاہتے ہیں کہ وہ استعمال کریں۔"
              ]
            }
          ]
        },
        {
          id: "behavior",
          title: "رویے کا انتظام",
          subtitle: "مشکل لمحات کو صبر سے سنبھالیں",
          content: [
            {
              heading: "رویے کو سمجھنا",
              points: [
                "ہر رویہ ایک پیغام ہے — یہ سمجھنے کی کوشش کریں کہ آپ کا بچہ آپ کو کیا بتا رہا ہے۔",
                "عام محرکات میں حسی بوجھ، معمول میں تبدیلی، اور مایوسی شامل ہیں۔",
                "رویے کی ڈائری رکھیں تاکہ محرکات اور پیٹرن کی شناخت ہو سکے۔"
              ]
            },
            {
              heading: "میلٹ ڈاؤن کے دوران",
              points: [
                "پرسکون رہیں — آپ کے بچے کو آپ کے سہارے کی ضرورت ہے۔",
                "حسی ان پٹ کو کم کریں: لائٹس مدھم کریں، شور کم کریں، ہجوم ہٹائیں ہٹائیں۔",
                "میلٹ ڈاؤن کے دوران بحث یا بات کرنے کی کوشش نہ کریں؛ ان کے پرسکون ہونے کا انتظار کریں۔",
                "محفوظ جگہ یا کوئی آرام دہ چیز (کمبل، کھلونا) پیش کریں۔"
              ]
            },
            {
              heading: "مثبت حکمت عملی",
              points: [
                "مثبت تقویت کا استعمال کریں: ان مخصوص رویوں کی تعریف کریں جو آپ زیادہ دیکھنا چاہتے ہیں۔",
                "بچے کو کنٹرول کا احساس دینے کے لیے انتخاب کرنے کا موقع دیں۔",
                "’پہلے-پھر‘ بورڈز استعمال کریں (مثلاً، 'پہلے ہوم ورک، پھر کھیل')۔",
                "نرمی برقرار رکھتے ہوئے حدود پر قائم رہیں۔"
              ]
            }
          ]
        },
        {
          id: "learning",
          title: "سیکھنے میں مدد",
          subtitle: "اپنے بچے کو سیکھنے اور بڑھنے میں مدد دیں",
          content: [
            {
              heading: "سیکھنے کا ماحول",
              points: [
                "کم سے کم خلفشار کے ساتھ ایک پرسکون، منظم مطالعہ کی جگہ بنائیں۔",
                "بصری امداد، کلر کوڈنگ، اور عملی سرگرمیاں استعمال کریں۔",
                "ٹاسک کو چھوٹے، قابل انتظام مراحل میں تقسیم کریں۔",
                "سیکھنے کے سیشن کے دوران حرکت کرنے یا وقفہ لینے کی اجازت دیں۔"
              ]
            },
            {
              heading: "سماجی مہارتیں بنانا",
              points: [
                "رول پلے اور سوشل اسٹوریز کے ذریعے سماجی منظرناموں کی مشق کریں۔",
                "سمجھدار ہم جھولیوں کے ساتھ چھوٹی پلے ڈیٹس ترتیب دیں۔",
                "سادہ بورڈ گیمز کے ذریعے باری لینے کا طریقہ سکھائیں۔",
                "سماجی طور پر حاصل ہونے والی چھوٹی چھوٹی کامیابیوں کی خوشی منائیں — ایک لہر، مشترکہ کھلونا یا سلام۔"
              ]
            },
            {
              heading: "اسکول کے ساتھ تعاون",
              points: [
                "اپنے بچے کے اساتذہ کے ساتھ ان کی ضروریات کے بارے میں باقاعدگی سے بات کریں۔",
                "انفرادی تعلیمی منصوبہ (IEP) طلب کریں اگر دستیاب ہو۔",
                "گھر میں کام کرنے والی حکمت عملیوں کو اسکول کے ساتھ شیئر کریں تاکہ وہاں بھی استعمال ہو سکیں۔"
              ]
            }
          ]
        },
        {
          id: "therapy",
          title: "تھراپی اور مدد",
          subtitle: "کب اور کیسے پیشہ ورانہ مدد حاصل کریں",
          content: [
            {
              heading: "تھراپی کی اقسام",
              points: [
                "اسپیچ تھراپی — بات چیت، زبان اور سماجی مہارتوں میں مدد کرتی ہے۔",
                "آکیوپیشنل تھراپی (OT) — حسی پروسیسنگ، حرکی مہارت اور روزمرہ کی زندگی میں مدد دیتی ہے۔",
                "اے بی اے (ABA) — مثبت تقویت کے ذریعے نئی مہارتیں سکھاتی ہے اور چیلنجنگ رویوں کو کم کرتی ہے۔",
                "پلے تھراپی — بچوں کو جذبات کے اظہار اور سماجی مہارتوں کی نشوونما میں مدد کے لیے کھیل کا استعمال کرتی ہے۔"
              ]
            },
            {
              heading: "مدد کب حاصل کی جائے",
              points: [
                "اگر آپ کا بچہ نشوونما کے سنگ میل پورے نہیں کر رہا ہے۔",
                "اگر رویوں کو سنبھالنا تیزی سے مشکل ہوتا جا رہا ہے۔",
                "اگر آپ کا بچہ اسکول یا سماجی طور پر نمایاں طور پر جدوجہد کر رہا ہے۔",
                "اپنے وجدان پر بھروسہ کریں — آپ اپنے بچے کو سب سے بہتر جانتے ہیں۔"
              ]
            },
            {
              heading: "ماہر کا انتخاب کیسے کریں",
              points: [
                "ایسے پیشہ ور افراد تلاش کریں جن کے پاس آٹزم اسپیکٹرم ڈس آرڈر کا تجربہ ہو۔",
                "اپنے بچوں کے ڈاکٹر یا دوسرے والدین سے سفارشات طلب کریں۔",
                "یقینی بنائیں کہ تھراپسٹ شواہد پر مبنی طریقے استعمال کرتے ہیں۔"
              ]
            }
          ]
        },
        {
          id: "parent-support",
          title: "والدین کے لیے جذباتی سپورٹ",
          subtitle: "اپنا خیال رکھیں تاکہ آپ اپنے بچے کی بہتر دیکھ بھال کر سکیں",
          content: [
            {
              heading: "اپنے جذبات کو سنبھالنا",
              points: [
                "گھبراہٹ، مایوسی، یا اداسی محسوس کرنا ٹھیک ہے — یہ عام جذبات ہیں۔",
                "آپ اکیلے نہیں ہیں۔ ان دوسرے والدین سے جڑیں جو آپ کے سفر کو سمجھتے ہیں۔",
                "اپنی فتوحات کا جشن منائیں، چاہے وہ کتنی ہی چھوٹی کیوں نہ لگیں۔"
              ]
            },
            {
              heading: "خود کی دیکھ بھال",
              points: [
                "اپنے لیے باقاعدہ وقت نکالیں، چاہے وہ دن میں صرف 15 منٹ ہی کیوں نہ ہوں۔",
                "اپنی دوستی اور سماجی تعلقات برقرار رکھیں۔",
                "تناؤ محسوس ہونے پر گہرے سانس لینے یا مراقبہ کی مشق کریں۔",
                "خاندان، دوستوں، یا سپورٹ گروپوں سے مدد مانگنے میں ہچکچاہٹ محسوس نہ کریں۔"
              ]
            },
            {
              heading: "سپورٹ نیٹ ورک بنانا",
              points: [
                "مقامی یا آن لائن آٹزم پیرنٹ سپورٹ گروپس میں شامل ہوں۔",
                "کمیونٹی ایونٹس کے ذریعے دوسرے خاندانوں کے ساتھ جڑیں۔",
                "اگر پورا خاندان متاثر ہے تو فیملی کونسلنگ پر غور کریں۔",
                "یاد رکھیں: مدد مانگنا طاقت کی علامت ہے، کمزوری کی نہیں۔"
              ]
            }
          ]
        },
        {
          id: "emergency",
          title: "ہنگامی رہنمائی",
          subtitle: "سخت رویے کے واقعات کے دوران کیا کریں",
          content: [
            {
              heading: "بحران کو پہچاننا",
              points: [
                "خود کو نقصان پہنچانے والا رویہ (سر ٹکرانا، کاٹنا، نوچنا)۔",
                "دوسروں پر شدید غصہ یا املاک کی تباہی۔",
                "مکمل شٹ ڈاؤن جہاں بچہ بالکل جواب دینا بند کر دیتا ہے۔",
                "بھاگ جانا یا خطرناک حالات میں چھلانگ لگانا۔"
              ]
            },
            {
              heading: "فوری اقدامات",
              points: [
                "پہلے حفاظت کو یقینی بنائیں — علاقے سے خطرناک چیزیں ہٹا دیں۔",
                "پرسکون رہیں اور دھیمی، نرم آواز میں بات کریں۔",
                "جب تک نقصان کا خطرہ نہ ہو، جسمانی طور پر قابو کرنے کی کوشش نہ کریں۔",
                "اگر ممکن ہو تو بچے کو کسی محفوظ، پرسکون جگہ پر لے جائیں۔",
                "اگر آپ یا آپ کا بچہ شدید نقصان کے خطرے میں ہیں تو ہنگامی خدمات کو کال کریں۔"
              ]
            },
            {
              heading: "واقعے کے بعد",
              points: [
                "اپنے بچے کو بحال ہونے کا وقت دیں — واقعے پر فوری بات نہ کریں۔",
                "جو کچھ ہوا، اس کے محرکات اور دورانیہ نوٹ کریں۔",
                "اپنے بچے کے تھراپسٹ یا ڈاکٹر سے اس واقعے پر بات کریں۔",
                "مستقبل کے واقعات کے لیے اپنی ٹیم کے ساتھ حفاظتی منصوبہ بنائیں۔"
              ]
            }
          ]
        }
      ]
    },
    schedule: {
      title: "بصری شیڈول",
      subtitle: "{name} • ابھی / اگلا / مکمل",
      card_title: "سادہ اور پرسکون",
      card_desc: "جب کوئی کام مکمل ہو جائے تو اسے تھپتھپائیں۔ مراحل کو مختصر اور قابل پیش گوئی رکھیں۔",
      add_step: "ایک مرحلہ شامل کریں",
      placeholder_title: "عنوان",
      btn_add: "مرحلہ شامل کریں",
      btn_reset: "ڈیفالٹ پر ری سیٹ کریں",
      status_done: "مکمل",
      status_pending: "مکمل ہونے پر تھپتھپائیں",
      defaults: {
        brush: "دانت برش کریں",
        pjs: "پاجامہ پہنیں",
        story: "کہانی کا وقت",
        sleep: "لائٹس بند کریں"
      }
    },
    calm_toolkit: {
      title: "پرسکون کٹ",
      subtitle: "{name} • فوری مدد کے کارڈز",
      first_then: {
        title: "پہلے–پھر",
        desc: "پریشانی کو کم کرنے اور تعاون کو بہتر بنانے کا ایک آسان طریقہ۔",
        show_child: "بچے کو دکھائیں",
        label_first: "پہلے",
        label_then: "پھر",
        default_first: "🧸 کھلونے سمیٹیں",
        default_then: "⭐ گیم کھیلیں"
      },
      choice_board: {
        title: "انتخابی بورڈ",
        desc: "میلٹ ڈاؤن کو کم کرنے کے لیے 2–4 سادہ انتخاب پیش کریں۔",
        btn_add: "شامل کریں",
        btn_shuffle: "ملائیں",
        placeholder: "انتخاب کا نام",
        defaults: {
          water: "پانی",
          hug: "گلے ملنا",
          break: "خاموش وقفہ",
          toy: "کھلونا"
        }
      },
      emotions: {
        title: "جذبات کی جانچ",
        desc: "اشارہ کریں کہ آپ کیسا محسوس کر رہے ہیں۔",
        labels: {
          happy: "خوش",
          okay: "ٹھیک ہے",
          worried: "پریشان",
          angry: "غصہ",
          sad: "اداس",
          tired: "تھکا ہوا"
        }
      }
    },
    common: {
      back: "پیچھے",
      loading: "لوڈنگ...",
      save: "محفوظ کریں",
      cancel: "منسوخ کریں",
      continue: "جاری رکھیں",
      done: "مکمل",
      unlocked: "کامیابی سے کھلا",
      stars: "ستارے"
    },

    doctor_connect: {
      title: "ڈاکٹر کنیکٹ",
      subtitle: "آپ کے بچے کے لیے پیشہ ورانہ مدد",
      experts: "دستیاب ماہرین",
      specialties: {
        aba: "ABA تھراپسٹ",
        speech: "اسپیچ تھراپسٹ",
        dev: "ڈیولپمنٹل ماہرِ اطفال",
        occupational: "آکوپیشنل تھراپسٹ"
      },
      booking: {
        title: "اپائنٹمنٹ بک کریں",
        select_time: "وقت کا انتخاب کریں",
        confirm: "بکنگ کی تصدیق کریں",
        success: "اپائنٹمنٹ کامیابی کے ساتھ بک ہو گئی!",
        view_consultation: "مشاورت پر جائیں"
      },


      sharing: {
        title: "ڈیٹا شیئرنگ",
        desc: "اپنے ڈاکٹر کے ساتھ بچے کی پیش رفت شیئر کریں",
        sync_enabled: "ڈیٹا سنک فعال ہے",
        sync_disabled: "ڈیٹا سنک غیر فعال ہے",
        shared_items: {
          screening: "اسکریننگ کے نتائج",
          progress: "نشوونما کے چارٹس",
          tasks: "ٹاسک کی تکمیل"
        }
      },
      verified: "تصدیق شدہ ماہر",
      satisfaction: "{val}٪ مریض مطمئن",
      clinic_visit: "کلینک وزٹ",
      book_online: "آن لائن ویڈیو مشورہ",
      experience: "{val}+ سال کا تجربہ",
      hospitals: {
        aga_khan: "آغا خان یونیورسٹی ہسپتال",
        shifa: "شفا انٹرنیشنل",
        holy_family: "ہولی فیملی ہسپتال",
        indus: "انڈس ہسپتال"
      },
      view_profile: "پروفائل دیکھیں",
      bio: "سوانح عمری",
      reviews: "جائزے",
      education: "تعلیم",
      available_slots: "دستیاب وقت",
      book_now: "ابھی بک کریں",
      tabs: {
        info: "معلومات",
        reviews: "جائزے",
        schedule: "شیڈول"
      },
      consultation: {
        title: "آن لائن مشاورت",
        joining: "سیشن میں شامل ہو رہے ہیں...",
        video_call: "ویڈیو کال",
        chat: "چیٹ",
        end_call: "مشاورت ختم کریں",
        live_stats: "لائیو اعداد و شمار",
        sharing_dashboard: "شیئرنگ ڈیش بورڈ",
        doctor_notes: "ڈاکٹر کے نوٹس",
        typing: "ڈاکٹر لکھ رہا ہے...",
        lobby: {
          title: "کیا آپ تیار ہیں؟",
          subtitle: "{name} کے ساتھ ویڈیو مشاورت",
          mic_active: "مائیک آن ہے",
          mic_muted: "مائیک بند ہے",
          cam_preview: "کیمرہ آن ہے",
          cam_off: "کیمرہ بند ہے",
          btn_join: "ابھی شامل ہوں",
          secure_session: "محفوظ اور انکرپٹڈ سیشن"
        },
        meeting: {
          chat: "میٹنگ چیٹ",
          diagnostics: "مریض کی تشخیصی رپورٹ",
          id: "میٹنگ آئی ڈی",
          leave: "چھوڑ دیں"
        }
      }

    }

  }


};

export type Language = keyof typeof translations;
export type TranslationKeys = typeof translations.en;
