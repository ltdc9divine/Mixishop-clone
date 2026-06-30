export default function FloatingButtons() {
  return (
    <div className="addthis-sharing">
      <a href="tel:0822221992" className="phone-btn" title="Gọi ngay cho chúng tôi" aria-label="Gọi ngay">
        <i className="fas fa-phone" />
      </a>
      <a
        href="https://m.me/100076687362461"
        className="messenger-btn"
        title="Chat với chúng tôi qua Messenger"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Messenger"
      >
        <i className="fab fa-facebook-messenger" />
      </a>
    </div>
  );
}
