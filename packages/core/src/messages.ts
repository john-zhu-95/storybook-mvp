export interface UpdateArgsMessage {
    type: 'UPDATE_ARGS'
    storyId: string
    args: Record<string, unknown>
  }
  
  export type ManagerToPreviewMessage =
  | UpdateArgsMessage
  | UpdatePreviewStyleMessage
  | UpdateGlobalsMessage

  export interface PreviewReadyMessage {
    type: 'PREVIEW_READY'
  }

  export interface ComponentEventMessage {
    type: 'COMPONENT_EVENT'
    storyId: string
    eventName: string
  }

  export interface UpdatePreviewStyleMessage {
    type: 'UPDATE_PREVIEW_STYLE'
    background: string
  }

  export interface UpdateGlobalsMessage {
    type: 'UPDATE_GLOBALS'
    theme: 'light' | 'dark'
  }
  
  export type PreviewToManagerMessage =
    | PreviewReadyMessage
    | ComponentEventMessage
  