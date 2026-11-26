export interface UpdateArgsMessage {
    type: 'UPDATE_ARGS'
    storyId: string
    args: Record<string, unknown>
  }
  
  export type ManagerToPreviewMessage = UpdateArgsMessage

  export interface PreviewReadyMessage {
    type: 'PREVIEW_READY'
  }
  
  export type PreviewToManagerMessage = PreviewReadyMessage