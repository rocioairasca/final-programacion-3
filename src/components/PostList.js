import React, { useState, useEffect } from "react";
import { Table, Input, Button } from "antd";
import { getPosts } from "../api";
import { EditOutlined } from "@ant-design/icons";

const PostList = ({ onEdit }) => {

    // estado con todos los posts, filtro y la carga para esperar los datos
    const [posts, setPosts] = useState([]);
    const [filter, setFilter] = useState("");
    const [loading, setLoading] = useState(true);

    // busco los posts apenas se carga el componente
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getPosts(); // pido los datos a la API
                setPosts(data); // los guardo aca

            } catch (error) {
                console.error(error);
                
            } finally {
                setLoading(false); // no muestro mas el loading
            }
        };

        fetchData();
    }, []);

    // filtro los posts por titulo o contenido
    const filteredPosts = posts.filter(
        (p) =>
        p.title.toLowerCase().includes(filter.toLowerCase()) ||
        p.body.toLowerCase().includes(filter.toLowerCase())
    );

    // aca defino las columnas de la tabla para mostrar
    const columns = [
        {
            title: "Título",
            dataIndex: "title",
            key: "title"
        },
        {
            title: "Contenido",
            dataIndex: "body",
            key: "body"
        },
        {
            title: "Acciones",
            key: "action",
            render: (_, record) => (
                <Button
                    icon={<EditOutlined />}
                    type="primary"
                    onClick={() => onEdit(record)}
                >
                    Editar
                </Button>
            )
        }
    ];

    return (
        <div>
            {/* Buscador para filtrar posts */}
            <Input
                placeholder="Filtrar por título o contenido"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{ marginBottom: 16,  width: "100%"}}
            />
            
            {/* Tabla con los posts filtrados */}
            <Table
                columns={columns}
                dataSource={filteredPosts}
                rowKey="id"
                loading={loading}
                pagination={{
                    pageSize: 5,
                    showSizeChanger: false,
                    position: ["bottomCenter"]
                }}
            />
        </div>
    );
};

export default PostList;