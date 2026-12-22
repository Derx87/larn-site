function mostrarPosts(dados) {
  const posts = dados.feed.entry || [];
  if (!posts.length) return;
  const caixa = document.getElementById('posts');
  caixa.replaceChildren(...posts.map(p => {
    const a = document.createElement('a');
    a.href = p.link.find(l => l.rel === 'alternate').href;
    a.textContent = p.title.$t;
    return a;
  }));
}
document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
  const c = document.getElementById('posts');
  c.scrollBy({ left: b.dataset.d * c.clientWidth, behavior: 'smooth' });
});
