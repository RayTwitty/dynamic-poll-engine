import { isAction, Middleware } from '@reduxjs/toolkit';

import type { RootState } from './store';

export const loggerMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  // Проверяем, является ли action стандартным объектом с полем type
  if (!isAction(action)) {
    return next(action);
  }

  const timestamp = new Date().toLocaleTimeString();
  const prevState = store.getState();

  console.groupCollapsed(
    `%caction %c${action.type} %c@ ${timestamp}`,
    'color: #9E9E9E; font-weight: lighter;', // action
    'color: #03A9F4; font-weight: bold;', // action.type
    'color: #9E9E9E; font-weight: lighter;' // timestamp
  );

  console.log('%cprev state', 'color: #9E9E9E; font-weight: bold;', prevState);
  console.log('%caction    ', 'color: #03A9F4; font-weight: bold;', action);

  const result = next(action);
  const nextState = store.getState();

  console.log('%cnext state', 'color: #4CAF50; font-weight: bold;', nextState);
  console.groupEnd();

  return result;
};
