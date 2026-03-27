export interface IFAQ {
  _id: string;
  question: string;
  answer: string;
  askedBy?: { _id: string; name: string; email: string };
  isPublished: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}
