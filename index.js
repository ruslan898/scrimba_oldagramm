const posts = [
  {
    name: 'Vincent van Gogh',
    username: 'vincey1853',
    location: 'Zundert, Netherlands',
    avatar: 'images/avatar-vangogh.jpg',
    post: 'images/post-vangogh.jpg',
    comment: 'just took a few mushrooms lol',
    likes: 21,
  },
  {
    name: 'Gustave Courbet',
    username: 'gus1819',
    location: 'Ornans, France',
    avatar: 'images/avatar-courbet.jpg',
    post: 'images/post-courbet.jpg',
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: 'Joseph Ducreux',
    username: 'jd1735',
    location: 'Paris, France',
    avatar: 'images/avatar-ducreux.jpg',
    post: 'images/post-ducreux.jpg',
    comment:
      'gm friends! which coin are YOU stacking up today?? post below and WAGMI!',
    likes: 152,
  },
];

const mainEl = document.querySelector('main');

posts.forEach((post) => {
  mainEl.innerHTML += `
    <article class="post">
          <div class="post-author">
            <img
              src=${post.avatar}
              alt="Post author avatar"
              class="avatar"
            />
            <div class="post-author-info">
              <h2 class="post-author-name">${post.name}</h2>
              <p class="post-author-location">${post.location}</p>
            </div>
          </div>
          <img
            src=${post.post}
            alt="Post selfie"
            class="post-img"
          />
          <div class="post-actions">
            <img
              src="images/icon-heart.png"
              alt="Heart icon"
              class="action-icon"
              id="like-btn"
            />
            <img
              src="images/icon-comment.png"
              alt="Comment icon"
              class="action-icon"
            />
            <img
              src="images/icon-dm.png"
              alt="Paper plane icon"
              class="action-icon"
            />
          </div>
          <p class="likes-count"><span>${post.likes}</span> likes</p>
          <p class="comment">
            <span class="comment-author">${post.username}</span> ${post.comment}
          </p>
        </article>
  `;
});

const postEls = document.querySelectorAll('.post');

postEls.forEach((postEl) =>
  postEl.addEventListener('dblclick', (e) => {
    const likesCountEl = postEl.querySelector('.likes-count span');
    if (e.target.classList.contains('post-img') || e.target.id === 'like-btn') {
      let likesCount = +likesCountEl.textContent;
      likesCountEl.textContent = ++likesCount;
    }
  })
);
