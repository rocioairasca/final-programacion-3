import React, {useState} from "react";
import { Form, Input, Button, Card, Alert } from "antd";
import { createPost } from "../api";

const PostForm = () => {
    // instancia del form de AntD, y alertas
    const [form] = Form.useForm();
    const [success, setSuccess] = useState(false);

    // handle q se carga cuando enviamos el form
    const handleSubmit = async (values) => {
        try {
            await createPost(values.title, values.body); // llamo a la API para crear el post
            setSuccess(true); // muestro alerta de exito
            
            form.resetFields(); // limpio el form
            setTimeout(() => setSuccess(false), 3000); // muestro la alerta 3seg

        } catch {
            alert("Error al crear la publicación");
        }
    };

    return (
        <Card title="Crear nueva publicación" style={{ marginBottom: 20 }}>
            {success && (
                <Alert
                message="Post creado correctamente!"
                type="success"
                showIcon
                style={{ marginBottom: 16 }}
                />
            )}
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
            >
                <Form.Item
                    label="Título"
                    name="title"
                    rules={[{ required: true, message: "Por favor ingresa un título" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Contenido"
                    name="body"
                    rules={[{ required: true, message: "Por favor ingresa el contenido" }]}
                >
                    <Input.TextArea rows={4} />
                </Form.Item>

                    <Form.Item style={{ textAlign: "right" }}>
                    <Button type="primary" htmlType="submit" style={{ width: "30%" }}>
                        Crear
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default PostForm;
