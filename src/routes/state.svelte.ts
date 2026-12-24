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
  similarity_score: number[];
  narutral_score: number[];
};

export type FairVoteState = Omit<State, 'similarity_score' | 'narutral_score'>;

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

function removeAllCache() {
  localStorage.removeItem('q_tasklist');
  localStorage.removeItem('q_hubert_state');
  localStorage.removeItem('q_nohubert_state');
  localStorage.removeItem('q_fair_state');
  localStorage.removeItem('q_agreement');
  PROGRESS.done = 0;
}

export function resetTasks() {
  removeAllCache();
  initTasks();
}

export function updateTasks() {
  localStorage.setItem('q_tasklist', JSON.stringify(TaskList));
  localStorage.setItem('q_hubert_state', JSON.stringify(HubertState));
  localStorage.setItem('q_nohubert_state', JSON.stringify(NoHubertState));
  localStorage.setItem('q_fair_state', JSON.stringify(FairState));
  PROGRESS.done = getDoneTasks();
}

/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
function safe_parse<T>(key: string, obj: T) {
  const ob_cache = localStorage.getItem(key);
  if (!ob_cache) {
    // it means it does not cached, so it is fine
    return true;
  }

  let unknown_cache;
  try {
    unknown_cache = JSON.parse(ob_cache);
  } catch (_) {
    return false;
  }
  const check_key = (key: keyof T) => {
    if (unknown_cache[key] == undefined) {
      return false;
    }
    if (typeof unknown_cache[key] != typeof obj[key]) {
      return false;
    }
    return true;
  };

  const cache_key = (key: keyof T) => {
    if (unknown_cache[key] == undefined) {
      return;
    }
    if (typeof unknown_cache[key] != typeof obj[key]) {
      return;
    }
    obj[key] = unknown_cache[key];
  };

  for (const ky in obj) {
    if (!check_key(ky)) {
      return false;
    }
  }

  for (const ky in obj) {
    cache_key(ky);
  }
  return true;
}

export function initTasks() {
  if (!safe_parse('q_reject', REJECT)) {
    removeAllCache();
    return;
  }
  if (!safe_parse('q_agreement', AGREE)) {
    removeAllCache();
    return;
  }
  if (!safe_parse('q_tasklist', TaskList)) {
    removeAllCache();
    return;
  }
  if (!safe_parse('q_hubert_state', HubertState)) {
    removeAllCache();
    return;
  }
  if (!safe_parse('q_nohubert_state', NoHubertState)) {
    removeAllCache();
    return;
  }
  if (!safe_parse('q_fair_state', FairState)) {
    removeAllCache();
    return;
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
  similarity_score: [],
  narutral_score: []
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
  similarity_score: [],
  narutral_score: []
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
