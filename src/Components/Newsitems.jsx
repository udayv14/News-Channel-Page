export default function Newsitems({ title, description, src, url }) {
  return (
    <div className="col-md-4 d-flex justify-content-center">
      <div
        className="card bg-dark text-light mb-3"
        style={{ width: "100%", maxWidth: "360px" }}
      >
        <img
          src={src ? src : "https://via.placeholder.com/360x200?text=No+Image"}
          style={{ height: "200px", objectFit: "cover" }}
          className="card-img-top"
          alt={title}
        />
        <div className="card-body">
          <h5 className="card-title">
            {title ? title.slice(0, 60) : "Untitled"}
          </h5>
          <p className="card-text">
            {description
              ? description.slice(0, 90)
              : "No description available."}
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
}
