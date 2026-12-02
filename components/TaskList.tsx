import { FlatList } from 'react-native';
import { Task } from '../types/Task';
import Row from './Row';

interface TaskListProps {
  tasks: Task[]
  toggleTask: (id: number) => void
  removeTask: (id: number) => void
}

export default function TaskList({ tasks, toggleTask, removeTask }: TaskListProps) {
  return (
    <FlatList<Task>
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Row item={item} toggleTask={toggleTask} removeTask={removeTask} />
      )}
    />
  );
}