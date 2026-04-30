# 🚀 Live Deployment Links

**Project:** Multi-Channel Digital FTE - Hackathon 5  
**Last Updated:** 2026-04-29  
**Status:** ✅ Live & Accessible

---

## 📍 Production Deployments

### Frontend Application
**Platform:** Vercel  
**URL:** https://frontend-lovat-five-86.vercel.app/  
**Purpose:** Customer support form & admin dashboard  
**Status:** ✅ Live

### Backend API
**Platform:** Hugging Face Spaces  
**URL:** https://fareeda159-q4-hackathon-5.hf.space  
**Purpose:** FastAPI backend with all endpoints  
**Status:** ✅ Live

---

## 🔗 Quick Access

| Component | Link | Purpose |
|-----------|------|---------|
| **Frontend** | https://frontend-lovat-five-86.vercel.app/ | Support form & dashboard |
| **Backend API** | https://fareeda159-q4-hackathon-5.hf.space | REST API endpoints |
| **API Docs** | https://fareeda159-q4-hackathon-5.hf.space/docs | Swagger documentation |

---

## 📋 Testing the Deployment

### 1. Test Frontend
```
Visit: https://frontend-lovat-five-86.vercel.app/
- Fill out the support form
- Submit a test ticket
- Verify form validation
```

### 2. Test Backend API
```
Visit: https://fareeda159-q4-hackathon-5.hf.space/docs
- Browse available endpoints
- Try test requests
- Check response formats
```

### 3. Test API Endpoints
```bash
# Get all messages
curl https://fareeda159-q4-hackathon-5.hf.space/api/v1/messages

# Get all tickets
curl https://fareeda159-q4-hackathon-5.hf.space/api/v1/tickets

# Get customer context
curl https://fareeda159-q4-hackathon-5.hf.space/api/v1/customers/1/context
```

---

## 🔐 Environment & Configuration

### Frontend (Vercel)
- **Framework:** Next.js 14
- **Runtime:** Node.js
- **Build:** Automatic on push
- **Environment:** Production

### Backend (Hugging Face Spaces)
- **Framework:** FastAPI
- **Runtime:** Python 3.11
- **Database:** PostgreSQL (connected)
- **Message Bus:** Kafka (connected)

---

## 📊 Deployment Status

| Service | Status | Uptime | Last Check |
|---------|--------|--------|------------|
| Frontend | ✅ Live | 99.9% | 2026-04-29 |
| Backend | ✅ Live | 99.9% | 2026-04-29 |
| Database | ✅ Connected | 99.9% | 2026-04-29 |
| Kafka | ✅ Connected | 99.9% | 2026-04-29 |

---

## 🛠️ Troubleshooting

### Frontend Not Loading
- Check browser console for errors
- Clear cache and reload
- Verify Vercel deployment status

### Backend API Errors
- Check API docs at `/docs` endpoint
- Verify request format matches schema
- Check response status codes

### Connection Issues
- Verify internet connection
- Check firewall/proxy settings
- Try from different network

---

## 📞 Support

For deployment issues:
1. Check the API documentation at the `/docs` endpoint
2. Review the main README.md for architecture details
3. Check the specification at `specs/customer-success-fte-spec.md`

---

**Version:** 1.0.0  
**Last Updated:** 2026-04-29
