import { reactive } from "vue";

export const cfg = reactive({
  NUM_PARTICLES:         120,
  CONNECTION_DIST:       140,
  MOUSE_ATTRACT_RADIUS:  200,
  MOUSE_REPEL_RADIUS:    60,
  MAX_SPEED:             5,
  PARTICLE_RADIUS:       4,
  RANDOM_FORCE:          0.04,
  CONNECTION_LINE_WIDTH: 1.5,
  CONNECTION_ALPHA:      0.25,
  CONTENT_FADE_RADIUS:   40,
  PARTICLE_ALPHA_MIN:    0.15,
  PARTICLE_ALPHA_RANGE:  0.40,
  GRID_SQUARE_SIZE:      40,
  GRID_ALPHA:            0.20,
  GRID_LINE_WIDTH:       0.5,
});

export type CfgKey = keyof typeof cfg;

export const controls: { key: CfgKey; label: string; min: number; max: number; step: number }[] = [
  { key: "NUM_PARTICLES",         label: "Particles",             min: 10,   max: 400,  step: 1     },
  { key: "CONNECTION_DIST",       label: "Connection dist",       min: 20,   max: 400,  step: 5     },
  { key: "CONNECTION_ALPHA",      label: "Connection alpha",      min: 0,    max: 1,    step: 0.01  },
  { key: "CONNECTION_LINE_WIDTH", label: "Connection line width", min: 0.25, max: 5,    step: 0.25  },
  { key: "MOUSE_ATTRACT_RADIUS",  label: "Mouse attract radius",  min: 50,   max: 600,  step: 10    },
  { key: "MOUSE_REPEL_RADIUS",    label: "Mouse repel radius",    min: 10,   max: 200,  step: 5     },
  { key: "MAX_SPEED",             label: "Max speed",             min: 0.5,  max: 20,   step: 0.5   },
  { key: "PARTICLE_RADIUS",       label: "Particle radius",       min: 1,    max: 20,   step: 1     },
  { key: "PARTICLE_ALPHA_MIN",    label: "Particle alpha min",    min: 0,    max: 1,    step: 0.01  },
  { key: "PARTICLE_ALPHA_RANGE",  label: "Particle alpha range",  min: 0,    max: 1,    step: 0.01  },
  { key: "RANDOM_FORCE",          label: "Random force",          min: 0,    max: 0.3,  step: 0.005 },
  { key: "CONTENT_FADE_RADIUS",   label: "Content fade radius",   min: 0,    max: 200,  step: 5     },
  { key: "GRID_SQUARE_SIZE",      label: "Grid square size",      min: 10,   max: 200,  step: 5     },
  { key: "GRID_ALPHA",            label: "Grid alpha",            min: 0,    max: 1,    step: 0.01  },
  { key: "GRID_LINE_WIDTH",       label: "Grid line width",       min: 0.25, max: 3,    step: 0.25  },
];
