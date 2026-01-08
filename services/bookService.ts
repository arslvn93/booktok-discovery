import { BookResult } from '../types';

const WEBHOOK_URL = 'https://app.fastoffers.ca/webhook/booktok';

export const extractBookDetails = async (url: string): Promise<BookResult> => {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }

    const rawData = await response.json();
    let data = rawData;

    // Handle n8n response format which can vary (Array or Object, often with 'output' field)
    
    // 1. If it's an array, unwrap the first element
    if (Array.isArray(rawData)) {
      if (rawData.length > 0) {
        data = rawData[0];
      }
    }

    // 2. If the data is wrapped in an 'output' field (stringified or object)
    if (data && typeof data === 'object' && 'output' in data) {
      const output = data.output;
      if (typeof output === 'string') {
        try {
          data = JSON.parse(output);
        } catch (e) {
          console.warn("Could not parse 'output' string as JSON, ignoring.", e);
        }
      } else {
        // output is already an object
        data = output;
      }
    }

    // Validate essential fields
    if (!data || !data.book_title || !data.author) {
      console.error("Unexpected response structure:", rawData);
      throw new Error("The AI response was incomplete or invalid. Please try again.");
    }

    return data as BookResult;
  } catch (error) {
    console.error("Error extracting book details:", error);
    
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error("Connection failed. This may be a network issue or the server is blocking the request (CORS).");
    }
    
    throw error;
  }
};