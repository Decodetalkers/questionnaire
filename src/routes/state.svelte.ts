// NOTE: prefer left or right
export type State = {
  vote: number,
  score: number[]
}

export const HubertState: State = $state({
  vote: 0,
  score: []
})
export const NoHubertState: State = $state({
  vote: 0,
  score: []
})

export const HubertList = $state({
  "surprise": [...Array(50).keys()],
  "happy": [...Array(50).keys()],
  "angry": [...Array(50).keys()],
  "sad": [...Array(50).keys()],
})

export const NoHubertList = $state({
  "surprise": [...Array(50).keys()],
  "happy": [...Array(50).keys()],
  "angry": [...Array(50).keys()],
  "sad": [...Array(50).keys()],
})

function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export type Model = "model_1d" | "model_2d"

export type Emotion = "surprise" | "happy" | "angry" | "sad"

export type Weight = "w0.0" | "w0.3" | "w0.5" | "w0.7" | "w1.0"

export type Result = {
  model: Model,
  index: number,
  emotion: Emotion
}

export function finish_one(model: Model, emotion: Emotion, index: number) {
  let list
  if (model == "model_2d") {
    list = HubertList
  } else {
    list = NoHubertList
  }
  const source_index = list[emotion].indexOf(index)
  if (source_index == -1) {
    return
  }
  list[emotion].splice(source_index, 1)
}

export function get_wav({ model, emotion, index }: Result, weight: Weight): string {
  return `${model}/${emotion}/${weight}/sample_${index}.wav`
}

export function is_finished(): boolean {
  return HubertList.sad.length == 0
    && HubertList.happy.length == 0
    && HubertList.surprise.length == 0
    && HubertList.angry.length == 0
    && NoHubertList.sad.length == 0
    && NoHubertList.happy.length == 0
    && NoHubertList.surprise.length == 0
    && NoHubertList.angry.length == 0
}

export function random_result(): Result | undefined {
  if (is_finished()) {
    return undefined
  }
  while (true) {
    let list
    let model: Model;
    const model_rand = getRandomInt(2)
    if (model_rand % 2 == 0) {
      model = "model_2d"
      list = HubertList
    } else {
      model = "model_1d"
      list = NoHubertList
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
    if (list[emotion].length == 0) {
      continue;
    }
    const index = getRandomInt(list[emotion].length)
    if (list[emotion].indexOf(index) != -1) {
      return { model, index, emotion }
    }
  }
}
// First we should let users to hear if our result has already keep the features of the people
// Next, let them vote which is better.
// The problem is how should the database be?
// We need a database
