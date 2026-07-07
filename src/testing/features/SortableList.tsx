import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import List from '@mui/material/List';
import { SortableItem } from '../components/SortableItem';
import { useDispatch, useSelector } from 'react-redux';
import { setDraggedItems } from './quizSlice';
import type { RootState } from '../../store';

//тута принимаем массив строк которые я получаю из Matching/Sorting когда рандомно их засунул в массив
interface ComponentProps {
  index: number;
  answers: string[];
}

//draggedItems - нынешний порядок элементов
//начальное значение массив из пропса который я передал
function SortableList({ answers, index }: ComponentProps) {
  const dispatch = useDispatch();

  // Читаем текущий порядок из Redux. Если нет — используем начальные answers
  const arr = useSelector((state: RootState) => state.lists.lists[index]);
  const draggedItems = arr || answers;

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = draggedItems.indexOf(active.id);
      const newIndex = draggedItems.indexOf(over.id);
      const newList = arrayMove(draggedItems, oldIndex, newIndex);

      // Отправляем новый порядок в Redux
      dispatch(setDraggedItems({ index: index, items: newList }));
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={draggedItems} strategy={verticalListSortingStrategy}>
        <List>
          {draggedItems.map((item) => (
            <SortableItem key={item} item={item} />
          ))}
        </List>
      </SortableContext>
    </DndContext>
  );
}

export default SortableList;