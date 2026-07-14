export default function FloatingButtons() {
  return (
    <div className="addThis_listSharing">
      <ul className="addThis_listing list-unstyled d-none d-sm-block">
        <li className="addThis_item">
          <a
            className="addThis_item--icon"
            href="tel:0822221992"
            rel="nofollow"
            title="Gọi ngay cho chúng tôi"
          >
            <img
              className="img-fluid"
              src="/assets/images/addthis-phone.svg"
              alt="Gọi ngay cho chúng tôi"
              loading="lazy"
              width={44}
              height={44}
            />
            <span className="tooltip-text">Gọi ngay cho chúng tôi</span>
          </a>
        </li>
        <li className="addThis_item">
          <a
            className="addThis_item--icon"
            href="https://m.me/182674912385853"
            target="_blank"
            rel="noopener noreferrer nofollow"
            title="Chat với chúng tôi qua Messenger"
          >
            <img
              className="img-fluid"
              src="/assets/images/messenger.png"
              alt="Chat với chúng tôi qua Messenger"
              loading="lazy"
              width={44}
              height={44}
            />
            <span className="tooltip-text">Chat với chúng tôi qua Messenger</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
