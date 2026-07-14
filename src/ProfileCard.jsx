function ProfileCard({ name, about, children }) {
  return (
    <article className="profile-card">
      <header>
        <h1>{name}</h1>
        <p className="about-text">{about}</p>
      </header>
      <section className="card-content">{children}</section>
    </article>
  );
}

export default ProfileCard;
