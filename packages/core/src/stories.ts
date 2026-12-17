export type ControlType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'color'
  | 'radio'

export interface ArgType {
  control: ControlType
  options?: string[]
  description?: string
}