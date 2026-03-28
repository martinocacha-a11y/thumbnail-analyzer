import streamlit as st

st.set_page_config(
    page_title="YouTube Analytics",
    page_icon="🎬",
    layout="wide"
)

# Ocultar "app" del sidebar en todas las páginas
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
<script>
    // Ocultar inmediatamente sin parpadeo
    document.addEventListener('DOMContentLoaded', function() {
        const firstLi = document.querySelector('[data-testid="stSidebarNav"] li:first-child');
        if (firstLi) firstLi.style.display = 'none';
    });

    // Por si acaso, ejecutar también al instante
    const firstLi = document.querySelector('[data-testid="stSidebarNav"] li:first-child');
    if (firstLi) firstLi.style.display = 'none';
</script>
""", unsafe_allow_html=True)

st.title("YouTube Analytics")
st.markdown("Selecciona una página en el menú lateral para continuar.")
