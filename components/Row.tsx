import { Text, Pressable, StyleSheet } from 'react-native'
import { Task } from '../types/Task'

interface TodoRowProps {
  item: Task
  toggleTask: (id: number) => void
  removeTask: (id: number) => void
}

export default function Row({ item, toggleTask, removeTask }: TodoRowProps) {
  return (
    <Pressable
      style={styles.todoRow}
      onPress={() => toggleTask(item.id)}
      onLongPress={() => removeTask(item.id)}
    >
      <Text style={[styles.todoText, item.completed ? styles.done : null]}>
        {item.text}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  todoRow: {
    flexDirection: 'row',
    padding: 4,
    margin: 4,
  },
  todoText: {
    flex: 1,
    fontSize: 20,
  },
  done: {
    textDecorationLine: 'line-through',
  },
});