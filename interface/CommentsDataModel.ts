export interface Comment {
    id?: string;
    timestamp: string | Date;
    content: string;
}

export interface CommentsDataModel {
    comments: Comment[]; // Array of Comment objects
}

