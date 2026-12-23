import Texts from '#lib/assets/synthesis2.txt?raw';

export const Documents: string[] = Texts.split('\n');

// NOTE: prefer left or right
export type State = {
  vote: number;
  neutral_vote: number;
  target_vote: number;
  surprise_vote: number;
  happy_vote: number;
  angry_vote: number;
  sad_vote: number;
  // similarity score
  score: number[];
};

export type FairVoteState = Omit<State, 'score'>;

export const PROGRESS = $state({
  done: 0
});

export const REJECT = $state({
  reject: false
});

export const AGREE = $state({
  agree: false
});

type SEX = 'boy' | 'girl' | 'other' | 'no_reply';

type UserInformation = {
  age: number | undefined;
  sex: SEX | undefined;
};

export const USER_INFORMATION: UserInformation = $state({
  age: undefined,
  sex: undefined
});

export function reject_on_license() {
  REJECT.reject = true;
  localStorage.setItem('q_reject', JSON.stringify(REJECT));
}

export function consider_again() {
  REJECT.reject = false;
  localStorage.setItem('q_reject', JSON.stringify(REJECT));
}

export function agree_on_license() {
  AGREE.agree = true;
  localStorage.setItem('q_agreement', JSON.stringify(AGREE));
}

export function resetTasks() {
  localStorage.removeItem('q_tasklist');
  localStorage.removeItem('q_hubert_state');
  localStorage.removeItem('q_nohubert_state');
  localStorage.removeItem('q_fair_state');
  localStorage.removeItem('q_agreement');
  PROGRESS.done = 0;
  initTasks();
}

export function updateTasks() {
  localStorage.setItem('q_tasklist', JSON.stringify(TaskList));
  localStorage.setItem('q_hubert_state', JSON.stringify(HubertState));
  localStorage.setItem('q_nohubert_state', JSON.stringify(NoHubertState));
  localStorage.setItem('q_fair_state', JSON.stringify(FairState));
  PROGRESS.done = getDoneTasks();
}

export function initTasks() {
  const reject = localStorage.getItem('q_reject');
  if (reject) {
    const reject_cache: typeof REJECT = JSON.parse(reject);
    REJECT.reject = reject_cache.reject;
  }
  const agreement = localStorage.getItem('q_agreement');
  if (agreement) {
    const agree: typeof AGREE = JSON.parse(agreement);
    AGREE.agree = agree.agree;
  }
  const tasklist = localStorage.getItem('q_tasklist');
  if (tasklist) {
    const list: typeof TaskList = JSON.parse(tasklist);
    TaskList.sad = list.sad;
    TaskList.angry = list.angry;
    TaskList.happy = list.happy;
    TaskList.surprise = list.surprise;
  }
  const hubert_state = localStorage.getItem('q_hubert_state');
  if (hubert_state) {
    const state: State = JSON.parse(hubert_state);
    HubertState.vote = state.vote;
    HubertState.score = state.score;
    HubertState.target_vote = state.target_vote;
    HubertState.neutral_vote = state.neutral_vote;
    HubertState.surprise_vote = state.surprise_vote;
    HubertState.happy_vote = state.happy_vote;
    HubertState.angry_vote = state.angry_vote;
    HubertState.sad_vote = state.sad_vote;
  }
  const nohubert_state = localStorage.getItem('q_nohubert_state');
  if (nohubert_state) {
    const state: State = JSON.parse(nohubert_state);
    NoHubertState.vote = state.vote;
    NoHubertState.score = state.score;
    NoHubertState.target_vote = state.target_vote;
    NoHubertState.neutral_vote = state.neutral_vote;
    NoHubertState.surprise_vote = state.surprise_vote;
    NoHubertState.happy_vote = state.happy_vote;
    NoHubertState.angry_vote = state.angry_vote;
    NoHubertState.sad_vote = state.sad_vote;
  }

  const fair_state = localStorage.getItem('q_fair_state');
  if (fair_state) {
    const state: FairVoteState = JSON.parse(fair_state);
    FairState.vote = state.vote;
    FairState.target_vote = state.target_vote;
    FairState.neutral_vote = state.neutral_vote;
    FairState.surprise_vote = state.surprise_vote;
    FairState.happy_vote = state.happy_vote;
    FairState.angry_vote = state.angry_vote;
    FairState.sad_vote = state.sad_vote;
  }
  PROGRESS.done = getDoneTasks();
}

export const HubertState: State = $state({
  vote: 0,
  neutral_vote: 0,
  target_vote: 0,
  surprise_vote: 0,
  happy_vote: 0,
  angry_vote: 0,
  sad_vote: 0,
  score: []
});

export const FairState: FairVoteState = $state({
  vote: 0,
  neutral_vote: 0,
  target_vote: 0,
  surprise_vote: 0,
  happy_vote: 0,
  angry_vote: 0,
  sad_vote: 0
});

export const NoHubertState: State = $state({
  vote: 0,
  neutral_vote: 0,
  target_vote: 0,
  surprise_vote: 0,
  happy_vote: 0,
  angry_vote: 0,
  sad_vote: 0,
  score: []
});

const TASK_UNIT_NUMBER = 50;

export const TaskList = $state({
  surprise: [...Array(TASK_UNIT_NUMBER).keys()],
  happy: [...Array(TASK_UNIT_NUMBER).keys()],
  angry: [...Array(TASK_UNIT_NUMBER).keys()],
  sad: [...Array(TASK_UNIT_NUMBER).keys()]
});

export const ALL_TASKS = TASK_UNIT_NUMBER * 4;

export function getDoneTasks(): number {
  return ALL_TASKS - getResetTasks();
}

export function getResetTasks(): number {
  return (
    TaskList.sad.length + TaskList.surprise.length + TaskList.happy.length + TaskList.angry.length
  );
}

function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export type Model = 'model_1d' | 'model_2d';

export type Emotion = 'surprise' | 'happy' | 'angry' | 'sad';

export type Weight = 'w0.0' | 'w0.3' | 'w0.5' | 'w0.7' | 'w1.0';

export type Result = {
  a_model: Model;
  b_model: Model;
  index: number;
  emotion: Emotion;
};

export function finish_one(emotion: Emotion, index: number) {
  const source_index = TaskList[emotion].indexOf(index);
  if (source_index == -1) {
    return;
  }
  TaskList[emotion].splice(source_index, 1);
}

export const ORIGIN_SAMPLE: string = 'origin_sample.wav';

export function get_wav(model: Model, emotion: Emotion, index: number, weight: Weight): string {
  return `${model}/${emotion}/${weight}/sample_${index}.wav`;
}

export function get_neutral_wav(index: number): string {
  return `origin/source_${index}.wav`;
}

export function is_finished(): boolean {
  return (
    TaskList.sad.length == 0 &&
    TaskList.happy.length == 0 &&
    TaskList.surprise.length == 0 &&
    TaskList.angry.length == 0
  );
}

export function random_result(): Result | undefined {
  if (is_finished()) {
    return undefined;
  }
  while (true) {
    let a_model: Model;
    let b_model: Model;
    const model_rand = getRandomInt(2);
    if (model_rand % 2 == 0) {
      a_model = 'model_2d';
      b_model = 'model_1d';
    } else {
      a_model = 'model_1d';
      b_model = 'model_2d';
    }
    let emotion: Emotion;
    const model_index = getRandomInt(4);
    switch (model_index) {
      case 0:
        emotion = 'surprise';
        break;
      case 1:
        emotion = 'happy';
        break;
      case 2:
        emotion = 'angry';
        break;
      default:
        emotion = 'sad';
        break;
    }
    if (TaskList[emotion].length == 0) {
      continue;
    }
    const index = getRandomInt(TaskList[emotion].length);
    return { a_model, b_model, index: TaskList[emotion][index], emotion };
  }
}
