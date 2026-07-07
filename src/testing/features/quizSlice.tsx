import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface ListsState {
  lists: string[][]; // хранит перемещаемые элементы каждого списка ответов
}

//начальное состояние
const initialState: ListsState = {
   lists: [],
};

//тут передаем имя среза-list, initialState - начальное состояние
//объект с редюсерами как менять состояние там зраняться функции которые меняют наше хранилище
const listsSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    //первый редьюсер
    //action.payload - данные которые передает dispatch
    // payload именовании свойства, содержащего фактические данные в объекте действия Redux.
    addList: (state, action: PayloadAction<{index: number; items: string[]}>) => {
      const { index, items } = action.payload;
      state.lists[index] = items; 
    },
    //второй редьюсер который переставляет значения
    setDraggedItems: (state, action: PayloadAction<{ index: number; items: string[] }>) => {
        const { index, items } = action.payload;
        if (index >= 0 && index < state.lists.length) {
           state.lists[index] = items; // обновляем конкретный список
        }
    },
    // сброс всех списков для кнопки "Начать снова"
    resetLists: (state) => {
      state.lists = [];
    },
  },
});

// Экспортируем действия и редьюсер
export const { addList, setDraggedItems, resetLists } = listsSlice.actions;
export default listsSlice.reducer;