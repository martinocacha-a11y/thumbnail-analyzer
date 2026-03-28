import streamlit as st

st.set_page_config(
    page_title="YouTube Analytics",
    page_icon="🎬",
    layout="wide"
)

# Ocultar "streamlit_app" del sidebar
st.markdown("""
<style>
    [data-testid="stSidebarNav"] li:first-child {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
    }
</style>
""", unsafe_allow_html=True)

st.title("🎬 YouTube Analytics Suite")
st.markdown("""
Herramientas para analizar y entender mejor tu canal de YouTube.

**Selecciona una app en el menú lateral:**
- **YouTube Outliers** - Encuentra videos con rendimiento excepcional
- **Thumbnail Previewer** - Vista previa de miniaturas de YouTube
- **Trending Games** - Descubre los juegos más populares
""")
