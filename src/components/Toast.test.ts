import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

describe('Toast 组件', () => {
  it('有消息时渲染 toast 容器与消息文本', () => {
    const html = renderToStaticMarkup(createElement(Toast, { message: '已插入：先划信任边界' }))
    expect(html).toContain('class="toast"')
    expect(html).toContain('已插入：先划信任边界')
    expect(html).toContain('role="status"')
  })

  it('无消息时不渲染任何内容', () => {
    expect(renderToStaticMarkup(createElement(Toast, { message: null }))).toBe('')
  })

  it('空字符串也不渲染', () => {
    expect(renderToStaticMarkup(createElement(Toast, { message: '' }))).toBe('')
  })
})
