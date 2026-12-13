
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById, deletePost } from "../../services/blogApi.js";
import "./BlogDetail.css";
import Button from "../../components/Button/Button.jsx";

function BlogDetail() {
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [error, setError] = useState(false);
    const [deleteSuccess, setDeleteSuccess] = useState(false);
    const [deleteError, setDeleteError] = useState(false);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        async function fetchPost() {
            try {
                setLoading(true);
                setError(false);

                const data = await getPostById(id);
                setPost(data);
            } catch (error) {
                console.error("Er is iets misgegaan:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [id]);

    async function handleDelete() {
        try {
            setDeleting(true);
            setDeleteError(false);

            await deletePost(id);
            setDeleteSuccess(true);
        } catch (error) {
            console.error("Verwijderen mislukt:", error);
            setDeleteError(true);
        } finally {
            setDeleting(false);
        }
    }

    return (
        <main className="blog-detail">

            <h2>Blogpost</h2>

            {loading && (
                <p className="loading-message">
                    Blogpost laden...
                </p>
            )}

            {error && (
                <p className="error-message">
                    Het ophalen van deze blogpost is mislukt.
                    Probeer het later opnieuw.
                </p>
            )}

            {!loading && !error && !post && (
                <p className="error-message">
                    Deze blogpost bestaat niet.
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
                    {!loading && !error && post && (
                        <>
                            <article className="blog-detail-card">
                                <h3>{post.title}</h3>
                                <h4>{post.subtitle}</h4>
                                <p>{post.content}</p>
                            </article>

                            {deleteError && (
                                <p className="error-message">
                                    Het verwijderen van de blogpost is mislukt.
                                    Probeer het opnieuw.
                                </p>
                            )}

                            <Button
                                className="button button-delete"
                                onClick={handleDelete}
                                disabled={deleting}
                                type="button"
                            >
                                {deleting ? "Blogpost wordt verwijderd..." : "Blogpost verwijderen"}
                            </Button>
                        </>
                    )}
                </>
            )}

        </main>
    );
}

export default BlogDetail;
