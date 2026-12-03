const RAW_CARDS_72 = [
  ["The Sovereign Architect", "Bold Initiation", "Take the lead in love; your clarity attracts a decisive partner.", "Green light for launching a profitable solo venture.", "Step forward with your pitch—authority wins.", "High vitality; channel extra energy into cardio."],
  ["The Velvet Alchemist", "Magnetic Attraction", "Deep chemistry intensifies; let someone pursue you.", "Creative branding and luxury offers bring strong returns.", "Your signature aesthetic sets you apart at work.", "Focus on hydration and sensual self-care."],
  ["The Midnight Oracle", "Hidden Truths", "Trust intuition over sweet talk; a secret motive surfaces.", "Hold cash reserves and read every contract clause.", "Work quietly behind the scenes before unveiling plans.", "Prioritize restorative sleep and nervous-system calm."],
  ["The Empress of Silk", "Abundance & Comfort", "Warmth, affection, and emotional security bloom.", "Steady financial inflow and lifestyle upgrades.", "Collaborative projects flourish effortlessly.", "Nourish your body with wholesome, grounding meals."],
  ["The Iron Strategist", "Structure & Power", "Set firm boundaries; stability matters more than drama.", "Long-term investments and disciplined budgeting pay off.", "Promotion or leadership responsibility is within reach.", "Maintain posture, bone strength, and routine checkups."],
  ["The High Priest of Wisdom", "Sacred Alignment", "Shared values and commitment deepen a bond.", "Seek expert financial advice before major moves.", "Mentorship or certification elevates your authority.", "Consistent daily habits restore inner balance."],
  ["The Crossroads Lover", "Heart vs. Mind", "A meaningful choice between comfort and true passion.", "Evaluate partnerships carefully before splitting profits.", "Align your career path with what genuinely excites you.", "Reduce stress by simplifying your daily schedule."],
  ["The Golden Chariot", "Unstoppable Momentum", "Fast-moving romance or travel brings excitement.", "Rapid progress on a financial goal—stay focused.", "Victory over competition; momentum is on your side.", "Strong stamina; keep workouts consistent."],
  ["The Quiet Lioness", "Graceful Strength", "Patience and warmth soften a partner's defenses.", "Steady negotiation yields better terms than force.", "Lead with calm confidence during tense meetings.", "Heart health and emotional resilience are highlighted."],
  ["The Lantern Seeker", "Inner Clarity", "Step back briefly to hear what your heart truly wants.", "Audit expenses and cut silent money leaks.", "Deep research gives you an unbeatable edge.", "Digital detox and quiet reflection recharge you."],
  ["The Wheel of Timing", "Fated Turning Point", "An unexpected encounter shifts your romantic trajectory.", "A lucky financial break or market shift arrives.", "Be ready to pivot quickly as new doors open.", "Adapt your routine to seasonal energy changes."],
  ["The Scales of Truth", "Karmic Balance", "Honest communication restores fairness in love.", "Pending payments, settlements, or contracts resolve cleanly.", "Merit and integrity bring rightful recognition.", "Balance work hours with proper rest."],
  ["The Suspended Visionary", "Sacred Pause", "Release control and let a connection unfold naturally.", "Delay impulsive spending; perspective shifts soon.", "A temporary slowdown reveals a smarter strategy.", "Stretch, breathe, and release physical tension."],
  ["The Phoenix Rebirth", "Total Transformation", "Outdated patterns end so authentic love can enter.", "Close an unprofitable chapter to unlock fresh income.", "A bold reinvention revitalizes your professional image.", "Detox habits that drain your energy."],
  ["The Silver Alchemist", "Harmony & Flow", "Emotional healing brings peaceful intimacy.", "Balanced cash flow; blend saving with smart growth.", "Diplomacy resolves workplace friction smoothly.", "Focus on lymphatic flow, hydration, and moderation."],
  ["The Obsession Mirror", "Shadow & Desire", "Intense attraction—stay grounded and keep personal power.", "Watch out for over-leveraging or emotional spending.", "Break free from a limiting role or toxic dynamic.", "Release late-night screen habits and caffeine overload."],
  ["The Lightning Tower", "Sudden Awakening", "A sudden truth clears illusions in a relationship.", "Have an emergency buffer; unexpected shifts clear dead weight.", "Sudden restructuring opens a far better path.", "Listen immediately to physical warning signs."],
  ["The North Star", "Renewal & Hope", "Healing energy restores optimism in romance.", "Fresh financial optimism and long-term vision return.", "Public visibility and creative inspiration shine.", "Cellular renewal—prioritize fresh air and hydration."],
  ["The Crimson Moon", "Illusion & Depth", "Avoid assumptions; let clarity emerge over the next few days.", "Double-check numbers and avoid vague promises.", "Trust gut instincts around office politics.", "Honor emotional sensitivity and dream cycles."],
  ["The Solar Crown", "Radiant Joy", "Joyful celebration, warmth, and open-hearted romance.", "Strong abundance, visibility, and celebratory gains.", "Peak recognition—step into the spotlight.", "Vibrant energy and strong physical recovery."],
  ["The Awakening Call", "Higher Purpose", "A past connection or clear realization brings closure.", "Reclaim your worth and raise your rates.", "Answer a bigger calling—your work is noticed.", "Renewed vitality through purposeful lifestyle shifts."],
  ["The Cosmic Crown", "Completion & Mastery", "Fulfillment and next-level commitment arrive.", "A major financial cycle completes profitably.", "Global reach, launch success, and mastery.", "Holistic well-being across mind and body."],
  ["Spark of Passion (Ace of Wands)", "Creative Fire", "Flirtation and magnetic sparks ignite quickly.", "A fresh side-hustle or creative idea shows promise.", "Enthusiasm fuels a bold new project.", "Boost energy with morning sunlight and movement."],
  ["Twin Horizons (Two of Wands)", "Future Planning", "Discuss long-term visions together before committing.", "Map out expansion and international opportunities.", "Strategic planning puts you two steps ahead.", "Plan a sustainable fitness schedule."],
  ["Golden Harbor (Three of Wands)", "Expansion", "Long-distance energy or future travel favors romance.", "Past investments begin shipping real returns.", "Your outreach and networking gain traction.", "Outdoor movement refreshes your stamina."],
  ["Velvet Celebration (Four of Wands)", "Milestones", "Harmony, celebrations, and relationship milestones.", "Financial stability supports home or lifestyle upgrades.", "Team wins and supportive workplace morale.", "Joyful social energy lifts your mood."],
  ["Arena of Sparks (Five of Wands)", "Healthy Friction", "Clear the air directly instead of competing for control.", "Compare offers carefully before choosing.", "Stand out in a crowded market with originality.", "Channel restlessness into high-intensity exercise."],
  ["Laurel Victory (Six of Wands)", "Public Triumph", "Confidence makes you irresistibly attractive.", "Bonuses, praise, or profitable client wins arrive.", "Public recognition and applause for your work.", "High spirits support rapid physical recovery."],
  ["High Ground (Seven of Wands)", "Courageous Stance", "Protect your boundaries without closing your heart.", "Defend your pricing and financial standards.", "Hold your position—competitors cannot match your depth.", "Strengthen immunity and protect sleep hours."],
  ["Swift Arrows (Eight of Wands)", "Rapid News", "Fast messages, sudden invitations, and romantic momentum.", "Quick transactions and fast-moving deals.", "Accelerated deadlines and rapid progress.", "Pace yourself to avoid mental overstimulation."],
  ["Resilient Flame (Nine of Wands)", "Final Stretch", "Guard your heart wisely, but stay open to genuine effort.", "Stay disciplined—financial relief is close.", "One last push completes a demanding milestone.", "Prioritize muscle recovery and deep rest."],
  ["Burden of Gold (Ten of Wands)", "Delegation", "Share emotional responsibilities instead of carrying everything.", "Streamline expenses and automate bills.", "Delegate routine tasks so you focus on high-value work.", "Release neck and shoulder tension."],
  ["Messenger of Sparks (Page of Wands)", "Playful Curiosity", "Lighthearted flirting and spontaneous dates.", "Test a new creative monetization idea.", "Fresh inspiration and eager learning.", "Try a fun, energizing physical activity."],
  ["Daring Cavalier (Knight of Wands)", "Bold Pursuit", "Passionate pursuit—enjoy the thrill while checking consistency.", "Calculated risk brings quick gains.", "Bold pitches and confident execution win.", "Stay hydrated during high-energy days."],
  ["Queen of Radiance (Queen of Wands)", "Magnetic Charisma", "Your confidence and warmth draw admirers effortlessly.", "Attract abundance through personal brand magnetism.", "Lead with charisma, creativity, and warmth.", "Radiant vitality and strong self-confidence."],
  ["King of Vision (King of Wands)", "Entrepreneurial Mastery", "Passionate, protective, and decisive romantic energy.", "Big-picture leadership drives strong revenue.", "Command the room with clear strategic vision.", "Channel fiery drive into disciplined training."],
  ["Chalice of Grace (Ace of Cups)", "Emotional Overflow", "New love or a fresh wave of tenderness opens.", "Generosity and aligned partnerships bring flow.", "Creative intuition guides inspired work.", "Emotional release brings physical lightness."],
  ["Sacred Union (Two of Cups)", "Mutual Devotion", "Balanced attraction, chemistry, and soulful connection.", "Harmonious business partnerships and fair deals.", "Strong one-on-one collaboration thrives.", "Inner peace supports overall wellness."],
  ["Velvet Toast (Three of Cups)", "Sisterhood & Joy", "Social gatherings spark romantic introductions.", "Celebrate wins with supportive allies.", "Networking and community collaborations shine.", "Laughter and connection uplift your spirit."],
  ["Quiet Contemplation (Four of Cups)", "Re-evaluation", "Look beyond boredom to notice a genuine offer nearby.", "Reassess stagnant accounts and spot overlooked value.", "Seek fresh creative inspiration outside your routine.", "Combat sluggishness with fresh air and movement."],
  ["Silver Rain (Five of Cups)", "Emotional Release", "Grieve past disappointments so you see current blessings.", "Focus on remaining resources rather than sunk costs.", "Learn from a setback and pivot toward stronger allies.", "Gentle self-compassion aids emotional recovery."],
  ["Nostalgia Garden (Six of Cups)", "Sweet Memories", "Warmth, kindness, or a familiar connection resurfaces.", "Support comes from trusted long-term contacts.", "Revisit a past creative talent with fresh eyes.", "Simple, comforting routines restore energy."],
  ["Mirage of Desire (Seven of Cups)", "Discernment", "Ground romantic fantasies in real-world consistency.", "Focus on one concrete financial plan instead of scattered ideas.", "Prioritize your top career goal over distractions.", "Simplify nutrition and sleep hygiene."],
  ["Moonlit Departure (Eight of Cups)", "Walking Away", "Outgrowing half-hearted connections for deeper fulfillment.", "Leave low-return commitments behind.", "Move toward work that honors your true worth.", "Rest deeply after emotional transitions."],
  ["Wish Fulfillment (Nine of Cups)", "Contentment", "Emotional satisfaction and romantic pleasure.", "Financial comfort and well-earned rewards.", "Pride in your independent achievements.", "Enjoy life's pleasures in healthy balance."],
  ["Golden Legacy (Ten of Cups)", "Lasting Harmony", "Deep emotional fulfillment and harmonious bonds.", "Long-term security for you and loved ones.", "Aligned values create sustainable success.", "Peace of mind radiates physical well-being."],
  ["Poet of Tides (Page of Cups)", "Tender Messages", "Sweet confessions, artistic romance, and openness.", "Creative projects bring unexpected support.", "Trust intuitive flashes during brainstorming.", "Stay hydrated and nurture emotional calm."],
  ["Romantic Voyager (Knight of Cups)", "Heartfelt Proposal", "Charming gestures and poetic romance arrive.", "Follow passion paired with clear contracts.", "Present your vision with grace and empathy.", "Balance sensitivity with grounding exercise."],
  ["Queen of Still Waters (Queen of Cups)", "Deep Empathy", "Intuitive understanding deepens emotional intimacy.", "Trust gut feelings on financial timing.", "Emotional intelligence makes you a trusted advisor.", "Prioritize water intake, baths, and emotional boundaries."],
  ["King of Tides (King of Cups)", "Emotional Mastery", "Calm, mature affection anchors a relationship.", "Steady temperament protects wealth during fluctuations.", "Diplomatic leadership resolves complex negotiations.", "Calm nervous system through breathwork."],
  ["Blade of Clarity (Ace of Swords)", "Breakthrough Truth", "An honest conversation cuts through all confusion.", "Sharp financial insight unlocks a smart decision.", "A breakthrough idea or decisive win arrives.", "Mental sharpness and clear focus."],
  ["Veiled Crossroads (Two of Swords)", "Decision Time", "Remove the blindfold—trust what you already know.", "Compare facts objectively before committing funds.", "Make a clear choice rather than staying stalled.", "Relieve eye strain and mental tension."],
  ["Rain of Truth (Three of Swords)", "Heart Healing", "Honesty hurts briefly but frees you for real love.", "Cut losses cleanly and protect your reserves.", "Clear feedback helps you refine your strategy.", "Allow space for emotional and respiratory release."],
  ["Sanctuary Rest (Four of Swords)", "Recovery", "Take a quiet breather before major relationship talks.", "Pause major spending and let plans settle.", "Strategic rest prevents burnout before your next launch.", "Deep sleep and nervous-system recovery are essential."],
  ["Hollow Victory (Five of Swords)", "Choose Peace", "Drop ego battles—protect connection over winning an argument.", "Walk away from zero-sum negotiations.", "Avoid petty office drama; keep eyes on bigger goals.", "Release jaw and shoulder tension."],
  ["Calm Crossing (Six of Swords)", "Smooth Transition", "Moving away from turbulence toward calmer waters.", "Gradual financial recovery and smarter systems.", "Transitioning into a healthier work environment.", "Travel or a change of scenery refreshes you."],
  ["Silent Strategy (Seven of Swords)", "Tact & Discretion", "Observe actions carefully and keep your cards close.", "Protect intellectual property and verify details.", "Work smartly and discreetly on your next move.", "Avoid overthinking late at night."],
  ["Glass Cage (Eight of Swords)", "Mental Liberation", "You are freer than fear suggests—speak your truth.", "Release scarcity thinking; new options exist.", "Step past self-doubt and claim your expertise.", "Stretch, breathe deeply, and release anxiety."],
  ["Midnight Overthinking (Nine of Swords)", "Perspective", "Share worries openly instead of spiraling alone.", "Put numbers on paper—facts are calmer than fears.", "Break big tasks into small morning steps.", "Unplug early for uninterrupted sleep."],
  ["Dawn After Storm (Ten of Swords)", "Fresh Slate", "A painful cycle ends permanently—sunrise follows.", "Rebuild on cleaner, stronger financial footing.", "Close an exhausting chapter and pivot freely.", "Focus on gentle recovery and restorative rest."],
  ["Scout of Truth (Page of Swords)", "Sharp Curiosity", "Lively banter and direct questions clear the air.", "Research thoroughly before investing.", "Quick learning and sharp communication shine.", "Fresh air and brisk walks clear brain fog."],
  ["Storm Rider (Knight of Swords)", "Decisive Action", "Direct, fast communication—temper honesty with kindness.", "Act swiftly when a clear opportunity opens.", "Cut through delays with bold execution.", "Pace breathing to avoid burnout."],
  ["Queen of Obsidian (Queen of Swords)", "Sovereign Boundaries", "Clear standards attract respectful, mature love.", "Objective financial analysis protects your wealth.", "Independent thinking and crisp authority command respect.", "Mental clarity supports healthy habits."],
  ["King of Logic (King of Swords)", "Mastery of Mind", "Intellectual compatibility and honest partnership.", "Strategic planning and legal/financial precision.", "Executive clarity and authoritative guidance.", "Structured routines keep energy steady."],
  ["Seed of Gold (Ace of Pentacles)", "Tangible Opportunity", "Grounded, reliable affection takes root.", "A new income stream, bonus, or asset opportunity.", "Solid foundation for a profitable project.", "Invest in high-quality nutrition and wellness."],
  ["Golden Balance (Two of Pentacles)", "Agile Flow", "Balance romance and personal ambitions gracefully.", "Juggle cash flow smoothly with smart prioritization.", "Adaptability keeps multiple projects moving.", "Balance activity with adequate rest."],
  ["Master Artisan (Three of Pentacles)", "Craft & Recognition", "Building a relationship through shared effort.", "Skilled work brings steady financial rewards.", "Teamwork and craftsmanship elevate your reputation.", "Consistent daily wellness habits compound."],
  ["Vault Keeper (Four of Pentacles)", "Security & Retention", "Open your heart gradually while keeping self-respect.", "Strong savings discipline builds lasting security.", "Protect your core assets and intellectual work.", "Release physical stiffness through gentle movement."],
  ["Winter Lantern (Five of Pentacles)", "Support is Near", "Reach out—you don't have to weather cold spells alone.", "Tighten temporary leaks and tap available resources.", "Seek mentorship or collaborative support.", "Warm nourishing foods and rest restore strength."],
  ["Golden Scale (Six of Pentacles)", "Generous Exchange", "Balanced give-and-take revitalizes romance.", "Fair compensation, grants, or supportive inflows.", "Mentorship and fair recognition flow both ways.", "Balanced energy expenditure keeps you thriving."],
  ["Patient Harvest (Seven of Pentacles)", "Steady Growth", "Give a promising connection time to mature naturally.", "Long-term investments compound quietly.", "Review progress and refine your strategy.", "Patience with body goals yields lasting results."],
  ["Guild Master (Eight of Pentacles)", "Dedicated Mastery", "Consistent small gestures strengthen love.", "Skill mastery directly increases earning power.", "Focused deep work produces standout results.", "Steady daily fitness routines pay off."]
];

export const MODERN_TAROT_72 = RAW_CARDS_72.map((item, idx) => ({
  id: idx + 1,
  name: item[0],
  archetype: item[1],
  love: item[2],
  money: item[3],
  career: item[4],
  health: item[5]
}));

export function drawModernTarotCard(containerId, openPaidModalCallback) {
  const card = MODERN_TAROT_72[Math.floor(Math.random() * MODERN_TAROT_72.length)];
  const el = document.getElementById(containerId);
  if (!el) return;

  el.innerHTML = `
    <article class="tarot-modern-card">
      <div class="tarot-badge">72-Card Modern Oracle • Card #${card.id} of 72</div>
      <h3>${card.name}</h3>
      <p class="muted-text"><em>Archetype: ${card.archetype}</em></p>

      <div class="tarot-grid">
        <div><strong>Love:</strong> ${card.love}</div>
        <div><strong>Money:</strong> ${card.money}</div>
        <div><strong>Career:</strong> ${card.career}</div>
        <div><strong>Health:</strong> ${card.health}</div>
      </div>

      <div class="tarot-cta-box">
        <p class="muted-text">Want exact timing, hidden blocks, and how <strong>${card.name}</strong> aligns with your birth chart?</p>
        <button type="button" id="tarotBookPaidBtn" class="btn-gold">
          Book a Paid Consultation for Full Details
        </button>
      </div>
    </article>
  `;

  document.getElementById("tarotBookPaidBtn")?.addEventListener("click", () => {
    openPaidModalCallback({ source: "72-Card Tarot", drawnCard: card.name });
  });
}
