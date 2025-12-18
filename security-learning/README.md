# 🔐 Security Learning Path

A structured learning path for web application security, from basic server communication to advanced security topics.

## 📚 Learning Modules

### ✅ Completed
- **[01-server-basics](./01-server-basics/)** - HTTP request/response fundamentals

### 📋 Planned Topics

- **02-cors** - Cross-Origin Resource Sharing
  - Same-origin policy
  - CORS headers and configuration
  - Preflight requests
  - Security implications

- **03-authentication** - User Authentication
  - Session-based authentication
  - Token-based authentication (JWT)
  - OAuth 2.0
  - Password security and hashing

- **04-authorization** - Access Control
  - Role-based access control (RBAC)
  - Attribute-based access control (ABAC)
  - Permission systems
  - Protecting resources

- **05-encryption** - Data Protection
  - HTTPS/TLS
  - Symmetric vs asymmetric encryption
  - Hashing algorithms
  - Secure data storage

- **06-xss-protection** - Cross-Site Scripting Prevention
  - Types of XSS attacks
  - Input sanitization
  - Content Security Policy (CSP)
  - Output encoding

- **07-csrf-protection** - Cross-Site Request Forgery Prevention
  - CSRF tokens
  - SameSite cookies
  - Double-submit cookies
  - Custom headers

- **08-sql-injection** - SQL Injection Prevention
  - Prepared statements
  - ORM security
  - Input validation
  - Parameterized queries

- **09-api-security** - API Security Best Practices
  - Rate limiting
  - API keys and secrets
  - Request signing
  - API versioning and deprecation

## 🎯 Learning Path

Start with **01-server-basics** and progress sequentially. Each module builds on concepts from previous ones.

1. Master the basics (01-server-basics)
2. Understand browser security (02-cors)
3. Implement authentication (03-authentication)
4. Add authorization (04-authorization)
5. Secure data in transit and at rest (05-encryption)
6. Protect against common attacks (06-09)

## 🚀 Getting Started

Each module contains:
- **README.md** - Concepts, explanations, and instructions
- **backend/** - Server-side code examples
- **frontend/** - Client-side code examples (where applicable)
- Practical exercises and examples

## 🛠️ Prerequisites

- Java 17+ (for Spring Boot examples)
- Maven (for building Java projects)
- Modern web browser (Chrome, Firefox, Edge)
- Text editor or IDE
- Basic understanding of HTTP, HTML, and JavaScript

## 📖 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [Spring Security Documentation](https://spring.io/projects/spring-security)

## 🤝 Contributing

This is a personal learning repository. Feel free to:
- Add notes and observations
- Create additional examples
- Experiment with different approaches
- Document your findings

## ⚠️ Disclaimer

These examples are for **educational purposes only**. They demonstrate security concepts and may contain intentionally vulnerable code to illustrate attacks. Never use insecure code in production environments.
