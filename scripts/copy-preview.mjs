import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const source = resolve('apps/preview/dist')
const target = resolve('apps/manager/dist/preview')

rmSync(target, {
  recursive: true,
  force: true,
})

mkdirSync(target, {
  recursive: true,
})

cpSync(source, target, {
  recursive: true,
})

console.log(`Preview copied to ${target}`)