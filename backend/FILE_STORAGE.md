# Local File Storage Implementation

## Overview
This application uses **local disk storage** for uploaded files instead of cloud services. Files are stored securely on the server with proper authentication and ownership validation.

## Architecture

### Directory Structure
```
backend/
├── uploads/
│   ├── notes/              # Study notes (PDF, DOCX)
│   ├── question-papers/    # Question papers (PDF, DOCX)
│   └── .gitkeep           # Keeps directory in git
```

### File Storage Flow
1. **Upload** → Multer validates file → Saves to disk → Stores metadata in MongoDB
2. **Download** → JWT auth → Ownership check → Stream file from disk
3. **Delete** → JWT auth → Ownership check → Delete from disk → Remove from MongoDB

## Security Features

### 🔒 Authentication & Authorization
- All file operations require JWT authentication
- Users can only access their own files
- File paths validated to prevent directory traversal attacks

### 📁 File Validation
- **Allowed formats**: PDF, DOCX, DOC only
- **MIME type validation**: Double-checks file type
- **Size limit**: 10MB per file (configurable via `.env`)

### 🚫 No Public Access
- Upload directory is NOT served as static files
- All file access goes through protected API endpoints
- Files are streamed through authenticated routes only

## API Endpoints

### Upload File
```http
POST /api/notes
Content-Type: multipart/form-data
Authorization: Bearer <token>

{
  "title": "Chapter 1",
  "type": "note|question-paper",
  "subject": "<subject_id>",
  "semester": 5,
  "file": <file>
}
```

### List Files
```http
GET /api/notes?type=note&subject=<id>&semester=5
Authorization: Bearer <token>
```

### Preview File (PDF only)
```http
GET /api/notes/:id/preview
Authorization: Bearer <token>
```

### Download File
```http
GET /api/notes/:id/download
Authorization: Bearer <token>
```

### Delete File
```http
DELETE /api/notes/:id
Authorization: Bearer <token>
```

## Database Schema

### Note Model
```javascript
{
  user: ObjectId,           // Owner of the file
  subject: ObjectId,        // Related subject
  title: String,           // File title
  type: String,            // 'note' or 'question-paper'
  semester: Number,        // Semester number
  fileType: String,        // 'pdf' | 'docx' | 'doc'
  fileUrl: String,         // Relative path: 'uploads/notes/filename.pdf'
  fileName: String,        // Original filename
  fileSize: Number,        // File size in bytes
  uploadedAt: Date         // Upload timestamp
}
```

## File Naming Strategy

Files are saved with unique names to prevent collisions:
```
{sanitized-original-name}-{timestamp}-{random}.{ext}
```

Example: `Chapter-1-Introduction-1703113200000-123456789.pdf`

## Configuration

### Environment Variables
```env
MAX_FILE_SIZE=10485760    # 10MB in bytes
UPLOAD_PATH=./uploads      # Base upload directory
```

### Multer Configuration
- **Storage**: Disk storage (not memory)
- **File filter**: Validates extension and MIME type
- **Limits**: Configurable file size limit
- **Destination**: Auto-routes to notes/ or question-papers/

## Error Handling

### Upload Errors
- **No file**: 400 Bad Request
- **Invalid format**: 400 Bad Request (caught by multer)
- **File too large**: 413 Payload Too Large
- **Invalid subject**: 404 Not Found + file cleanup

### Download/Preview Errors
- **Not found**: 404 Not Found
- **Not authorized**: 403 Forbidden
- **File missing from disk**: 404 Not Found

### Delete Errors
- **Not found**: 404 Not Found
- **Not authorized**: 403 Forbidden
- Graceful file deletion (doesn't fail if file already missing)

## Frontend Features

### Upload
- Drag & drop support
- File type validation
- File size display
- Upload progress indicator (visual feedback)
- Success/error messages

### Preview
- PDF files: Open in new tab (inline viewer)
- DOCX files: Download only (browser can't preview)

### Download
- Secure download through authenticated endpoint
- Proper filename and content-type headers
- Blob handling for large files

## Production Considerations

### Scalability
For production deployment:
1. **Volume mounting**: Mount uploads directory to persistent storage
2. **Backup strategy**: Regular backups of uploads directory
3. **CDN**: Consider CDN for faster file delivery (optional)
4. **Load balancing**: Use shared storage (NFS, S3) if multiple servers

### Storage Management
- Monitor disk space usage
- Implement file cleanup for deleted database records
- Consider archival strategy for old files

### Security Hardening
- [ ] Add virus scanning for uploaded files
- [x] Validate file MIME types
- [x] Sanitize filenames
- [x] Prevent directory traversal
- [ ] Rate limiting on uploads
- [x] JWT authentication on all endpoints

## Advantages of Local Storage

✅ **No external dependencies**: Works offline, no API keys needed  
✅ **Cost-effective**: No cloud storage fees  
✅ **Privacy**: Files stay on your server  
✅ **Low latency**: No network round-trips  
✅ **Full control**: Complete ownership of data  
✅ **Simple deployment**: No third-party setup  

## Limitations

⚠️ **Single server**: Not suitable for distributed systems without shared storage  
⚠️ **Backup responsibility**: You must handle backups  
⚠️ **Disk space**: Limited by server disk capacity  

## Migration from Cloud Storage

This implementation was migrated from Cloudinary. Key changes:
- Removed `cloudinary` and `multer-storage-cloudinary` packages
- Changed `fileUrl` from cloud URL to relative path
- Added file streaming endpoints
- Implemented file cleanup on delete
- Removed static file serving for security

## Testing

Test file upload:
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer <token>" \
  -F "title=Test Note" \
  -F "type=note" \
  -F "subject=<subject_id>" \
  -F "semester=5" \
  -F "file=@test.pdf"
```

Test file download:
```bash
curl http://localhost:5000/api/notes/<note_id>/download \
  -H "Authorization: Bearer <token>" \
  --output downloaded.pdf
```

---

**Status**: ✅ Production-ready for small to medium-scale deployments  
**Last Updated**: December 20, 2025
