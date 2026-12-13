function Button({ children, onClick, disabled, className, type }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={className}
            type={type}
        >
            {children}
        </button>
    );
}

export default Button;