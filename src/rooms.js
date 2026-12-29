/* The three-view rooms in public/rooms, and how a professor's set of questions gets into one.
   A room reads its set from the name of the frame it is opened in (see public/rooms/quiz.js). */
export const ROOMS = {
  simlab: { src: './rooms/simlab/index.html', title: 'Night Shift: Locked in the Sim Lab' },
  pharmacy: { src: './rooms/pharmacy/index.html', title: 'Night Shift: Locked in the Pharmacy' },
  haunted: { src: './rooms/haunted/index.html', title: 'Night Shift: Locked in the Haunted Ward' },
};

export function roomSet({ title, story, course, mins, extra, hints, tries, explain, accent, questions, patient }, start = '', preview = false) {
  return JSON.stringify({
    erooms: 1, title, story, course, mins, extra, hints, tries, explain, accent, patient: patient || null, start, preview,
    questions: (questions || []).map(({ id, type, prompt, items, expl, hint, chart }) => ({ id, type, prompt, items, expl, hint, chart })),
  });
}
