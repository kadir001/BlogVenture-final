
import { useState } from "react";
import axios from "axios";

function ApiTest() {
    const endpoint = "https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts";

    const projectId = "fa0f33b9-160d-4433-a9ac-013d6ed9f4d7";
    const token = "JOUW_JWT_TOKEN";

    const [data, setData] = useState([]);
    const [error, setError] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    async function fetchData() {
        setError(false);

        try {
            const response = await axios.get(endpoint, {
                headers: {
                    "novi-education-project-id": projectId,
                    "Authorization": `Bearer ${token}`
                }
            });

            setData(response.data);

        } catch (error) {
            console.error(error);
            setError(true);
        }
    }


    async function getPostById() {
        try {
            const response = await axios.get(`${endpoint}/6`, {
                headers: {
                    "novi-education-project-id": projectId
                }
            });

            console.log(response.data);
            setSelectedPost(response.data);

        } catch (error) {
            console.error("Er is iets misgegaan:", error.response?.data || error);
        }
    }


    return (
        <section>
            <button onClick={fetchData}>
                Haal alle posts op
            </button>
            <button onClick={getPostById}>
                Haal blogpost 6 op
            </button>
            {selectedPost && (
                <article>
                    <h2>{selectedPost.title}</h2>
                    <p>{selectedPost.subtitle}</p>
                    <p>{selectedPost.content}</p>
                </article>
            )}
            {error && (
                <p>Er is iets misgegaan bij het ophalen.</p>
            )}

            {data.map((post) => (
                <article key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.subtitle}</p>
                </article>
            ))}
        </section>
    );
}

export default ApiTest;
