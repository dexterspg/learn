# Use official Nginx image as base
FROM nginx:alpine

# Copy website files to Nginx default directory
COPY index.html /usr/share/nginx/html/
COPY about.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY logo.png /usr/share/nginx/html/

# Copy custom Nginx configuration as a template.
# The nginx image automatically runs envsubst on *.conf.template files,
# replacing ${PORT} (and other env vars) before nginx starts.
# This is the production pattern: config comes from environment, not hardcoded values.
COPY nginx.conf /etc/nginx/templates/default.conf.template

# PORT is provided at runtime by the hosting platform (e.g. Render sets PORT=10000).
# We don't hardcode it here - that's the whole point.
EXPOSE ${PORT}

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
