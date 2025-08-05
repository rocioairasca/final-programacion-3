import React, { useState } from "react";
import { Modal, Form, Input, Alert } from "antd";
import { updatePost } from "../api";

const EditPostModal = ({ post, onClose }) => {
    // creo una instancia de formulario de AntD y un estado para manejar alertas
    const [form] = Form.useForm();
    const [success, setSuccess] = useState(false);

    //este handle se ejecuta cuando guardo los cambios
    const handleUpdate = async (values) => {
        try {
            await updatePost(post.id, values.title, values.body); // llamo a la API para guardar los cambios
            setSuccess(true);// muestro un exito

            setTimeout(() => setSuccess(false), 3000); //oculto el msj desp de 3 seg
            setTimeout(() => onClose(), 3000); // oculto el modal desp de 3 seg

        } catch {
            alert("Error al actualizar el post"); // en caso de error muestro esto
        }
    };

  return (
    <Modal
      title="Editar publicación"
      open={!!post}
      onCancel={onClose}
      onOk={() => form.submit()}
      okText="Guardar"
      cancelText="Cancelar"
    >
        {success && (
            <Alert
            message=" Post actualizado correctamente"
            type="success"
            showIcon
            style={{ marginBottom: 16 }}
            />
        )}
      <Form
        form={form}
        layout="vertical"
        initialValues={{ title: post?.title, body: post?.body }}
        onFinish={handleUpdate}
      >
        <Form.Item
          label="Título"
          name="title"
          rules={[{ required: true, message: "Ingresa un título" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Contenido"
          name="body"
          rules={[{ required: true, message: "Ingresa el contenido" }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditPostModal;

