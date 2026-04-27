const storyNodes = {
  start: {
    id: "start",
    text: "You arrive backstage an hour before a sold-out chamber concert. Your flute case is in one hand, your concert black in the other, and tonight's solo has been living in your head for weeks.",
    choices: [
      {
        text: "Go straight to the dressing room and warm up",
        nextId: "dressing-room",
      },
      {
        text: "Head to the stage door and check the hall acoustics",
        nextId: "empty-hall",
      },
    ],
    isEnding: false,
  },
  "dressing-room": {
    id: "dressing-room",
    text: "In the dressing room, you assemble your flute and play a few scales. Halfway through a phrase, the headjoint slips and hits the floor with a sickening metallic click.",
    choices: [
      {
        text: "Inspect the flute carefully for damage",
        nextId: "inspect-flute",
      },
      { text: "Find the stage manager immediately", nextId: "stage-manager" },
    ],
    isEnding: false,
  },
  "empty-hall": {
    id: "empty-hall",
    text: "The concert hall is nearly silent except for the distant murmur of the audience arriving. You play a soft note into the room, but your flute responds with a thin, airy hiss instead of the clear tone you expect.",
    choices: [
      { text: "Check your embouchure and try again", nextId: "inspect-flute" },
      { text: "Ask the principal oboist for advice", nextId: "oboist-advice" },
    ],
    isEnding: false,
  },
  "inspect-flute": {
    id: "inspect-flute",
    text: "You turn the instrument under the dressing-room light and find the problem: one of the main body keys is bent, and a pad near the middle joint is not sealing properly.",
    choices: [
      {
        text: "Try to fix it yourself with a cleaning rod and steady hands",
        nextId: "quick-repair",
      },
      {
        text: "Ask the instrument technician in the pit for help",
        nextId: "instrument-tech",
      },
    ],
    isEnding: false,
  },
  "stage-manager": {
    id: "stage-manager",
    text: "The stage manager looks at the clock, then at your face, and understands immediately that something is wrong. She says the conductor can delay the program by three minutes, maybe five at most.",
    choices: [
      {
        text: "Use the extra minutes to attempt a fast repair",
        nextId: "quick-repair",
      },
      {
        text: "Ask whether you can borrow a flute from another player",
        nextId: "borrowed-flute",
      },
      {
        text: "Call your sister, who always knows how to calm you down",
        nextId: "call-sister",
      },
    ],
    isEnding: false,
  },
  "oboist-advice": {
    id: "oboist-advice",
    text: "The principal oboist listens to your sound, takes one look at your hands, and says, 'That is not nerves. Something is leaking.' She points you toward the instrument technician and squeezes your shoulder.",
    choices: [
      { text: "Go to the technician", nextId: "instrument-tech" },
      {
        text: "Ignore the advice and trust yourself on stage",
        nextId: "onstage-risk",
      },
    ],
    isEnding: false,
  },
  "quick-repair": {
    id: "quick-repair",
    text: "You sit perfectly still, line up the bent key as best you can, and ease it back into place. The mechanism moves again, but not smoothly, and every second feels louder than the orchestra tuning outside.",
    choices: [
      {
        text: "Take the risk and perform on your own flute",
        nextId: "onstage-risk",
      },
      {
        text: "Admit it is not stable and ask for a backup instrument",
        nextId: "borrowed-flute",
      },
    ],
    isEnding: false,
  },
  "instrument-tech": {
    id: "instrument-tech",
    text: "The technician examines the flute with practiced calm. 'The key can be aligned,' she says, 'but the pad will still be unreliable under pressure.' She can make it playable, not perfect.",
    choices: [
      {
        text: "Take the repaired flute and trust your training",
        nextId: "focused-performance",
      },
      {
        text: "Borrow a colleague's flute and adjust on the fly",
        nextId: "borrowed-flute",
      },
    ],
    isEnding: false,
  },
  "borrowed-flute": {
    id: "borrowed-flute",
    text: "A fellow flutist from the youth orchestra and one of your closest friends rushes over with her spare instrument. It is lighter than yours, sharper in response, and the lip plate feels unfamiliar, but it sings when you test a scale.",
    choices: [
      {
        text: "Take the borrowed flute on stage",
        nextId: "borrowed-triumph-ending",
      },
      {
        text: "Stay with your friend and rework the piece into a duet",
        nextId: "friend-duet-ending",
      },
      {
        text: "Refuse it and return to your own instrument",
        nextId: "onstage-risk",
      },
    ],
    isEnding: false,
  },
  "call-sister": {
    id: "call-sister",
    text: "You step into the wings and call your sister. She answers on the first ring, reminds you to breathe low, loosen your shoulders, and remember that the audience came for your music, not your fear. By the end of the call, your heartbeat has slowed.",
    choices: [
      {
        text: "Take her advice and go on with the repaired flute",
        nextId: "focused-performance",
      },
      {
        text: "Ask her to come backstage before the concert begins",
        nextId: "sister-backstage",
      },
    ],
    isEnding: false,
  },
  "sister-backstage": {
    id: "sister-backstage",
    text: "Your sister appears at the backstage door still wearing her coat from the rain outside. She hugs you once, firmly, then helps you reset your music stand, polish the lip plate, and laugh at how absurdly dramatic concert nights can become.",
    choices: [
      {
        text: "Walk on stage with her encouragement still ringing in your ears",
        nextId: "sister-encore-ending",
      },
      {
        text: "Decide tonight matters less than your well-being and step away",
        nextId: "family-first-ending",
      },
    ],
    isEnding: false,
  },
  "onstage-risk": {
    id: "onstage-risk",
    text: "The house lights dim. You walk on stage with your own flute, aware of every tiny irregularity in the keys. The conductor lifts her hands, and your solo entrance is only moments away.",
    choices: [
      {
        text: "Play boldly and commit fully to the phrase",
        nextId: "brave-failure-ending",
      },
      {
        text: "Signal the conductor to pause and explain",
        nextId: "honest-musician-ending",
      },
    ],
    isEnding: false,
  },
  "focused-performance": {
    id: "focused-performance",
    text: "You breathe, center yourself, and walk out with the repaired flute. The first note speaks cleanly. Not perfectly, but honestly, and the orchestra gathers around your sound as if protecting it.",
    choices: [
      {
        text: "Lean into the music and shape every phrase with care",
        nextId: "earned-ovation-ending",
      },
      {
        text: "Play cautiously, prioritizing control over expression",
        nextId: "quiet-success-ending",
      },
    ],
    isEnding: false,
  },
  "brave-failure-ending": {
    id: "brave-failure-ending",
    text: "You throw yourself into the opening phrase, and for a few glorious bars it works. Then the bent key sticks, a note cracks in the center of the hall, and the silence after feels enormous. But when you bow, the audience applauds your courage anyway.",
    choices: [],
    isEnding: true,
    endingTitle: "The Cracked Note",
  },
  "honest-musician-ending": {
    id: "honest-musician-ending",
    text: "You lower the flute and quietly tell the conductor your instrument is not responding. She turns to the audience, explains with grace, and the room answers with patience. The concert begins a few minutes later with a revised program, and your professionalism becomes the thing everyone remembers.",
    choices: [],
    isEnding: true,
    endingTitle: "The Honest Musician",
  },
  "borrowed-triumph-ending": {
    id: "borrowed-triumph-ending",
    text: "The borrowed flute feels strange for exactly three breaths. Then instinct takes over. Your solo floats into the hall, bright and effortless, and by the final cadence you are no longer thinking about disaster at all, only music.",
    choices: [],
    isEnding: true,
    endingTitle: "Borrowed, Brilliant",
  },
  "friend-duet-ending": {
    id: "friend-duet-ending",
    text: "Your friend grins, shoulders her own flute, and the two of you agree on a stripped-back duet version with the conductor's blessing. What begins as a crisis turns into the most intimate performance of the night, and the audience loves the spontaneity of it.",
    choices: [],
    isEnding: true,
    endingTitle: "Saved by a Friend",
  },
  "earned-ovation-ending": {
    id: "earned-ovation-ending",
    text: "You shape every line with warmth and nerve, listening harder than you panic. The repaired mechanism holds just enough, and by the end of the movement the audience rises to its feet. It is not a flawless performance. It is something better: hard-won and alive.",
    choices: [],
    isEnding: true,
    endingTitle: "The Earned Ovation",
  },
  "sister-encore-ending": {
    id: "sister-encore-ending",
    text: "You walk on stage feeling steadier, almost taller. The solo unfolds with warmth and poise, and when the final note fades you spot your sister in the front rows, crying before anyone else has even started clapping. The encore feels inevitable.",
    choices: [],
    isEnding: true,
    endingTitle: "For Your Sister",
  },
  "quiet-success-ending": {
    id: "quiet-success-ending",
    text: "You choose control over risk and guide the piece safely to the end. The audience loves it, your section congratulates you, and yet you know the night taught you more about resilience than about perfection.",
    choices: [],
    isEnding: true,
    endingTitle: "A Careful Victory",
  },
  "family-first-ending": {
    id: "family-first-ending",
    text: "With your sister beside you, you make the hardest choice of the night: you tell management you cannot give the performance you prepared, and you will not force a broken instrument and a breaking nervous system through it. You leave together for late-night tea, disappointed but relieved, and for once that feels like its own kind of success.",
    choices: [],
    isEnding: true,
    endingTitle: "Family First",
  },
};

let currentSceneId = "start";
const visitedScenes = [];

function getCurrentScene(sceneId) {
  return storyNodes[sceneId];
}

function displayScene(sceneId) {
  const scene = getCurrentScene(sceneId);

  console.log("\n------------------------------");
  console.log(scene.text);

  if (scene.isEnding) {
    console.log("-- " + scene.endingTitle + " --");
  } else {
    for (let i = 0; i < scene.choices.length; i++) {
      console.log(i + 1 + ". " + scene.choices[i].text);
    }
  }
}

function makeChoice(sceneId, choiceNumber) {
  const scene = getCurrentScene(sceneId);
  const selectedChoice = scene.choices[choiceNumber - 1];

  visitedScenes.push(sceneId);

  return selectedChoice.nextId;
}

function restartGame() {
  currentSceneId = "start";
  visitedScenes.length = 0;
}

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function runGame() {
  displayScene(currentSceneId);

  const scene = getCurrentScene(currentSceneId);

  if (scene.isEnding) {
    askAfterEnding();
  } else {
    const quitNumber = scene.choices.length + 1;
    console.log(quitNumber + ". Quit");
    askForInput();
  }
}

function askForInput() {
  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);
    const scene = getCurrentScene(currentSceneId);
    const quitNumber = scene.choices.length + 1;

    if (isNaN(choiceNumber) || choiceNumber < 1 || choiceNumber > quitNumber) {
      console.log("Please enter a number between 1 and " + quitNumber + ".");
      askForInput();
      return;
    }

    if (choiceNumber === quitNumber) {
      console.log("\nGoodbye.");
      rl.close();
      process.exit(0);
    }

    currentSceneId = makeChoice(currentSceneId, choiceNumber);
    runGame();
  });
}

function askAfterEnding() {
  console.log("\n1. Play Again");
  console.log("2. Quit");

  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);

    if (choiceNumber === 1) {
      restartGame();
      runGame();
      return;
    }

    if (choiceNumber === 2) {
      console.log("\nThanks for playing.");
      rl.close();
      process.exit(0);
    }

    console.log("Please enter 1 or 2.");
    askAfterEnding();
  });
}

runGame();
