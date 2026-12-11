
import { useState } from "react";
import axios from "axios";
import Button from "../components/Button.jsx";
import { deletePost, getAllPosts } from "../services/blogApi.js";
import { updatePost } from "../services/blogApi.js";

function ApiTest() {
    const endpoint = "https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts";

    const projectId = "fa0f33b9-160d-4433-a9ac-013d6ed9f4d7";
    // const token = "JOUW_JWT_TOKEN";

    const [data, setData] = useState([]);
    const [error, setError] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    async function fetchData() {
        setError(false);

        try {
            const response = await axios.get(endpoint, {
                headers: {
                    "novi-education-project-id": projectId,
                   // "Authorization": `Bearer ${token}`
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


    async function addPost() {
        const newPost = {
            title: "Mijn nieuwe blogpost",
            subtitle: "Een bericht toegevoegd via Axios",
            content: "Dit is de inhoud van mijn nieuwe blogpost. Ik voeg dit bericht toe met een POST-request aan de NOVI Dynamic API.",
            author: "Kadir",
            readTime: 2,
            comments: 0,
            shares: 0
        };

        try {
            const response = await axios.post(endpoint, newPost, {
                headers: {
                    "novi-education-project-id": projectId
                }
            });

            console.log("Blogpost succesvol toegevoegd!");
            console.log(response.data);

        } catch (error) {
            console.error("Er is iets misgegaan:", error.response?.data || error);
        }
    }

    async function handleDeletePost() {
        try {
            await deletePost(24);
            console.log("Blogpost succesvol verwijderd!");
        } catch (error) {
            console.error("Er is iets misgegaan:", error.response?.data || error);
        }
    }

    async function handleGetAllPosts() {
        try {
            const posts = await getAllPosts();
            console.log(posts);
        } catch (error) {
            console.error("Er is iets misgegaan:", error.response?.data || error);
        }
    }

    async function handleUpdatePost() {
        try {
            const posts = await getAllPosts();
            const firstPost = posts[0];

            const updatedPost = {
                ...firstPost,
                subtitle: "Deze subtitle is aangepast met PUT"
            };

            const result = await updatePost(firstPost.id, updatedPost);

            console.log("Blogpost succesvol aangepast!");
            console.log(result);

        } catch (error) {
            console.error("Er is iets misgegaan:", error.response?.data || error);
        }
    }

    return (
        <section>

            <Button onClick={fetchData}>
                Controleer alle blogposts
            </Button>

            <Button onClick={getPostById}>
                Haal blogpost 6 op
            </Button>

            <Button onClick={addPost}>
                Nieuwe blogpost toevoegen
            </Button>

            <Button onClick={handleDeletePost}>
                Verwijder blogpost 23
            </Button>

            <Button onClick={handleGetAllPosts}>
                Haal alle blogposts op
            </Button>

            <Button onClick={handleUpdatePost}>
                Wijzig subtitle van eerste blogpost
            </Button>

            {selectedPost && (
                <article>
                    <h2>{selectedPost.title}</h2>
                    <p>{selectedPost.subtitle}</p>
                    <p>{selectedPost.content}</p>
                </article>
            )}



            {error && (
                <p>Het ophalen van de blogposts is mislukt. Probeer het later opnieuw.</p>
            )}

            {Array.isArray(data) && data.map((post) => (
                <article key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.subtitle}</p>
                </article>
            ))}
        </section>
    );
}

export default ApiTest;
