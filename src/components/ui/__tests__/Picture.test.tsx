import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { topics } from '../../../data/topics';
import { Picture } from '../Picture';

const emojiOf = (word: string) => topics.flatMap((t) => t.vocab).find((v) => v.word === word)!.emoji;

describe('Hình từ vựng', () => {
  it('kitten, puppy, calculator có hình vẽ riêng', () => {
    for (const word of ['kitten', 'puppy', 'calculator']) {
      const { container } = render(<Picture emoji={emojiOf(word)} />);
      expect(container.querySelector('svg'), word).toBeTruthy();
    }
  });

  it('từ khác vẫn hiện emoji', () => {
    const { container } = render(<Picture emoji={emojiOf('broccoli')} />);
    expect(container.textContent).toBe('🥦');
  });
});
