export type ControlType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'color'
  | 'radio'
  | 'range'
  | 'date'
  | 'check'
  | 'object'

export interface ArgType {
  control: ControlType
  options?: string[]
  description?: string
  min?: number
  max?: number
  step?: number
}