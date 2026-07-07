import { FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import type { tTasks } from '../quizData';
import { addList, setDraggedItems } from './quizSlice';

interface ComponentProps {
  tasks: tTasks;
  index: number;
}

function SingleChoice({ tasks, index }: ComponentProps) {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState('');
  
  const options = tasks.map((item) => item.question);

  useEffect(() => {
    dispatch(addList({ index: index, items: [] }));
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelected(value);
    // Сохраняем выбранный вариант в Redux
    dispatch(setDraggedItems({ index: index, items: [value] }));
  };

  return (
    <FormControl>
      <RadioGroup value={selected} onChange={handleChange}>
        {options.map((option, idx) => (
          <FormControlLabel key={idx} value={option} control={<Radio />} label={option} />
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default SingleChoice;