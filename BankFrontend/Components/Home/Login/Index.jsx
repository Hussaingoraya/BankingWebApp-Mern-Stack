import { Card } from "antd";
import React from "react";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Flex } from "antd";

export default function LoginPage() {
  const onFinish = (values) => {
    console.log("Received values of form: ", values);
  };
  return (
    <>
      <div className="flex">
        <div className=" w-1/2 hidden md:flex justify-center items-center">
          <img
            src="/login-img.jpg"
            alt="Bank"
            className="w-4/5 object-contain"
          />
        </div>
        <div className="w-full md:w-1/2 flex justify-center items-center min-h-screen p-6 bg-white">
          <Card className="w-full max-w-md shadow-xl rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Bank Login
            </h2>
            <Form
              name="login"
              initialValues={{ remember: true }}
              style={{ maxWidth: 360 }}
              onFinish={onFinish}
              layout="vertical"
            >
              <Form.Item
                name="username"
                label="username"
                rules={[
                  { required: true, message: "Please input your Username!" },
                ]}
              >
                <Input prefix={<UserOutlined />} placeholder="Username" />
              </Form.Item>
              <Form.Item
                name="password"
                label="password"
                rules={[
                  { required: true, message: "Please input your Password!" },
                ]}
              >
                <Input
                  prefix={<LockOutlined />}
                  type="password"
                  placeholder="Password"
                />
              </Form.Item>

              <Form.Item>
                <Button block type="primary" htmlType="submit">
                  Log in
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </>
  );
}
