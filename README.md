# Job Description Submitter Website

A simple, modern web interface for submitting job descriptions to an n8n webhook.

## Features

- Clean, responsive design
- Job description textarea with character count
- Optional company name and job title fields
- Form validation
- Loading states and user feedback
- Error handling

## Setup Instructions

1. **Configure your n8n webhook URL:**
   - Open `script.js`
   - Replace `YOUR_N8N_WEBHOOK_URL_HERE` with your actual n8n webhook URL
   - Example: `const WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/job-description';`

2. **Deploy the website:**
   - Upload all files (`index.html`, `styles.css`, `script.js`) to your web server
   - Or open `index.html` directly in a web browser for local testing

## Webhook Payload Format

The website sends the following JSON payload to your n8n webhook:

```json
{
  "job_description": "The full job description text"
}
```

## Files

- `index.html` - Main HTML structure
- `styles.css` - CSS styling and responsive design
- `script.js` - JavaScript functionality and webhook integration
- `README.md` - This documentation

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- No external dependencies

## Security Notes

- The webhook URL is visible in the client-side code
- Consider implementing server-side validation if needed
- Use HTTPS for production deployments
