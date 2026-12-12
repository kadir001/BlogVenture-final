
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById, deletePost } from "../../services/blogApi.js";
import "./BlogDetail.css";

function BlogDetail() {
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [error, setError] = useState(false);
    const [deleteSuccess, setDeleteSuccess] = useState(false);
    const [deleteError, setDeleteError] = useState(false);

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
            setDeleteError(false);

            await deletePost(id);
            setDeleteSuccess(true);
        } catch (error) {
            console.error("Verwijderen mislukt:", error);
            setDeleteError(true);
        }
    }

    return (
        <main className="blog-detail">

            <h2>Blogpost</h2>

            {error && (
                <p className="error-message">
                    Het ophalen van deze blogpost is mislukt.
                    Probeer het later opnieuw.
                </p>
            )}

            {deleteSuccess ? (
                <div className="success-message">
                    <p>De blogpost is succesvol verwijderd.</p>
                    <Link to="/" className="back-link">
                        Terug naar het blogoverzicht
                    </Link>
                </div>
            ) : (
                <>
                    {post && Object.keys(post).length > 0 && (
                        <article className="blog-detail-card">
                            <h3>{post.title}</h3>
                            <h4>{post.subtitle}</h4>
                            <p>{post.content}</p>
                        </article>
                    )}

                    {deleteError && (
                        <p className="error-message">
                            Het verwijderen van de blogpost is mislukt.
                            Probeer het opnieuw.
                        </p>
                    )}

                    <button
                        className="delete-button"
                        onClick={handleDelete}
                    >
                        Blogpost verwijderen
                    </button>
                </>
            )}

        </main>
    );
}

export default BlogDetail;
