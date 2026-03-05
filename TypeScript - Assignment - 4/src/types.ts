// Define the Category type as a union of specific string literals [cite: 27]
export type Category = "UI" | "Performance" | "Features" | "Support";

// Define the shape of a single Feedback object [cite: 28]
export interface Feedback {
    id: number;                 // Unique identifier
    customerName: string;       // [cite: 30]
    email: string;             // [cite: 31]
    rating: number;            // [cite: 32]
    category: Category;        // [cite: 33]
    comments: string;          // [cite: 34]
    submittedAt: Date;         // [cite: 35]
}

// Define a type alias for an array of Feedback objects [cite: 37]
export type FeedbackList = Feedback[];