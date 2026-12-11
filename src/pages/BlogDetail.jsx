
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getPostById, deletePost } from "../services/blogApi.js";
import { Link } from "react-router-dom";


function BlogDetail() {
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [error, setError] = useState(false);
    const [deleteSuccess, setDeleteSuccess] = useState(false);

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

    async function handleDelete() {
        try {
            await deletePost(id);
            setDeleteSuccess(true);
        } catch (error) {
            console.error("Verwijderen mislukt:", error);
            setDeleteError(true);
        }
    }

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
            {deleteSuccess && (
                <div>
                    <p>De blogpost is succesvol verwijderd.</p>
                    <Link to="/">Terug naar het blogoverzicht</Link>
                </div>
            )}
            <button onClick={handleDelete}>
                Blogpost verwijderen
            </button>
        </div>

    );
}

export default BlogDetail;
