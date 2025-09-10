"use client";

import { Form, Input, Button, DatePicker, Radio, Select, message, Card } from "antd";

export default function StudentRegistrationForm() {
  const [form] = Form.useForm();
  const { Option } = Select;

  const onFinish = (values) => {
    console.log("Form Data:", values);
    message.success("🎉 Registration successful!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 500,
          borderRadius: 15,
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          background: "#ffffff",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 20,
            color: "#1a73e8",
            fontWeight: "bold",
          }}
        >
         Student Registration
        </h2>

        <Form form={form} layout="vertical" onFinish={onFinish}>
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          {/* Date of Birth */}
          <Form.Item
            label="Date of Birth"
            name="dob"
            rules={[{ required: true, message: "Please select your date of birth" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          {/* Gender */}
          <Form.Item
            label="Gender"
            name="gender"
            rules={[{ required: true, message: "Please select your gender" }]}
          >
            <Radio.Group>
              <Radio value="Male">Male</Radio>
              <Radio value="Female">Female</Radio>
            </Radio.Group>
          </Form.Item>

          {/* Grade */}
          <Form.Item
            label="Grade"
            name="grade"
            rules={[{ required: true, message: "Please select your grade" }]}
          >
            <Select placeholder="Select grade">
              <Option value="X">X</Option>
              <Option value="XI">XI</Option>
              <Option value="XII">XII</Option>
            </Select>
          </Form.Item>

          {/* Extracurricular */}
          <Form.Item
            label="Extracurricular Activity"
            name="activity"
            rules={[{ required: true, message: "Please select an activity" }]}
          >
            <Select placeholder="Select activity">
              <Option value="Basketball"> Basketball</Option>
              <Option value="Futsal"> Futsal</Option>
              <Option value="Music"> Music</Option>
              <Option value="Flag Raising Team"> Flag Raising Team</Option>
            </Select>
          </Form.Item>

          {/* Submit */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                background: "linear-gradient(90deg, #1a73e8, #4285f4)",
                border: "none",
                height: 45,
                fontWeight: "bold",
                borderRadius: 8,
              }}
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
