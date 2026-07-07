import { configureStore } from '@reduxjs/toolkit';
import listsReducer from './testing/features/quizSlice';

//наше хранилище
const store = configureStore({
  //есть поле lists которое управляется listsReducer
  reducer: {
    lists: listsReducer,  // подключаем наш срез под ключом 'lists'
  },
});

// Типы для TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;