
export interface Choice {
  text: string;
  nextStepId: string;
}

export interface Step {
  type: 'message' | 'applet_selection' | 'choice' | 'success' | 'failure';
  title: string;
  text: string;
  choices?: Choice[];
  correctApplet?: string;
  nextStepId?: string;
  outcomes?: { [key: string]: string };
  achievementId?: string;
}

export interface Scenario {
  id: number;
  title: string;
  initialStepId: string;
  steps: { [key: string]: Step };
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
}
