import { useRef } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Trash2, Calendar } from 'lucide-react';
import { useFormik } from 'formik';
import './TodoList.css';

const TodoList = () => {
  const tasks = useLiveQuery(() => db.tasks.toArray());
  const dateInputRef = useRef<HTMLInputElement>(null);

  const formik = useFormik({
    initialValues: {
      description: '',
      deadline: '',
    },
    onSubmit: async (values, { resetForm }) => {
      if (!values.description.trim() || !values.deadline) return;

      await db.tasks.add({
        description: values.description,
        deadline: values.deadline,
      });

      resetForm();
    },
  });

  const deleteTask = async (id?: number) => {
    if (id) await db.tasks.delete(id);
  };

  const getStatusColor = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Force local time interpretation by appending T00:00:00
    const target = new Date(dateStr + 'T00:00:00');
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0) return '#ff4d4f'; // Red
    if (diff <= 3) return '#ffa940'; // Orange
    if (diff <= 7) return '#ffec3d'; // Yellow
    return '#d9d9d9'; // Gray/Default
  };

  return (
    <div className="todo-container">
      <header className="todo-header">
        <h1>To-Do List</h1>
      </header>

      <form className="input-row" onSubmit={formik.handleSubmit}>
        <input
          id="description"
          name="description"
          type="text"
          placeholder="Task"
          value={formik.values.description}
          onChange={formik.handleChange}
          className="task-input"
        />
        <div className="date-wrapper">
          <input
            ref={dateInputRef}
            id="deadline"
            name="deadline"
            type="date"
            value={formik.values.deadline}
            onChange={formik.handleChange}
            className="date-input"
            style={{ cursor: 'pointer' }}
            onClick={() => dateInputRef.current?.showPicker()}
          />
          <Calendar
            size={18}
            className="calendar-icon"
            style={{ pointerEvents: 'auto', cursor: 'pointer' }}
            onClick={() => dateInputRef.current?.showPicker()}
          />
        </div>
        <button type="submit" className="add-button">
          Add
        </button>
      </form>

      <div className="task-list">
        {tasks?.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).map((task) => (
          <div key={task.id} className="task-item">
            <div
              className="status-dot"
              style={{ backgroundColor: getStatusColor(task.deadline) }}
            />
            <div className="task-info">
              <span className="task-desc">{task.description}</span>
              <span className="task-date">
                {new Date(task.deadline + 'T00:00:00').toLocaleDateString()}
              </span>
            </div>
            <button onClick={() => deleteTask(task.id)} className="delete-button">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default TodoList;
