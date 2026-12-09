# Security Policy
## Mesures
- CSP: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https:; connect-src 'self'
- Sanitization de toutes les entrees via Security.sanitize()
- Validation tel, email, commune
- Protection XSS: textContent uniquement
- localStorage avec validation de schema
- Pas de stockage sensible
Contact: lmv.solution95@gmail.com
