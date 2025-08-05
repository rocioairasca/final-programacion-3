import React, { useState } from "react";
import { Typography, Layout } from "antd";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import EditPostModal from "./components/EditPostModal";

const { Title } = Typography;
const { Content } = Layout;

function App() {
  // Estado para guardar el post que se esta editando (null si no hay ninguno)
  const [editingPost, setEditingPost] = useState(null);

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Content style={{ padding: "40px 20px", maxWidth: 900, margin: "0 auto" }}>
        
        {/* Título */}
        <Title
          level={2}
          style={{
            textAlign: "center",
            marginBottom: "40px", // espacio debajo del título
          }}
        >
          Final Programación 3
        </Title>

        {/* Componente para crear nuevas publicaciones */}
        <PostForm />

        {/* Lista de posts, recibe la funcion para abrir el modal */}
        <PostList onEdit={(post) => setEditingPost(post)} />

        {/* Si hay un post seleccionado para editar, muestro el modal */}
        {editingPost && (
          <EditPostModal
            post={editingPost}
            onClose={() => setEditingPost(null)}
          />
        )}
      </Content>
    </Layout>
  );
}

export default App;


