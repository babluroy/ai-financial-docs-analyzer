# AI Market Researcher

An intelligent document analysis system that processes financial documents and provides AI-powered insights through natural language queries. Built with Node.js, Express, and powered by Google's Gemini AI and Pinecone vector database.

## Features

- **Document Processing**: Upload and process various document formats (PDF, DOCX, XLSX, TXT)
- **Intelligent Text Extraction**: Automatically extracts text from different file types
- **Vector Embeddings**: Converts documents into searchable vector embeddings using Google's embedding model
- **Semantic Search**: Query documents using natural language questions
- **AI-Powered Analysis**: Get intelligent answers with context from your uploaded documents
- **RESTful API**: Clean API endpoints for easy integration

## Tech Stack

- **Backend**: Node.js, Express.js
- **AI/ML**: Google Gemini AI, Google Embedding Model
- **Vector Database**: Pinecone
- **Document Processing**: 
  - `pdf-parse` for PDF files
  - `mammoth` for DOCX files
  - `xlsx` for Excel files
- **Text Processing**: LangChain RecursiveCharacterTextSplitter
- **File Upload**: Multer

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google AI API key
- Pinecone API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-market-researcher
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory and add:
```env
GEMINI_API_KEY=your_google_ai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PORT=8000
```

4. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:8000`

## API Endpoints

### Upload Document
**POST** `/api/upload`

Upload a document for processing and indexing.

- **Content-Type**: `multipart/form-data`
- **Body**: `file` (PDF, DOCX, XLSX, or TXT file)

**Response**:
```json
{
  "message": "File processed successfully",
  "file": "document.pdf",
  "chunks": 15
}
```

### Query Documents
**POST** `/api/analyze`

Ask questions about your uploaded documents.

**Body**:
```json
{
  "question": "What are the key financial metrics mentioned in the documents?"
}
```

**Response**:
```json
{
  "question": "What are the key financial metrics mentioned in the documents?",
  "answer": "Based on the uploaded documents, the key financial metrics include..."
}
```

## Supported File Types

- **PDF** (.pdf) - Financial reports, research papers
- **Word Documents** (.docx) - Business plans, analysis reports
- **Excel Files** (.xlsx, .xls) - Financial data, spreadsheets
- **Text Files** (.txt) - Plain text documents

## How It Works

1. **Document Upload**: Users upload financial documents through the API
2. **Text Extraction**: The system extracts text from various file formats
3. **Text Chunking**: Documents are split into manageable chunks (1000 characters with 200 character overlap)
4. **Embedding Generation**: Each chunk is converted to vector embeddings using Google's embedding model
5. **Vector Storage**: Embeddings are stored in Pinecone vector database with metadata
6. **Query Processing**: User questions are converted to embeddings and matched against stored vectors
7. **AI Response**: Relevant chunks are retrieved and used as context for Gemini AI to generate intelligent answers

## Project Structure

```
ai-market-researcher/
├── app.js                 # Main application entry point
├── controllers/
│   └── analyzer.js        # Document processing and query logic
├── routes/
│   └── analyzer.js        # API route definitions
├── uploads/               # Temporary file storage
├── utils/                 # Utility functions
├── test/
│   └── data/             # Test documents
└── package.json          # Dependencies and scripts
```

## Configuration

The application uses the following configuration:

- **Chunk Size**: 1000 characters
- **Chunk Overlap**: 200 characters
- **Top K Results**: 5 most relevant chunks for queries
- **Pinecone Index**: "finance-docs"
- **Gemini Model**: "gemini-1.5-flash-8b"

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## Error Handling

The API includes comprehensive error handling for:
- Invalid file types
- File processing errors
- API key issues
- Vector database connection problems
- AI model errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License
