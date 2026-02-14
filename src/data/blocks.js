export const BLOCKS = [
  {
    id: "move",
    type: "motion",
    params: {
      steps: 10,
    },
  },
  {
    id: "turn-cw",
    type: "motion",
    params: {
      degrees: 15,
    },
  },
  {
    id: "turn-ccw",
    type: "motion",
    params: {
      degrees: 15,
    },
  },
  {
    id: "wait",
    type: "control",
    params: {
      seconds: 1,
    },
  },
  {
    id: "say",
    type: "looks",
    params: {
      message: "Hello",
      seconds: 2,
    },
  },
];
