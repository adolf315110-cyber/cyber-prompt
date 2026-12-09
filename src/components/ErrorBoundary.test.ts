import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ErrorBoundary } from './ErrorBoundary'

describe('ErrorBoundary（渲染期异常兜底）', () => {
  const texts = { title: '界面出错了', body: '数据没丢', reload: '刷新页面', details: '错误详情', reset: '重置本地数据' }

  it('没有异常时正常渲染子内容', () => {
    const html = renderToStaticMarkup(
      createElement(ErrorBoundary, { texts }, createElement('span', null, '正常内容')),
    )
    expect(html).toContain('正常内容')
    expect(html).not.toContain('界面出错了')
  })

  it('异常时进入兜底状态（记住错误）', () => {
    const state = ErrorBoundary.getDerivedStateFromError(new Error('boom'))
    expect(state.error).toBeInstanceOf(Error)
    expect(state.error?.message).toBe('boom')
  })
})
