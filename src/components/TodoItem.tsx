import React, { useState } from "react";
import type { Todo } from "../types/todo";
import { List, Checkbox, Input, Button, Space } from "antd";
import { DeleteOutlined, EditOutlined, CheckOutlined } from "@ant-design/icons";

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, newText: string) => void;
}

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    if (text.trim()) {
      onUpdate(todo.id, text);
      setIsEditing(false);
    }
  };

  return (
    <List.Item
      actions={[
        isEditing ? (
          <Button
            type="link"
            icon={<CheckOutlined />}
            onClick={handleUpdate}
          />
        ) : (
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => setIsEditing(true)}
          />
        ),
        <Button
          type="link"
          danger
          icon={<DeleteOutlined />}
          onClick={() => onDelete(todo.id)}
        />,
      ]}
    >
      <Space>
        <Checkbox
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <Input
            size="small"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onPressEnter={handleUpdate}
            onBlur={handleUpdate}
          />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.text}
          </span>
        )}
      </Space>
    </List.Item>
  );
};

export default TodoItem;