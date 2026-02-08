# Storj Node Online Stats

A simple dashboard to monitor the online status of your Storj node.

## Usage

```bash
docker run -d --restart unless-stopped \
  -p 80:3000 \
  -e NUXT_STORJ_API_URL=http://localhost:14002 \
  ghcr.io/JonaMata/storj-status:latest
```

## Devlopment

### Setup

Make sure to install the dependencies:

```bash
npm install
```

### Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

### Production

Build the application for production:

```bash
npm build
```

Locally preview production build:

```bash
npm preview
```

