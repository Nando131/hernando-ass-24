"use client";

import { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, message } from "antd";

export default function StudentsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/students");
      const json = await res.json();

      console.log("API RESPONSE:", json);

      if (json?.body?.data && Array.isArray(json.body.data)) {
        setData(json.body.data);
      } else {
        setData([]);
      }

    } catch (err) {
      console.log(err);
      message.error("Failed to load data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const submit = async () => {
    try {
      const values = await form.validateFields();

      await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      message.success("Student added!");

      setOpen(false);
      form.resetFields();
      fetchStudents();
    } catch (err) {
      console.log(err);
      message.error("Failed to add student");
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "NIS", dataIndex: "nis" },
    { title: "Class", dataIndex: "class" },
    { title: "Major", dataIndex: "major" },
  ];

  return (
    <div>
      <h1>Students List</h1>

      <Button type="primary" onClick={() => setOpen(true)}>
        Add Student
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        style={{ marginTop: 20 }}
      />

      <Modal
        open={open}
        title="Add Student"
        onCancel={() => setOpen(false)}
        onOk={submit}
      >
        <Form layout="vertical" form={form}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="nis" label="NIS" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="class" label="Class" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="major" label="Major" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
