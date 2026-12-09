import { combineReducers, configureStore, Middleware } from '@reduxjs/toolkit';

import pollReducer from '@/slices/pollSlice';
import questionsReducer from '@/slices/questionsSlice';
import routerReducer from '@/slices/routerSlice';
import { loggerMiddleware } from './loggerMiddleware';

const isDebugUrl = new URLSearchParams(window.location.search).get('debug') === 'true';
const ENABLE_LOGGER = import.meta.env.VITE_ENABLE_LOGGER === 'true' || isDebugUrl;

const rootReducer = combineReducers({
  poll: pollReducer,
  questions: questionsReducer,
  router: routerReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const customMiddlewares: Middleware[] = [];
if (ENABLE_LOGGER) {
  customMiddlewares.push(loggerMiddleware);
}

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(customMiddlewares),
});

export type AppDispatch = typeof store.dispatch;
