import Texts from "#lib/assets/synthesis2.txt?raw"

export const Documents: string[] = Texts.split('\n')

// NOTE: prefer left or right
export type State = {
  vote: number,
  score: number[]
}

export const PROGRESS = $state({
  done : 0
});

export function resetTasks() {
  PROGRESS.done = getDoneTasks();
}

export const HubertState: State = $state({
  vote: 0,
  score: []
})
export const NoHubertState: State = $state({
  vote: 0,
  score: []
})

export const TaskList = $state({
  "surprise": [...Array(50).keys()],
  "happy": [...Array(50).keys()],
  "angry": [...Array(50).keys()],
  "sad": [...Array(50).keys()],
})

export const ALL_TASKS = 50 * 4;

export function getDoneTasks(): number {
  return ALL_TASKS - getResetTasks()
}

export function getResetTasks(): number {
  return TaskList.sad.length + TaskList.surprise.length + TaskList.happy.length + TaskList.angry.length
}

function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export type Model = "model_1d" | "model_2d"

export type Emotion = "surprise" | "happy" | "angry" | "sad"

export type Weight = "w0.0" | "w0.3" | "w0.5" | "w0.7" | "w1.0"

export type Result = {
  a_model: Model,
  b_model: Model,
  index: number,
  emotion: Emotion
}

export function finish_one(emotion: Emotion, index: number) {
  const source_index = TaskList[emotion].indexOf(index)
  if (source_index == -1) {
    return
  }
  TaskList[emotion].splice(source_index, 1)
}

export const ORIGIN_SAMPLE : string = "origin_sample.wav"

export function get_wav(model: Model, emotion: Emotion, index: number, weight: Weight): string {
  return `${model}/${emotion}/${weight}/sample_${index}.wav`
}

export function is_finished(): boolean {
  return TaskList.sad.length == 0
    && TaskList.happy.length == 0
    && TaskList.surprise.length == 0
    && TaskList.angry.length == 0
}

export function random_result(): Result | undefined {
  if (is_finished()) {
    return undefined
  }
  while (true) {
    let a_model: Model;
    let b_model: Model;
    const model_rand = getRandomInt(2)
    if (model_rand % 2 == 0) {
      a_model = "model_2d"
      b_model = "model_1d"
    } else {
      a_model = "model_1d"
      b_model = "model_2d"
    }
    let emotion: Emotion
    const model_index = getRandomInt(4)
    switch (model_index) {
      case 0:
        emotion = "surprise"
        break;
      case 1:
        emotion = "happy"
        break;
      case 2:
        emotion = "angry"
        break;
      default:
        emotion = "sad"
        break;
    }
    if (TaskList[emotion].length == 0) {
      continue;
    }
    const index = getRandomInt(TaskList[emotion].length)
    if (TaskList[emotion].indexOf(index) != -1) {
      return { a_model, b_model, index, emotion }
    }
  }
}
