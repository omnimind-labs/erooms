/* A patient case: one story told in steps across a room. Each step is a question, and "chart" is what the
   patient's chart shows when the student gets there (first line: the heading, then one finding on a line).

   DRAFT NURSING CONTENT. The patient is made up. A nursing professor must check every step, number and
   reason here before students rely on it. */
export const CASE = {
  title: 'Night Shift: The Quiet Patient',
  story:
    'It\u2019s 11 p.m. in the simulation lab. Tonight\u2019s practice patient is Walter Reyes, on the first night after a knee replacement. The door just locked, and his chart is updating by itself. Read it, work out what is happening, act in the right order, and collect every number to get out.',
  patient: { name: 'Walter Reyes, 68' },
  mins: 25,
};
export const CASE_QS = () => [
  {
    type: 'select',
    chart:
      '11:00 p.m. Night check\nBreathing rate: 8 a minute, shallow\nOxygen (SpO2): 88% on room air\nHeart rate: 62\nBlood pressure: 104/62\nTemperature: 98.4 \u00B0F\nAlertness: Hard to wake\nPupils: Very small\nDressing: Dry and in place\nBackground: Right knee replacement this morning. Morphine PCA pump. Sleep apnea, and his CPAP is at home. At 8:00 p.m. he was alert, breathing 16 a minute, with SpO2 at 96%.',
    prompt: 'Which findings need follow-up right now? Pick every one that fits.',
    items: [
      { a: 'Breathing rate of 8 a minute', ok: true, why: 'It has halved since 8:00 p.m., and 8 shallow breaths a minute is too few.' },
      { a: 'SpO2 of 88% on room air', ok: true, why: 'It was 96% three hours ago. He is not getting enough oxygen.' },
      { a: 'Hard to wake', ok: true, why: 'He was alert at 8:00 p.m. Growing sleepiness can come before breathing slows further.' },
      { a: 'Temperature of 98.4 \u00B0F', why: 'This is a normal temperature. It does not explain what has changed.' },
      { a: 'Dry dressing, in place', why: 'This is what you hope to see. It gives no sign of bleeding.' },
    ],
    expl: 'His breathing, oxygen level and alertness have all become worse since 8:00 p.m. Those three need follow-up now.',
    hint: 'Compare tonight\u2019s numbers with the ones from 8:00 p.m.',
    topic: 'Recognize cues',
  },
  {
    type: 'pairs',
    chart: '11:01 p.m. You look again\nPCA pump: Morphine, several doses in the last two hours\nBreathing: Slow and shallow, with short pauses\nCPAP: Not in the room',
    prompt: 'Match each finding to what it points to.',
    items: [
      { a: 'Very small pupils', b: 'An effect of the opioid', why: 'Opioids make the pupils very small.' },
      { a: 'SpO2 of 88%', b: 'Too little oxygen in the blood', why: 'SpO2 measures how much oxygen the blood is carrying.' },
      { a: 'Sleep apnea without CPAP', b: 'A higher risk before the first dose', why: 'Sleep apnea was there before surgery. It makes opioids riskier for him.' },
    ],
    expl: 'The small pupils fit an opioid effect, the SpO2 shows too little oxygen, and sleep apnea without CPAP raised his risk from the start.',
    hint: 'One of these was true before the surgery.',
    topic: 'Analyze cues',
  },
  {
    type: 'mc',
    chart: '11:02 p.m. Putting it together\nBreathing rate: 8 a minute\nSpO2: 87% on room air\nAlertness: Opens his eyes to a loud voice, then drifts off\nCalf: Soft, no swelling',
    prompt: 'What is the most urgent problem?',
    items: [
      { a: 'Breathing slowed by the opioid', ok: true },
      { a: 'Bleeding at the knee', why: 'The dressing is dry, and bleeding usually makes the heart race. His is 62.' },
      { a: 'An infection at the knee', why: 'His temperature is normal, and the first night is early for an infection at the wound.' },
      { a: 'Normal deep sleep', why: 'A sleeping person wakes when you speak to them, and their oxygen level does not fall to 87%.' },
    ],
    expl: 'Slow, shallow breathing, very small pupils and being hard to wake, in a patient on morphine, point to opioid-induced respiratory depression.',
    hint: 'Look for the one problem that explains the breathing, the pupils and the sleepiness together.',
    topic: 'Prioritize hypotheses',
  },
  {
    type: 'select',
    chart: '11:03 p.m. Orders on file\nOxygen: Give as needed to keep SpO2 at 94% or higher\nNaloxone: 0.2 mg IV for breathing slowed by an opioid. See the protocol\nPCA pump: The nurse may stop it for a safety concern',
    prompt: 'Which actions would help him? Pick every one that fits.',
    items: [
      { a: 'Stop the PCA pump', ok: true, why: 'Each new dose of morphine could slow his breathing more.' },
      { a: 'Give oxygen as ordered', ok: true, why: 'His SpO2 is well below the 94% in the order.' },
      { a: 'Get naloxone ready, following the protocol', ok: true, why: 'Naloxone reverses the effect of the opioid.' },
      { a: 'Press the PCA button for him', why: 'That gives more morphine, which is the cause. On a PCA pump, only the patient presses the button.' },
      { a: 'Dim the lights and let him rest', why: 'Left alone, his breathing could slow further or stop.' },
    ],
    expl: 'Stopping the opioid, giving oxygen and getting naloxone ready all treat the problem. More morphine or being left alone would make it worse.',
    hint: 'Ask of each one: does it treat the cause, help him breathe, or neither?',
    topic: 'Generate solutions',
  },
  {
    type: 'mc',
    chart: '11:04 p.m. At the bedside\nBreathing rate: 7 a minute\nSpO2: 86% on room air\nPCA pump: Still running\nYou: Alone in the room, with the call button in reach',
    prompt: 'What do you do first?',
    items: [
      { a: 'Stop the pump, try to wake him, and call for help while you stay with him', ok: true },
      { a: 'Leave to phone the surgeon from the desk', why: 'He could stop breathing while you are away. Call for help from the bedside.' },
      { a: 'Write the new vital signs in the chart, then check again in 15 minutes', why: 'He is getting worse now. The notes can wait until he is safe.' },
      { a: 'Ask him to rate his pain', why: 'His breathing comes before his pain, and he is too sleepy to answer reliably.' },
    ],
    expl: 'Stop the cause, stimulate him, and get help without leaving. The rapid response team can bring what you need.',
    hint: 'Which choice keeps you beside him?',
    topic: 'Take action',
  },
  {
    type: 'dose',
    chart: '11:06 p.m. Help is here\nOxygen: On, as ordered\nBreathing rate: 7 a minute\nOrder: Naloxone 0.2 mg IV now\nVial: Naloxone 0.4 mg per mL',
    prompt: 'Ordered: naloxone 0.2 mg IV. Available: 0.4 mg per mL. How many mL do you draw up?',
    items: [
      { a: '0.5', b: 'mL' },
      { a: '2', why: '2 mL would hold 0.8 mg, four times the order. Divide 0.2 by 0.4, not 0.4 by 0.2.' },
      { a: '0.08', why: 'That is 0.2 times 0.4. Divide the ordered amount by the amount in each mL.' },
      { a: '0.2', why: '0.2 is the dose in mg. The question asks for mL.' },
      { a: '5', why: 'Check the decimal point. 0.2 divided by 0.4 is 0.5.' },
    ],
    expl: '0.2 mg divided by 0.4 mg per mL is 0.5 mL.',
    hint: 'Each mL holds 0.4 mg. Do you need more or less than one mL?',
    topic: 'Take action',
  },
  {
    type: 'mc',
    chart: '11:10 p.m. After the naloxone\nBreathing rate: 14 a minute\nSpO2: 95% on 2 L of oxygen\nAlertness: Awake. He knows his name and where he is\nPain: 5 out of 10',
    prompt: 'He is awake and breathing better. What matters most over the next hours?',
    items: [
      { a: 'Keep watching his breathing and alertness closely, because the naloxone can wear off first', ok: true },
      { a: 'Go back to checks every 4 hours, because he has recovered', why: 'Naloxone can wear off before the morphine does, so his breathing could slow again.' },
      { a: 'Start the PCA pump again at the same setting for his pain', why: 'The same setting led to this. His pain plan needs a new order first.' },
      { a: 'Take off the oxygen, because his SpO2 is 95%', why: 'It is 95% with the oxygen on. That does not show he can manage without it.' },
    ],
    expl: 'The numbers show the treatment worked, but naloxone may not last as long as the morphine. He needs close watching and a new plan for his pain.',
    hint: 'Think about how long each of the two medicines lasts.',
    topic: 'Evaluate outcomes',
  },
].map((q, i) => ({ id: 'case' + (i + 1), status: 'check', diff: 'Medium', ...q }));
