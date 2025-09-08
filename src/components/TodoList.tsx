import React, { useState, useEffect } from "react";
import { Card, List, Typography } from "antd";
import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

const { Title } = Typography;

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const updateTodo = (id: number, newText: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  return (
    <Card
      title={<Title level={3} style={{ color: "#fff", margin: 0 }}>Todo List</Title>}
      style={{
        maxWidth: 400,
        margin: "50px auto",
        background: "#c08086ff",
        color: "#fff",
      }}
      headStyle={{ background: "#ef5366" }}
    >
      <List
        dataSource={todos}
        renderItem={(todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        )}
      />
      <TodoForm onAdd={addTodo} />
    </Card>
  );
};

export default TodoList;