import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';

import { Answer } from '@/types/poll';
import { AnswerItem } from './AnswerItem';

const standardAnswer: Answer = {
  id: 1,
  text: 'TypeScript',
  votes: 5,
  media: '',
};

const customAnswer: Answer = {
  id: 2,
  text: '',
  votes: 2,
  media: '',
};

describe('components/QuestionsScreen/AnswerItem', () => {
  // Очищаем тестовый DOM между тестами
  afterEach(cleanup);

  it('отображает текст варианта и вызывает onToggle при клике', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();

    render(
      <AnswerItem
        answer={standardAnswer}
        isRadio={false}
        isSelected={false}
        isMaxReached={false}
        isPollCompleted={false}
        customValue=""
        totalVotes={10}
        onToggle={handleToggle}
        onTextChange={vi.fn()}
      />
    );

    const checkbox = screen.getByRole('checkbox', { name: 'TypeScript' });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(handleToggle).toHaveBeenCalledTimes(1);
    expect(handleToggle).toHaveBeenCalledWith(1, true);
  });

  it('разблокирует поле ввода для "Своего варианта" только когда ответ выбран', async () => {
    const user = userEvent.setup();
    const handleTextChange = vi.fn();

    const { rerender } = render(
      <AnswerItem
        answer={customAnswer}
        isRadio={false}
        isSelected={false}
        isMaxReached={false}
        isPollCompleted={false}
        customValue=""
        totalVotes={10}
        onToggle={vi.fn()}
        onTextChange={handleTextChange}
      />
    );

    const input = screen.getByPlaceholderText('Введите свой вариант ответа');
    expect(input).toBeDisabled();

    // Перерисовываем компонент в выбранном состоянии (isSelected = true)
    rerender(
      <AnswerItem
        answer={customAnswer}
        isRadio={false}
        isSelected={true}
        isMaxReached={false}
        isPollCompleted={false}
        customValue=""
        totalVotes={10}
        onToggle={vi.fn()}
        onTextChange={handleTextChange}
      />
    );

    expect(input).toBeEnabled();
    await user.type(input, 'Go');
    expect(handleTextChange).toHaveBeenCalled();
  });

  it('блокирует выбор и показывает статистику голосов после завершения опроса', () => {
    render(
      <AnswerItem
        answer={standardAnswer}
        isRadio={true}
        isSelected={true}
        isMaxReached={false}
        isPollCompleted={true}
        customValue=""
        totalVotes={10}
        onToggle={vi.fn()}
        onTextChange={vi.fn()}
      />
    );

    expect(screen.getByRole('radio', { name: 'TypeScript' })).toBeDisabled();
    expect(screen.getByText('5 голосов')).toBeInTheDocument();
  });
});
