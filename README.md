# Pellegrims.dev

Personal website

https://www.pellegrims.dev

## Publishing Markdown

- Add blog posts to `content/blog` and snippets to `content/snippets`.
- Follow an existing file's YAML front matter. Blog posts commonly include `title`, `description`, `date`, `updateDate`, `tags`, and `coverImage`.
- Store blog images in `public/assets/blog/<slug>/` and reference them as `/assets/blog/<slug>/<filename>`.

Every `.md` file in `content/blog` and `content/snippets` is included in the generated site when deployed. There is no draft filter, so `published: false` does not hide a file. Keep drafts outside these folders until they are ready to publish.

## Deployment builds

The application uses environment variables for configuration and SMTP for the
contact form. Use the same variables for each environment: `SMTP_HOST`,
`SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_MAIL_TO`, and
`RAINDROP_ACCESS_TOKEN`. Store passwords and tokens as secrets.

- Cloudflare Workers: `pnpm build:vinext` uses `vite.config.ts` and
  `cloudflare.config.ts`.

The deployment needs validation for email, bookmarks, image generation,
and caching before production use. The SMTP configuration uses implicit TLS.
