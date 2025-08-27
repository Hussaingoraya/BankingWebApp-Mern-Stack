import React, { useEffect, useState } from "react";
import AdminLayout from "../../Layout/AdminLayout";
import {
  Card,
  Form,
  Input,
  Table,
  Avatar,
  Space,
  Button,
  Popconfirm,
  message,
} from "antd";
const { Item } = Form;
import {
  LockOutlined,
  UserOutlined,
  UploadOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
const { TextArea } = Input;
import axios from "axios";
import { toast } from "react-toastify";

export default function NewEmployee() {
  const Url = "http://localhost:8080/api/employees";
  const [data, setData] = useState([]);
  const [form] = Form.useForm();
  const [file, setFile] = useState(null); // hold file state

  // ✅ Fetch Employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get(Url);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      toast.error("Something went wrong while fetching!");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ✅ Submit form
  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("fullname", values.fullname);
      formData.append("mobile", values.mobile);
      formData.append("email", values.email);
      formData.append("password", values.password);
      formData.append("address", values.address);
      formData.append("isActive", values.isActive ? "true" : "false");

      if (file) {
        formData.append("profileImage", file); // must match multer key
      }

      const res = await axios.post(Url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Employee added successfully! ✅");
      form.resetFields();
      setFile(null);
      fetchEmployees();
      console.log("Response", res.data);
    } catch (error) {
      console.error("Error posting employee:", error);
      toast.error("Something went wrong while adding employee!");
    }
  };
  // Handle active employee
  const handleToggleActive = async (id, newStatus) => {
    try {
      await axios.put(`${Url}/${id}`, { isActive: newStatus });
      message.success(`Employee is now ${newStatus ? "Active" : "Inactive"}`);
      fetchEmployees(); // refresh list
    } catch (error) {
      message.error("Failed to update status");
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${Url}/${id}`);
      toast.success("Employee Deleted !");
      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
      toast.error("Failed to delete employee ❌");
    }
  };

  // ✅ Table Columns
  const columns = [
    {
      title: "Profile",
      dataIndex: "profile",
      key: "profile",
      render: (profile) => (
        <Avatar
          src={`http://localhost:8080${profile}`}
          alt="Employee"
          size={50}
        />
      ),
    },
    { title: "Full Name", dataIndex: "fullname", key: "fullname" },
    { title: "Mobile", dataIndex: "mobile", key: "mobile" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Password", dataIndex: "password", key: "password" },
    { title: "Address", dataIndex: "address", key: "address" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Popconfirm
            title={
              record.isActive ? "Deactivate Employee" : "Activate Employee"
            }
            description={`Are you sure you want to ${
              record.isActive ? "deactivate" : "activate"
            } this employee?`}
            okText="Yes"
            cancelText="No"
            onConfirm={() =>
              handleToggleActive(
                record._id,
                !record.isActive,
                toast.success("status changed")
              )
            }
            onCancel={() => {
              toast.info("No changes occurred");
            }}
          >
            <Button
              type="text"
              icon={
                record.isActive ? <EyeOutlined /> : <EyeInvisibleOutlined />
              }
              style={{
                backgroundColor: record.isActive ? "#e6fffb" : "#fff1f0", 
                borderRadius: "50%", 
                padding: "8px",
              }}
            />
          </Popconfirm>

          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => console.log("Edit:", record)}
          />
          <Popconfirm
            title="Delete Employee"
            description="Are you sure you want to delete this employee?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDelete(record._id)} // ✅ move delete here
            onCancel={() => {
              toast.info("No changes occurred");
            }}
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {/* Add Employee Form */}
        <Card title="Add New Employee" className="col-span-1">
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            {/* Profile Upload */}
            <Item
              label="Profile"
              name="profile"
              rules={[
                {
                  required: true,
                  message: "Please upload a profile picture!",
                },
              ]}
            >
              <Input
                prefix={<UploadOutlined />}
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </Item>

            {/* Full Name + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              <Item
                label="Full Name"
                name="fullname"
                rules={[{ required: true, message: "Please input full name!" }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Full Name" />
              </Item>

              <Item
                label="Mobile"
                name="mobile"
                rules={[
                  { required: true, message: "Please input mobile number!" },
                ]}
              >
                <Input type="number" placeholder="Mobile" />
              </Item>
            </div>

            {/* Email + Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              <Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please input email!" },
                  { type: "email", message: "Invalid email!" },
                ]}
              >
                <Input type="email" placeholder="Email" />
              </Item>

              <Item
                label="Password"
                name="password"
                rules={[{ required: true, message: "Please input password!" }]}
              >
                <Input prefix={<LockOutlined />} type="password" />
              </Item>
            </div>

            {/* Address */}
            <Item
              label="Address / Notes"
              name="address"
              rules={[{ required: true, message: "Please input address!" }]}
            >
              <TextArea rows={4} placeholder="Enter address or notes" />
            </Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Employee List */}
        <Card title="Employee List" className="col-span-2">
          <Table
            columns={columns}
            dataSource={data}
            rowKey="_id"
            pagination={{ pageSize: 5 }}
            bordered
            scroll={{ x: "max-content" }}
          />
        </Card>
      </div>
    </AdminLayout>
  );
}
