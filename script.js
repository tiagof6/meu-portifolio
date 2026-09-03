document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get('tag');

    if (tag) {
        const btn = document.getElementById('whatsapp-nfc');
        if (btn) {
            const numero = '5512991918154';
            const mensagem = `Olá Tiago, encontrei os pertences vinculados à Tag: ${tag}`;
            btn.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
        }
    }
});
