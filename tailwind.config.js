
tailwind.config = {
    theme: {
        extend: {

            colors: {
                dark: "#090b18",
                card: "#14182b",
            },

            boxShadow: {
                glow: "0 0 35px rgba(168, 85, 247, 0.45)",
            },

            animation: {
                float: "float 4s ease-in-out infinite",
                "fade-up": "fadeUp 1.2s ease-out",
            },

            keyframes: {
                float: {
                    "0%, 100%": {
                        transform: "translateY(0px)"
                    },
                    "50%": {
                        transform: "translateY(-20px)"
                    }
                },

                fadeUp: {
                    "0%": {
                        opacity: "0",
                        transform: "translateY(40px)"
                    },
                    "100%": {
                        opacity: "1",
                        transform: "translateY(0px)"
                    }
                }
            }
        }
    }
};
