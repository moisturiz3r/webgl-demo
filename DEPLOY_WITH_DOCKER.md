# Docker Deployment

The `git` folder is a self-contained Docker build context. From that folder, build and start the demo with Docker Compose:

```sh
docker compose up --build -d
```

Open <http://localhost:8080/>. The three scenes are available at `/d01`, `/d02`, and `/d03`.

To follow container output:

```sh
docker compose logs -f webgl
```

Stop and remove the container with:

```sh
docker compose down
```

The included Nginx configuration serves the static app and routes the scene paths back to `index.html`. The browser still needs an internet connection to load Three.js and Google Fonts.
