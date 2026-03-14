import { ModelProviderEnum, ModelProviderType } from '../../types'
import { defineProvider } from '../registry'
import MiniMax from './models/minimax'

export const minimaxProvider = defineProvider({
  id: ModelProviderEnum.MiniMax,
  name: 'MiniMax',
  type: ModelProviderType.OpenAI,
  urls: {
    website: 'https://www.minimaxi.com/',
    apiKey: 'https://platform.minimax.io/user-center/basic-information/interface-key',
    docs: 'https://platform.minimax.io/docs',
  },
  defaultSettings: {
    apiHost: 'https://api.minimax.io/v1',
    models: [
      {
        modelId: 'MiniMax-M2.5',
        contextWindow: 204_800,
        maxOutput: 192_000,
        capabilities: ['tool_use'],
      },
      {
        modelId: 'MiniMax-M2.5-highspeed',
        contextWindow: 204_800,
        maxOutput: 192_000,
        capabilities: ['tool_use'],
      },
    ],
  },
  createModel: (config) => {
    return new MiniMax(
      {
        apiKey: config.providerSetting.apiKey || '',
        model: config.model,
        temperature: config.settings.temperature,
        topP: config.settings.topP,
        maxOutputTokens: config.settings.maxTokens,
        stream: config.settings.stream,
      },
      config.dependencies
    )
  },
  getDisplayName: (modelId, providerSettings) => {
    return `MiniMax API (${providerSettings?.models?.find((m) => m.modelId === modelId)?.nickname || modelId})`
  },
})
