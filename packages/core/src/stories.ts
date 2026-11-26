export type ControlType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'color'

export interface ArgType {
  control: ControlType
  options?: string[]
  description?: string
}