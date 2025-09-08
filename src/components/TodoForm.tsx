import React, { useState } from "react";
import { Input, Button, Space } from "antd";

interface Props {
  onAdd: (text: string) => void;
}

const TodoForm: React.FC<Props> = ({ onAdd }) => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <Space style={{ marginTop: 16 }}>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add to the todo list"
        onPressEnter={handleSubmit}
      />
      <Button type="primary" onClick={handleSubmit}>
        Add Item
      </Button>
    </Space>
  );
};

export default TodoForm;