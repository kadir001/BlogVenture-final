
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getPostById } from "../services/blogApi.js";

function BlogDetail() {
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchPost() {
            try {
                setError(false);

                const data = await getPostById(id);
                console.log(data);

                setPost(data);
            } catch (error) {
                console.error("Er is iets misgegaan:", error);
                setError(true);
            }
        }

        fetchPost();
    }, [id]);

    return (
        <div>
            <h2>Blogpost</h2>

            {error && (
                <p>
                    Het ophalen van deze blogpost is mislukt.
                    Probeer het later opnieuw.
                </p>
            )}

            {post && Object.keys(post).length > 0 && (
                <article>
                    <h3>{post.title}</h3>
                    <h4>{post.subtitle}</h4>
                    <p>{post.content}</p>
                </article>
            )}
        </div>
    );
}

export default BlogDetail;
