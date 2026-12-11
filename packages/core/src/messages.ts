export interface UpdateArgsMessage {
    type: 'UPDATE_ARGS'
    storyId: string
    args: Record<string, unknown>
  }
  
  export type ManagerToPreviewMessage =
  | UpdateArgsMessage
  | UpdatePreviewStyleMessage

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
  
  export type PreviewToManagerMessage =
    | PreviewReadyMessage
    | ComponentEventMessage
  