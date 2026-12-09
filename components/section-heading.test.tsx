import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SectionHeading } from './section-heading'

describe('SectionHeading', () => {
  it('renders the title as a level-2 heading', () => {
    render(<SectionHeading title="Sobre mim" />)

    expect(screen.getByRole('heading', { level: 2, name: 'Sobre mim' })).toBeInTheDocument()
  })
})
