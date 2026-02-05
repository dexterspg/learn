# Simple Nginx Website

A basic static website demonstration using Nginx web server.

## Project Structure

```
my-website/
├── index.html       # Homepage
├── about.html       # About page
├── style.css        # Stylesheet
├── logo.png         # Website logo (SVG format)
├── nginx.conf       # Nginx configuration
├── Dockerfile       # Docker configuration
└── README.md        # This file
```

## Features

- Clean, responsive design
- Two pages (Home and About)
- Modern CSS styling with gradient effects
- Nginx configuration included
- Docker support for easy deployment

## Running with Docker

1. Build the Docker image:
```bash
docker build -t my-nginx-website .
```

2. Run the container:
```bash
docker run -d -p 8080:80 my-nginx-website
```

3. Open your browser and navigate to:
```
http://localhost:8080
```

## Running with Nginx (without Docker)

1. Install Nginx:
```bash
sudo apt-get install nginx  # Debian/Ubuntu
# or
sudo yum install nginx      # CentOS/RHEL
```

2. Copy files to Nginx web directory:
```bash
sudo cp index.html about.html style.css logo.png /usr/share/nginx/html/
```

3. Copy the Nginx configuration:
```bash
sudo cp nginx.conf /etc/nginx/conf.d/my-website.conf
```

4. Restart Nginx:
```bash
sudo systemctl restart nginx
```

5. Open your browser and navigate to:
```
http://localhost
```

## Development

To make changes:
1. Edit the HTML, CSS files as needed
2. Refresh your browser to see changes
3. For configuration changes, restart Nginx

## License

This is a demonstration project. Feel free to use and modify as needed.
