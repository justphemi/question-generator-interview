export interface QAPair {
    question: string;
    answer: string;
}

export interface Evaluation extends QAPair {
    score: number;
    feedback: string;
}