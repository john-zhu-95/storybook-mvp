export type ControlType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'color'
  | 'radio'
  | 'range'

export interface ArgType {
  control: ControlType
  options?: string[]
  description?: string
  min?: number
  max?: number
  step?: number
}