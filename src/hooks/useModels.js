// Internal Components
import { MODEL_KINDS, STARTING_MODELS } from '../utils/f1Models'

// The saved models of one kind (cars or helmets), and the ways to change them.
export function useModels(kindId, modelsData, setModelsData) {
  function setModels(update) {
    setModelsData(prev => ({ ...prev, [kindId]: update(prev?.[kindId] || STARTING_MODELS[kindId]) }))
  }

  function deleteModel(id) {
    if (window.confirm(MODEL_KINDS[kindId].deletePrompt)) setModels(prev => prev.filter(m => m.id !== id))
  }

  return { models: modelsData?.[kindId] || STARTING_MODELS[kindId], setModels, deleteModel }
}
