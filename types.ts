export interface BookEvidence {
  book_title_quote: string;
  author_quote: string;
}

export interface BookResult {
  book_title: string;
  author: string;
  evidence: BookEvidence;
  confidence: 'high' | 'medium' | 'low';
}

export interface HistoryItem extends BookResult {
  id: string;
  timestamp: number;
  originalUrl: string;
}