import { useState, useEffect } from "react";

export default function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.freeapi.app/api/v1/public/randomproducts")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data.data.data || []);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch products.");
                setLoading(false);
            });
    }, []);

    if (loading) return <div style={styles.center}>Loading products...</div>;
    if (error) return <div style={styles.center}>{error}</div>;

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <h1 style={styles.title}>🛍️ Product Store</h1>
                <p style={styles.subtitle}>{products.length} products available</p>
            </header>

            <div style={styles.grid}>
                {products.map((product) => (
                    <div key={product.id} style={styles.card}>
                        <div style={styles.imageBox}>
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                style={styles.image}
                                onError={(e) => (e.target.src = "https://placehold.co/300x200?text=No+Image")}
                            />
                            <span style={styles.badge}>{product.category}</span>
                        </div>

                        <div style={styles.info}>
                            <h2 style={styles.name}>{product.title}</h2>
                            <p style={styles.description}>{product.description}</p>

                            <div style={styles.row}>
                                <span style={styles.price}>${product.price}</span>
                                <span style={styles.rating}>⭐ {product.rating} / 5</span>
                            </div>

                            <div style={styles.row}>
                                <span style={styles.discount}>🏷️ {product.discountPercentage}% off</span>
                                <span style={product.stock > 0 ? styles.inStock : styles.outStock}>
                                    {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                                </span>
                            </div>

                            <button style={styles.button}>Add to Cart</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#f4f5f7",
        fontFamily: "Segoe UI, sans-serif",
        padding: "24px 16px",
    },
    header: {
        textAlign: "center",
        marginBottom: "32px",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: 0,
    },
    subtitle: {
        color: "#666",
        marginTop: "6px",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "24px",
        maxWidth: "1200px",
        margin: "0 auto",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s",
    },
    imageBox: {
        position: "relative",
        backgroundColor: "#f8f8f8",
    },
    image: {
        width: "100%",
        height: "200px",
        objectFit: "cover",
        display: "block",
    },
    badge: {
        position: "absolute",
        top: "10px",
        left: "10px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        fontSize: "11px",
        fontWeight: "600",
        padding: "3px 8px",
        borderRadius: "20px",
        textTransform: "capitalize",
    },
    info: {
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        flex: 1,
    },
    name: {
        fontSize: "15px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: 0,
        lineHeight: "1.3",
    },
    description: {
        fontSize: "13px",
        color: "#777",
        margin: 0,
        lineHeight: "1.5",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
    },
    row: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    price: {
        fontSize: "18px",
        fontWeight: "800",
        color: "#1a1a2e",
    },
    rating: {
        fontSize: "13px",
        color: "#f59e0b",
        fontWeight: "600",
    },
    discount: {
        fontSize: "12px",
        color: "#10b981",
        fontWeight: "600",
    },
    inStock: {
        fontSize: "12px",
        color: "#10b981",
        fontWeight: "600",
    },
    outStock: {
        fontSize: "12px",
        color: "#ef4444",
        fontWeight: "600",
    },
    button: {
        marginTop: "8px",
        padding: "10px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontWeight: "600",
        fontSize: "14px",
        cursor: "pointer",
        width: "100%",
    },
    center: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "18px",
        color: "#555",
        fontFamily: "Segoe UI, sans-serif",
    },
};